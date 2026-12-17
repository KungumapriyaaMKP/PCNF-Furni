const crypto = require("crypto");
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const rateLimit = require("express-rate-limit");
const { z } = require("zod");
const { supabase } = require("./db");
const { isMailConfigured, sendPasswordResetEmail, sendAdminOtpEmail } = require("./mailer");

const router = express.Router();

const COOKIE_NAME = "pcnf_token";
const ADMIN_OTP_COOKIE = "pcnf_admin_2fa";
const JWT_EXPIRES_IN = "7d";
const ADMIN_OTP_TTL_SEC = 5 * 60;
const ADMIN_OTP_COOLDOWN_SEC = 60;
const RESET_CODE_TTL_MS = 15 * 60 * 1000;
const RESET_COOLDOWN_MS = 60 * 1000;
const RESET_MAX_ATTEMPTS = 5;

const adminOtpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many admin OTP verification attempts. Please wait 15 minutes and try again." }
});

const adminVerifyOtpSchema = z
  .object({
    code: z
      .string()
      .trim()
      .regex(/^\d{6}$/, "Enter the 6-digit verification code sent to your email.")
  })
  .strict();

function maskEmail(email) {
  const parts = String(email || "").split("@");
  if (parts.length !== 2) return "your admin email";
  const local = parts[0];
  const vis = local.length <= 2 ? local[0] || "*" : local.slice(0, 2);
  return `${vis}***@${parts[1]}`;
}

function hashAdminOtp(code, userId, nonce) {
  return crypto
    .createHmac("sha256", getJwtSecret())
    .update(`admin-otp:${userId}:${nonce}:${code}`)
    .digest("hex");
}

function setAdminOtpCookie(res, user, code) {
  const nonce = crypto.randomBytes(16).toString("hex");
  const otpHash = hashAdminOtp(code, user.id, nonce);
  const challenge = jwt.sign(
    {
      purpose: "admin_2fa",
      sub: user.id,
      email: user.email,
      name: user.name || "Admin",
      tv: Number(user.token_version || 0),
      nonce,
      otpHash,
      sentAt: Math.floor(Date.now() / 1000)
    },
    getJwtSecret(),
    { expiresIn: ADMIN_OTP_TTL_SEC }
  );
  res.cookie(ADMIN_OTP_COOKIE, challenge, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: ADMIN_OTP_TTL_SEC * 1000
  });
}

function clearAdminOtpCookie(res) {
  res.clearCookie(ADMIN_OTP_COOKIE, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production"
  });
}

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET environment variable is required");
  return secret;
}

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many auth attempts. Please try again later." }
});

const strongPassword = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(128, "Password must be 128 characters or fewer")
  .refine((v) => !/\s/.test(v), "Password cannot contain spaces")
  .refine((v) => /[A-Z]/.test(v), "Password must include an uppercase letter")
  .refine((v) => /[a-z]/.test(v), "Password must include a lowercase letter")
  .refine((v) => /\d/.test(v), "Password must include a number")
  .refine((v) => /[^A-Za-z0-9]/.test(v), "Password must include a special character");

const signupSchema = z
  .object({
    name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
    email: z.string().trim().email("Valid email is required").toLowerCase(),
    phone: z.string().trim().min(8).max(20).optional(),
    password: strongPassword
  })
  .strict();

const loginSchema = z
  .object({
    email: z.string().trim().min(3, "Email or phone is required").max(160),
    password: z.string().min(1, "Password is required").max(128)
  })
  .strict();

const updateProfileSchema = z
  .object({
    name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
    phone: z.string().trim().min(8, "Valid phone number is required").max(20),
    address: z.string().trim().max(400).optional().default(""),
    city: z.string().trim().max(80).optional().default("Thoothukudi"),
    pin: z.string().trim().max(12).optional().default("628002")
  })
  .strict();

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required").max(128),
    newPassword: strongPassword
  })
  .strict();

