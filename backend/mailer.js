const nodemailer = require("nodemailer");

function isResendConfigured() {
  return Boolean(process.env.RESEND_API_KEY);
}

function isSmtpConfigured() {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

function isMailConfigured() {
  return isResendConfigured() || isSmtpConfigured();
}

function getFromAddress() {
  return (
    process.env.MAIL_FROM ||
    (process.env.SMTP_USER ? `P Chinnakannu Nadar Firm <${process.env.SMTP_USER}>` : "P Chinnakannu Nadar Firm <onboarding@resend.dev>")
  );
}

function escHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildResetEmailContent({ name, code }) {
  const safeName = escHtml(name || "Customer");
  const safeCode = escHtml(code);
  const subject = `${code} is your P Chinnakannu Nadar Firm password reset code`;
  const text = [
    `Hello ${name || "Customer"},`,
    "",
    `Your password reset verification code for P Chinnakannu Nadar Firm is: ${code}`,
    "",
    "This code expires in 15 minutes and can only be used once.",
    "If you did not request a password reset, you can safely ignore this email.",
    "",
    "P Chinnakannu Nadar Firm (Est. 1947)",
    "274, WGC Road, Shanmugapuram, Thoothukudi 628002",
    "Helpline: +91 82488 93174"
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:24px;background:#f7f2ea;font-family:Segoe UI,Arial,sans-serif;color:#15120f">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #e4dccf">
    <tr>
      <td style="padding:28px 32px;background:#15120f;color:#f7f2ea">
        <div style="font-size:11px;letter-spacing:2.4px;text-transform:uppercase;color:#cdab73">P Chinnakannu Nadar Firm . Est. 1947</div>
        <h1 style="margin:10px 0 0;font-family:Georgia,serif;font-weight:400;font-size:24px;color:#f7f2ea">Password Reset Verification</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:30px 32px">
        <p style="margin:0 0 14px;font-size:15px;line-height:1.6">Hello ${safeName},</p>
        <p style="margin:0 0 22px;font-size:15px;line-height:1.6;color:#4a433b">Use the verification code below to reset your password for your P Chinnakannu Nadar Firm account:</p>
        <div style="margin:0 0 24px;padding:18px 20px;background:#f7f2ea;border:1px solid #dccfb9;text-align:center;font-family:Consolas,monospace;font-size:32px;font-weight:700;letter-spacing:10px;color:#15120f">${safeCode}</div>
        <p style="margin:0 0 10px;font-size:13px;line-height:1.6;color:#6e655b">This code expires in <strong>15 minutes</strong> and can be used only once.</p>
        <p style="margin:0;font-size:13px;line-height:1.6;color:#6e655b">If you did not request a password reset, please ignore this email. Your account remains secure.</p>
      </td>
    </tr>
    <tr>
      <td style="padding:18px 32px;border-top:1px solid #efe7da;font-size:12px;color:#6e655b">
        274, WGC Road, Shanmugapuram, Thoothukudi 628002 . +91 82488 93174
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, text, html };
}

function buildAdminOtpEmailContent({ name, code, ip }) {
  const safeName = escHtml(name || "Admin");
  const safeCode = escHtml(code);
  const safeIp = escHtml(ip || "Unknown IP");
  const subject = `${code} is your P Chinnakannu Nadar Firm Admin login OTP`;
  const text = [
    `Hello ${name || "Admin"},`,
    "",
    `Your one-time verification code to sign in to the P Chinnakannu Nadar Firm Admin Panel is: ${code}`,
    "",
    "This code expires in 5 minutes and can only be used once.",
    `Login request IP: ${ip || "Unknown"}`,
    "If you did not attempt to sign in, please change your admin password immediately.",
    "",
    "P Chinnakannu Nadar Firm (Est. 1947)",
    "274, WGC Road, Shanmugapuram, Thoothukudi 628002"
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:24px;background:#f7f2ea;font-family:Segoe UI,Arial,sans-serif;color:#15120f">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #e4dccf">
    <tr>
      <td style="padding:28px 32px;background:#15120f;color:#f7f2ea">
        <div style="font-size:11px;letter-spacing:2.4px;text-transform:uppercase;color:#cdab73">P Chinnakannu Nadar Firm . Est. 1947</div>
        <h1 style="margin:10px 0 0;font-family:Georgia,serif;font-weight:400;font-size:24px;color:#f7f2ea">Admin Login Verification</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:30px 32px">
        <p style="margin:0 0 14px;font-size:15px;line-height:1.6">Hello ${safeName},</p>
        <p style="margin:0 0 22px;font-size:15px;line-height:1.6;color:#4a433b">Enter this 6-digit verification code to complete your second-step Admin Panel sign-in:</p>
        <div style="margin:0 0 24px;padding:18px 20px;background:#f7f2ea;border:1px solid #dccfb9;text-align:center;font-family:Consolas,monospace;font-size:32px;font-weight:700;letter-spacing:10px;color:#15120f">${safeCode}</div>
        <p style="margin:0 0 10px;font-size:13px;line-height:1.6;color:#6e655b">This code expires in <strong>5 minutes</strong> and can be used only once.</p>
        <p style="margin:0 0 10px;font-size:12px;line-height:1.6;color:#6e655b">Request IP: <strong>${safeIp}</strong></p>
        <p style="margin:0;font-size:13px;line-height:1.6;color:#9a3d2b">If you did not attempt to log in to the Admin Panel, ignore this code and change your admin password immediately.</p>
      </td>
    </tr>
    <tr>
      <td style="padding:18px 32px;border-top:1px solid #efe7da;font-size:12px;color:#6e655b">
        274, WGC Road, Shanmugapuram, Thoothukudi 628002 . +91 82488 93174
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, text, html };
}

async function deliverEmail({ to, subject, text, html, devLabel, code, ttlLabel }) {
  if (isResendConfigured()) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: getFromAddress(),
        to: [to],
        subject,
        text,
        html
      })
    });
    if (!res.ok) {
      const errBody = await res.text().catch(() => "");
      throw new Error(`Resend email failed (${res.status}): ${errBody}`);
    }
    return { delivered: true, provider: "resend" };
  }

  if (isSmtpConfigured()) {
    const port = Number(process.env.SMTP_PORT || 465);
    const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port,
      secure,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
    await transporter.sendMail({
      from: getFromAddress(),
      to,
      subject,
      text,
      html
    });
    return { delivered: true, provider: "smtp" };
  }

  if (process.env.NODE_ENV !== "production") {
    console.log("\n========================================================");
    console.log(`  ${devLabel} (DEV CONSOLE FALLBACK)`);
    console.log(`  To: ${to}`);
    console.log(`  Verification Code: ${code} (expires in ${ttlLabel})`);
    console.log("========================================================\n");
    return { delivered: true, provider: "dev-console" };
  }

  const err = new Error("Email verification service is not configured. Set SMTP_USER/SMTP_PASS or RESEND_API_KEY.");
  err.code = "MAIL_NOT_CONFIGURED";
  throw err;
}

async function sendPasswordResetEmail({ to, name, code }) {
  const { subject, text, html } = buildResetEmailContent({ name, code });
  return deliverEmail({
    to,
    subject,
    text,
    html,
    devLabel: "PCNF PASSWORD RESET CODE",
    code,
    ttlLabel: "15 min"
  });
}

async function sendAdminOtpEmail({ to, name, code, ip }) {
  const { subject, text, html } = buildAdminOtpEmailContent({ name, code, ip });
  return deliverEmail({
    to,
    subject,
    text,
    html,
    devLabel: "PCNF ADMIN 2FA LOGIN OTP",
    code,
    ttlLabel: "5 min"
  });
}

module.exports = { isMailConfigured, sendPasswordResetEmail, sendAdminOtpEmail };
