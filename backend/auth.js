const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const rateLimit = require("express-rate-limit");
const { z } = require("zod");
const { supabase } = require("./db");

const router = express.Router();

const COOKIE_NAME = "pcnf_token";
const JWT_EXPIRES_IN = "7d";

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

const signupSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
  email: z.string().trim().email("Valid email is required").toLowerCase(),
  phone: z.string().trim().min(8).max(20).optional(),
  password: strongPassword
});

const loginSchema = z.object({
  email: z.string().trim().min(3, "Email or phone is required").max(160),
  password: z.string().min(1, "Password is required")
});

const updateProfileSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
  phone: z.string().trim().min(8, "Valid phone number is required").max(20),
  address: z.string().trim().max(400).optional().default(""),
  city: z.string().trim().max(80).optional().default("Thoothukudi"),
  pin: z.string().trim().max(12).optional().default("628002")
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: strongPassword
});

function setAuthCookie(res, user) {
  const token = jwt.sign(
    { sub: user.id, email: user.email, role: user.role },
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

function optionalAuth(req, _res, next) {
  const token = req.cookies && req.cookies[COOKIE_NAME];
  if (!token) return next();
  try {
    req.user = jwt.verify(token, getJwtSecret());
  } catch (_) {}
  return next();
}

function requireAuth(req, res, next) {
  const token = req.cookies && req.cookies[COOKIE_NAME];
  if (!token) return res.status(401).json({ error: "Authentication required" });

  try {
    req.user = jwt.verify(token, getJwtSecret());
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
      .select(`${USER_FIELDS}, password_hash`);
    if (identifier.includes("@")) {
      query = query.eq("email", identifier.toLowerCase());
    } else {
      query = query.eq("phone", identifier);
    }
    const { data: user, error } = await query.maybeSingle();

    if (error) throw error;
    if (!user) {
      return res.status(404).json({ error: "Account not found. Please register first." });
    }
    if (!(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: "Incorrect password." });
    }

    setAuthCookie(res, user);
    const { password_hash: _omitted, ...safeUser } = user;
    return res.json({ user: safeUser });
  } catch (err) {
    console.error("Login error:", err.message);
    return res.status(500).json({ error: "Unable to sign in" });
  }
});

router.post("/logout", (_req, res) => {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production"
  });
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
      .select("id, password_hash")
      .eq("id", req.user.sub)
      .maybeSingle();

    if (error) throw error;
    if (!user) return res.status(404).json({ error: "Account not found" });

    const valid = await bcrypt.compare(parsed.data.currentPassword, user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: "Current password is incorrect." });
    }

    const newHash = await bcrypt.hash(parsed.data.newPassword, 12);
    const { error: updErr } = await supabase
      .from("users")
      .update({ password_hash: newHash })
      .eq("id", user.id);

    if (updErr) throw updErr;
    return res.json({ ok: true });
  } catch (err) {
    console.error("POST /change-password error:", err.message);
    return res.status(500).json({ error: "Unable to update password" });
  }
});

module.exports = { authRouter: router, requireAuth, requireAdmin, optionalAuth };