function setAuthCookie(res, user) {
  const token = jwt.sign(
    { sub: user.id, email: user.email, role: user.role, tv: Number(user.token_version || 0) },
    getJwtSecret(),
    { expiresIn: JWT_EXPIRES_IN }
  );

  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
}

async function verifySessionToken(token) {
  const decoded = jwt.verify(token, getJwtSecret());
  const { data: user, error } = await supabase
    .from("users")
    .select("id, email, role, token_version")
    .eq("id", decoded.sub)
    .maybeSingle();
  if (error || !user) return null;
  if (typeof decoded.tv === "number" && Number(user.token_version || 0) !== decoded.tv) {
    return null;
  }
  return { sub: user.id, email: user.email, role: user.role, tv: Number(user.token_version || 0) };
}

async function optionalAuth(req, _res, next) {
  const token = req.cookies && req.cookies[COOKIE_NAME];
  if (!token) return next();
  try {
    const verified = await verifySessionToken(token);
    if (verified) req.user = verified;
  } catch (_) {}
  return next();
}

async function requireAuth(req, res, next) {
  const token = req.cookies && req.cookies[COOKIE_NAME];
  if (!token) return res.status(401).json({ error: "Authentication required" });

  try {
    const verified = await verifySessionToken(token);
    if (!verified) {
      res.clearCookie(COOKIE_NAME, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production"
      });
      return res.status(401).json({ error: "Session revoked or expired. Please log in again." });
    }
    req.user = verified;
    return next();
  } catch (_) {
    return res.status(401).json({ error: "Invalid or expired session" });
  }
}

function requireAdmin(req, res, next) {
  return requireAuth(req, res, () => {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({ error: "Admin access required" });
    }
    return next();
  });
}

const USER_FIELDS = "id, name, email, phone, address, city, pin, role, created_at";

router.post("/signup", authLimiter, async (req, res) => {
  const parsed = signupSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  const { name, email, phone, password } = parsed.data;

  try {
    const { data: existing, error: findErr } = await supabase
      .from("users")
      .select("id")
      .eq("email", email)
      .maybeSingle();

    if (findErr) throw findErr;
    if (existing) {
      return res.status(409).json({ error: "An account with this email already exists" });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const { data: user, error: insertErr } = await supabase
      .from("users")
      .insert({
        name,
        email,
        phone: phone || null,
        password_hash: passwordHash,
        role: "customer"
      })
      .select(USER_FIELDS)
      .single();

    if (insertErr) throw insertErr;

    setAuthCookie(res, user);
    return res.status(201).json({ user });
  } catch (err) {
    console.error("Signup error:", err.message);
    return res.status(500).json({ error: "Unable to create account" });
  }
});

router.post("/login", authLimiter, async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  const identifier = parsed.data.email.trim();
  const password = parsed.data.password;

  try {
    let query = supabase
      .from("users")
      .select(`${USER_FIELDS}, password_hash, token_version`);
    if (identifier.includes("@")) {
      query = query.eq("email", identifier.toLowerCase());
    } else {
      query = query.eq("phone", identifier);
    }
    const { data: user, error } = await query.maybeSingle();

    if (error) throw error;
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      console.warn(`[SECURITY] Failed login attempt for ${identifier} from ${req.ip}`);
      return res.status(401).json({ error: "Invalid email/phone or password." });
    }

    if (user.role === "admin") {
      if (process.env.NODE_ENV === "production" && !isMailConfigured()) {
        console.error("[SECURITY] Admin login blocked: Email OTP service not configured.");
        return res.status(503).json({
          error: "Admin email OTP verification is not configured on the server. Set RESEND_API_KEY or SMTP_USER/SMTP_PASS."
        });
      }
      const otpCode = String(crypto.randomInt(100000, 1000000));
      await sendAdminOtpEmail({
        to: user.email,
        name: user.name,
        code: otpCode,
        ip: req.ip
      });
      setAdminOtpCookie(res, user, otpCode);
      console.info(`[SECURITY] Admin Step-1 password verified; email OTP sent to ${user.email} from ${req.ip}`);
      return res.json({
        requiresOtp: true,
        maskedEmail: maskEmail(user.email),
        expiresInMinutes: 5,
        message: `A 6-digit verification code has been sent to ${maskEmail(user.email)}.`
      });
    }
    setAuthCookie(res, user);
    const { password_hash: _omitted, token_version: _tv, ...safeUser } = user;
    return res.json({ user: safeUser });
  } catch (err) {
    console.error("Login error:", err.message);
    return res.status(500).json({ error: "Unable to sign in" });
  }
});

router.post("/admin-verify-otp", adminOtpLimiter, async (req, res) => {
  const parsed = adminVerifyOtpSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  const token = req.cookies && req.cookies[ADMIN_OTP_COOKIE];
  if (!token) {
    return res.status(401).json({ error: "Verification session expired. Please sign in with your email and password again." });
  }

  let challenge;
  try {
    challenge = jwt.verify(token, getJwtSecret());
  } catch (_) {
    clearAdminOtpCookie(res);
    return res.status(401).json({ error: "Verification code expired. Please sign in again to request a new code." });
  }

  if (!challenge || challenge.purpose !== "admin_2fa" || !challenge.sub || !challenge.otpHash || !challenge.nonce) {
    clearAdminOtpCookie(res);
    return res.status(401).json({ error: "Invalid verification session. Please sign in again." });
  }

  try {
    const expectedBuf = Buffer.from(challenge.otpHash, "hex");
    const actualBuf = Buffer.from(hashAdminOtp(parsed.data.code, challenge.sub, challenge.nonce), "hex");
    const matched = expectedBuf.length === actualBuf.length && crypto.timingSafeEqual(expectedBuf, actualBuf);

    if (!matched) {
      console.warn(`[SECURITY] Invalid admin 2FA OTP attempt for ${challenge.email} from ${req.ip}`);
      return res.status(400).json({ error: "Incorrect verification code. Please check your email and try again." });
    }

    const { data: user, error } = await supabase
      .from("users")
      .select(`${USER_FIELDS}, token_version`)
      .eq("id", challenge.sub)
      .maybeSingle();

    if (error) throw error;
    if (!user || user.role !== "admin" || Number(user.token_version || 0) !== Number(challenge.tv || 0)) {
      clearAdminOtpCookie(res);
      return res.status(401).json({ error: "Admin session is no longer valid. Please sign in again." });
    }

    clearAdminOtpCookie(res);
    setAuthCookie(res, user);
    console.info(`[SECURITY] Admin 2FA OTP verified and logged in: ${user.email} from ${req.ip}`);
    const { token_version: _tv, ...safeUser } = user;
    return res.json({ user: safeUser });
  } catch (err) {
    console.error("Admin OTP verify error:", err.message);
    return res.status(500).json({ error: "Unable to verify code right now. Please try again." });
  }
});

router.post("/admin-resend-otp", adminOtpLimiter, async (req, res) => {
  const token = req.cookies && req.cookies[ADMIN_OTP_COOKIE];
  if (!token) {
    return res.status(401).json({ error: "Verification session expired. Please sign in again." });
  }

  let challenge;
  try {
    challenge = jwt.verify(token, getJwtSecret());
  } catch (_) {
    clearAdminOtpCookie(res);
    return res.status(401).json({ error: "Verification session expired. Please sign in again." });
  }

  if (!challenge || challenge.purpose !== "admin_2fa" || !challenge.sub) {
    clearAdminOtpCookie(res);
    return res.status(401).json({ error: "Invalid verification session. Please sign in again." });
  }

  try {
    const nowSec = Math.floor(Date.now() / 1000);
    const elapsed = nowSec - Number(challenge.sentAt || 0);
    if (elapsed < ADMIN_OTP_COOLDOWN_SEC) {
      const wait = ADMIN_OTP_COOLDOWN_SEC - elapsed;
      return res.status(429).json({ error: `Please wait ${wait} seconds before requesting a new code.` });
    }

    const { data: user, error } = await supabase
      .from("users")
      .select("id, name, email, role, token_version")
      .eq("id", challenge.sub)
      .maybeSingle();

    if (error) throw error;
    if (!user || user.role !== "admin") {
      clearAdminOtpCookie(res);
      return res.status(401).json({ error: "Admin account not found." });
    }

    const otpCode = String(crypto.randomInt(100000, 1000000));
    await sendAdminOtpEmail({
      to: user.email,
      name: user.name,
      code: otpCode,
      ip: req.ip
    });
    setAdminOtpCookie(res, user, otpCode);
    console.info(`[SECURITY] Admin 2FA OTP resent to ${user.email} from ${req.ip}`);
    return res.json({
      ok: true,
      maskedEmail: maskEmail(user.email),
      message: `A new 6-digit code has been sent to ${maskEmail(user.email)}.`
    });
  } catch (err) {
    console.error("Admin OTP resend error:", err.message);
    return res.status(500).json({ error: "Unable to resend verification code. Please check email settings." });
  }
});

router.post("/logout", (_req, res) => {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production"
  });
  clearAdminOtpCookie(res);
  return res.json({ ok: true });
});

router.get("/me", requireAuth, async (req, res) => {
  try {
    const { data: user, error } = await supabase
      .from("users")
      .select(USER_FIELDS)
      .eq("id", req.user.sub)
      .maybeSingle();

    if (error) throw error;
    if (!user) return res.status(401).json({ error: "Session user not found" });
    return res.json({ user });
  } catch (err) {
    console.error("/me error:", err.message);
    return res.status(500).json({ error: "Failed to load session" });
  }
});

router.put("/me", requireAuth, async (req, res) => {
  const parsed = updateProfileSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  try {
    const { data: user, error } = await supabase
      .from("users")
      .update(parsed.data)
      .eq("id", req.user.sub)
      .select(USER_FIELDS)
      .single();

    if (error) throw error;
    return res.json({ user });
  } catch (err) {
    console.error("PUT /me error:", err.message);
    return res.status(500).json({ error: "Unable to save profile details" });
  }
});

router.post("/change-password", requireAuth, authLimiter, async (req, res) => {
  const parsed = changePasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  try {
    const { data: user, error } = await supabase
      .from("users")
      .select("id, email, role, password_hash, token_version")
      .eq("id", req.user.sub)
      .maybeSingle();

    if (error) throw error;
    if (!user) return res.status(404).json({ error: "Account not found" });

    const valid = await bcrypt.compare(parsed.data.currentPassword, user.password_hash);
    if (!valid) {
      console.warn(`[SECURITY] Failed password change attempt for user ${user.id} from ${req.ip}`);
      return res.status(401).json({ error: "Current password is incorrect." });
    }

    const nextVersion = Number(user.token_version || 0) + 1;
    const newHash = await bcrypt.hash(parsed.data.newPassword, 12);
    const { error: updErr } = await supabase
      .from("users")
      .update({ password_hash: newHash, token_version: nextVersion })
      .eq("id", user.id);

    if (updErr) throw updErr;
    // Rotate current session cookie with new token_version (immediately revoking all prior sessions)
    setAuthCookie(res, { id: user.id, email: user.email, role: user.role, token_version: nextVersion });
    console.info(`[SECURITY] Password changed & sessions rotated for user ${user.id}`);
    return res.json({ ok: true });
  } catch (err) {
    console.error("POST /change-password error:", err.message);
    return res.status(500).json({ error: "Unable to update password" });
  }
});

const resetLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 12,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many password reset requests. Please wait a few minutes." }
});

const forgotPasswordSchema = z
  .object({
    email: z.string().trim().email("Please enter a valid registered email address").toLowerCase()
  })
  .strict();

const verifyResetCodeSchema = z
  .object({
    email: z.string().trim().email("Valid email is required").toLowerCase(),
    code: z.string().trim().regex(/^\d{6}$/, "Enter the 6-digit verification code from your email")
  })
  .strict();

const resetPasswordSchema = z
  .object({
    resetToken: z.string().min(10).optional(),
    email: z.string().trim().email("Valid email is required").toLowerCase().optional(),
    code: z.string().trim().regex(/^\d{6}$/, "Enter the 6-digit verification code from your email").optional(),
    newPassword: strongPassword
  })
  .strict();

async function verifyActiveResetCode(email, code) {
  const { data: row, error } = await supabase
    .from("password_resets")
    .select("*")
    .eq("email", email)
    .eq("used", false)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  if (!row) {
    return { ok: false, status: 400, error: "No active verification code found. Please request a new code." };
  }
  if (new Date(row.expires_at).getTime() < Date.now()) {
    await supabase.from("password_resets").update({ used: true }).eq("id", row.id);
    return { ok: false, status: 400, error: "Verification code has expired. Please request a new code." };
  }
  if (row.attempts >= RESET_MAX_ATTEMPTS) {
    await supabase.from("password_resets").update({ used: true }).eq("id", row.id);
    return { ok: false, status: 429, error: "Too many incorrect attempts. Please request a new verification code." };
  }

  const matched = await bcrypt.compare(code, row.code_hash);
  if (!matched) {
    const nextAttempts = (row.attempts || 0) + 1;
    await supabase
      .from("password_resets")
      .update({ attempts: nextAttempts, used: nextAttempts >= RESET_MAX_ATTEMPTS })
      .eq("id", row.id);
    const left = Math.max(0, RESET_MAX_ATTEMPTS - nextAttempts);
    return {
      ok: false,
      status: 400,
      error: left > 0
        ? `Invalid verification code. ${left} ${left === 1 ? "attempt" : "attempts"} remaining.`
        : "Too many incorrect attempts. Please request a new verification code."
    };
  }
  return { ok: true, row };
}

router.post("/forgot-password", resetLimiter, async (req, res) => {
  const parsed = forgotPasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  if (process.env.NODE_ENV === "production" && !isMailConfigured()) {
    return res.status(503).json({
      error: "Email verification is not configured on the server yet. Please contact the showroom at +91 82488 93174."
    });
  }

  const { email } = parsed.data;
  const genericOk = "If an account is registered with that email, a 6-digit verification code has been sent.";

  try {
    const { data: user, error: userErr } = await supabase
      .from("users")
      .select("id, name, email")
      .eq("email", email)
      .maybeSingle();

    if (userErr) throw userErr;
    if (!user) {
      return res.json({ ok: true, message: genericOk });
    }

    const { data: recent } = await supabase
      .from("password_resets")
      .select("id, created_at")
      .eq("email", email)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (recent) {
      const elapsed = Date.now() - new Date(recent.created_at).getTime();
      if (elapsed < RESET_COOLDOWN_MS) {
        const waitSec = Math.ceil((RESET_COOLDOWN_MS - elapsed) / 1000);
        return res.status(429).json({
          error: `Please wait ${waitSec} seconds before requesting another verification code.`,
          retryAfter: waitSec
        });
      }
    }

    await supabase.from("password_resets").update({ used: true }).eq("user_id", user.id).eq("used", false);

    const code = String(crypto.randomInt(100000, 1000000));
    const codeHash = await bcrypt.hash(code, 10);
    const expiresAt = new Date(Date.now() + RESET_CODE_TTL_MS).toISOString();

    const { error: insErr } = await supabase.from("password_resets").insert({
      user_id: user.id,
      email: user.email,
      code_hash: codeHash,
      expires_at: expiresAt,
      attempts: 0,
      used: false
    });
    if (insErr) throw insErr;

    const mailRes = await sendPasswordResetEmail({ to: user.email, name: user.name, code });
    return res.json({
      ok: true,
      message: genericOk,
      expiresInMinutes: 15,
      devConsole: mailRes.provider === "dev-console" ? true : undefined
    });
  } catch (err) {
    console.error("POST /forgot-password error:", err.message);
    if (err.code === "MAIL_NOT_CONFIGURED") {
      return res.status(503).json({ error: err.message });
    }
    return res.status(500).json({ error: "Unable to send verification email right now. Please try again." });
  }
});

router.post("/verify-reset-code", resetLimiter, async (req, res) => {
  const parsed = verifyResetCodeSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  try {
    const check = await verifyActiveResetCode(parsed.data.email, parsed.data.code);
    if (!check.ok) {
      return res.status(check.status).json({ error: check.error });
    }

    const resetToken = jwt.sign(
      { purpose: "password_reset", sub: check.row.user_id, resetId: check.row.id, email: check.row.email },
      getJwtSecret(),
      { expiresIn: "10m" }
    );
    return res.json({ ok: true, resetToken });
  } catch (err) {
    console.error("POST /verify-reset-code error:", err.message);
    return res.status(500).json({ error: "Unable to verify code" });
  }
});

router.post("/reset-password", resetLimiter, async (req, res) => {
  const parsed = resetPasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  const { resetToken, email, code, newPassword } = parsed.data;

  try {
    let userId = null;
    let resetId = null;

    if (resetToken) {
      let decoded;
      try {
        decoded = jwt.verify(resetToken, getJwtSecret());
      } catch (_) {
        return res.status(400).json({ error: "Reset session expired. Please verify your email code again." });
      }
      if (!decoded || decoded.purpose !== "password_reset" || !decoded.resetId || !decoded.sub) {
        return res.status(400).json({ error: "Invalid reset session." });
      }
      userId = decoded.sub;
      resetId = decoded.resetId;
    } else if (email && code) {
      const check = await verifyActiveResetCode(email, code);
      if (!check.ok) {
        return res.status(check.status).json({ error: check.error });
      }
      userId = check.row.user_id;
      resetId = check.row.id;
    } else {
      return res.status(400).json({ error: "Email and 6-digit verification code are required." });
    }

    // Atomically mark reset code as used only if still unused and unexpired
    const { data: consumed, error: useErr } = await supabase
      .from("password_resets")
      .update({ used: true })
      .eq("id", resetId)
      .eq("user_id", userId)
      .eq("used", false)
      .gt("expires_at", new Date().toISOString())
      .select("id")
      .maybeSingle();

    if (useErr) throw useErr;
    if (!consumed) {
      return res.status(400).json({ error: "This verification code has already been used or expired. Please request a new code." });
    }

    const { data: targetUser } = await supabase
      .from("users")
      .select("token_version")
      .eq("id", userId)
      .maybeSingle();
    const nextVersion = Number((targetUser && targetUser.token_version) || 0) + 1;

    const newHash = await bcrypt.hash(newPassword, 12);
    const { error: updErr } = await supabase
      .from("users")
      .update({ password_hash: newHash, token_version: nextVersion })
      .eq("id", userId);

    if (updErr) throw updErr;

    res.clearCookie(COOKIE_NAME, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production"
    });
    console.info(`[SECURITY] Password reset & all sessions revoked for user ${userId}`);

    return res.json({ ok: true, message: "Password reset successfully. You can now log in with your new password." });
  } catch (err) {
    console.error("POST /reset-password error:", err.message);
    return res.status(500).json({ error: "Unable to reset password right now." });
  }
});

module.exports = { authRouter: router, requireAuth, requireAdmin, optionalAuth };
