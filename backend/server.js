const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");
const { authRouter } = require("./auth");
const { productsRouter } = require("./products");
const { customersRouter } = require("./customers");
const { ordersRouter } = require("./orders");
const { enquiriesRouter } = require("./enquiries");
const { couponsRouter } = require("./coupons");
const { ssrMiddleware, warmCache } = require("./ssr");
const { supabase } = require("./db");

const app = express();
const PORT = Number(process.env.PORT) || 5500;
const ROOT = path.join(__dirname, "..");

app.set("trust proxy", 1);
app.disable("x-powered-by");

// Restrict allowed HTTP methods
const ALLOWED_METHODS = new Set(["GET", "HEAD", "OPTIONS", "POST", "PUT", "PATCH", "DELETE"]);
app.use((req, res, next) => {
  if (!ALLOWED_METHODS.has(req.method)) {
    return res.status(405).json({ error: "Method not allowed" });
  }
  return next();
});

// Redirect HTTP to HTTPS in production behind reverse proxy
app.use((req, res, next) => {
  if (process.env.NODE_ENV === "production") {
    const proto = String(req.get("x-forwarded-proto") || "").split(",")[0].trim().toLowerCase();
    const rawHost = String(req.get("x-forwarded-host") || req.get("host") || "").split(",")[0].trim();
    if (proto === "http" && /^[a-z0-9.-]+(?::\d+)?$/i.test(rawHost)) {
      return res.redirect(301, `https://${rawHost}${req.originalUrl}`);
    }
  }
  return next();
});

// Block access to dotfiles, .git, .env, server source code, SQL schemas, backups, and config files
const SENSITIVE_PATH_RE =
  /(?:^|\/)\.|^\/(?:backend|db|node_modules)(?:\/|$)|^\/(?:package(?:-lock)?\.json|vercel\.json|api\/index\.js)$|\.(?:env|sql|map|bak|log|pem|key)$/i;
app.use((req, res, next) => {
  let decodedPath = req.path;
  try {
    decodedPath = decodeURIComponent(req.path);
  } catch (_) {
    return res.status(400).send("Bad Request");
  }
  if (decodedPath.includes("..") || SENSITIVE_PATH_RE.test(decodedPath)) {
    console.warn(`[SECURITY] Blocked sensitive path request: ${req.method} ${req.path} from ${req.ip}`);
    return res.status(404).send("Not Found");
  }
  return next();
});

// Request timeout safeguard (25 seconds)
app.use((req, res, next) => {
  res.setTimeout(25000, () => {
    if (!res.headersSent) {
      res.status(408).json({ error: "Request timed out" });
    }
  });
  return next();
});

// Fast native Brotli / Gzip compression for HTML, CSS, JS, JSON, SVG
app.use((req, res, next) => {
  const accept = String(req.headers["accept-encoding"] || "");
  const useBr = accept.includes("br");
  const useGzip = !useBr && accept.includes("gzip");
  if (!useBr && !useGzip) return next();

  const origSend = res.send.bind(res);
  res.send = (body) => {
    const ct = String(res.getHeader("Content-Type") || "");
    const compressible = /text\/|application\/json|application\/javascript|application\/xml|image\/svg/.test(ct);
    if (!compressible || res.getHeader("Content-Encoding") || body == null) {
      return origSend(body);
    }
    const buf = Buffer.isBuffer(body) ? body : Buffer.from(String(body), "utf8");
    if (buf.length < 1024) return origSend(body);
    try {
      const compressed = useBr
        ? zlib.brotliCompressSync(buf, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 } })
        : zlib.gzipSync(buf, { level: 6 });
      res.setHeader("Content-Encoding", useBr ? "br" : "gzip");
      res.setHeader("Vary", "Accept-Encoding");
      res.setHeader("Content-Length", compressed.length);
      return origSend(compressed);
    } catch (_) {
      return origSend(body);
    }
  };
  return next();
});

// Comprehensive HTTP security headers (CSP, HSTS, Referrer-Policy, Permissions-Policy, X-Frame-Options, nosniff)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        scriptSrcAttr: ["'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
        imgSrc: ["'self'", "data:", "blob:", "https:"],
        frameSrc: ["'self'", "https://www.google.com", "https://maps.google.com"],
        connectSrc: ["'self'"],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        frameAncestors: ["'self'"]
      }
    },
    hsts: process.env.NODE_ENV === "production"
      ? { maxAge: 31536000, includeSubDomains: true }
      : false,
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
    frameguard: { action: "sameorigin" },
    crossOriginEmbedderPolicy: false
  })
);

app.use((_req, res, next) => {
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=(), usb=()");
  return next();
});

// Build trusted origins allowlist for CORS and CSRF protection
const configuredOrigins = new Set(
  [
    ...(process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(",") : []),
    process.env.SITE_URL || "",
    "https://kungumapriyaamkp.github.io"
  ]
    .map((s) => s.trim().replace(/\/+$/, ""))
    .filter(Boolean)
);

function isTrustedOrigin(origin, req) {
  if (!origin) return true;
  const clean = origin.replace(/\/+$/, "");
  if (configuredOrigins.has(clean)) return true;
  const host = String(req.get("x-forwarded-host") || req.get("host") || "").split(",")[0].trim();
  if (host && (clean === `https://${host}` || clean === `http://${host}`)) return true;
  return false;
}

app.use((req, res, next) => {
  return cors({
    origin: (origin, cb) => {
      if (!origin || isTrustedOrigin(origin, req)) return cb(null, true);
      console.warn(`[SECURITY] Blocked untrusted CORS origin: ${origin}`);
      return cb(null, false);
    },
    credentials: true,
    methods: ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "X-Requested-With"]
  })(req, res, next);
});

// CSRF Origin/Referer protection + Content-Type validation on state-changing API requests
app.use("/api", (req, res, next) => {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return next();

  const origin = req.get("origin");
  const referer = req.get("referer");
  if (origin && !isTrustedOrigin(origin, req)) {
    console.warn(`[SECURITY] Blocked CSRF Origin mismatch: ${origin} on ${req.method} ${req.originalUrl}`);
    return res.status(403).json({ error: "Cross-site request blocked" });
  }
  if (!origin && referer) {
    try {
      const refOrigin = new URL(referer).origin;
      if (!isTrustedOrigin(refOrigin, req)) {
        console.warn(`[SECURITY] Blocked CSRF Referer mismatch: ${refOrigin} on ${req.method} ${req.originalUrl}`);
        return res.status(403).json({ error: "Cross-site request blocked" });
      }
    } catch (_) {
      return res.status(403).json({ error: "Invalid request referer" });
    }
  }

  const ct = String(req.get("content-type") || "").toLowerCase();
  const isUpload = req.path === "/products/upload";
  const hasBody = Number(req.get("content-length") || 0) > 0;
  if (hasBody) {
    if (isUpload && !ct.startsWith("multipart/form-data")) {
      return res.status(415).json({ error: "Unsupported media type. Expected multipart/form-data." });
    }
    if (!isUpload && !ct.startsWith("application/json")) {
      return res.status(415).json({ error: "Unsupported media type. Expected application/json." });
    }
  }
  return next();
});

// Global API rate limiter (in addition to stricter auth/reset/order/enquiry limiters)
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 180,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many API requests. Please slow down and try again shortly." }
});
app.use("/api", apiLimiter);

app.use(express.json({ limit: "100kb" }));
app.use(cookieParser());

// Health check (generic error response without leaking internal diagnostics)
app.get("/api/health", async (_req, res) => {
  try {
    const { count, error } = await supabase.from("products").select("id", { count: "exact", head: true });
    if (error) throw error;
    return res.json({ ok: true, database: "connected", products: count || 0 });
  } catch (err) {
    console.error("Health check error:", err.message);
    return res.status(503).json({ ok: false, error: "Service unavailable" });
  }
});

// API Routes
app.use("/api/auth", authRouter);
app.use("/api/products", productsRouter);
app.use("/api/customers", customersRouter);
app.use("/api/orders", ordersRouter);
app.use("/api/enquiries", enquiriesRouter);
app.use("/api/coupons", couponsRouter);

// Server-Side Rendered Storefront Pages (SEO + Live Supabase Data)
app.use(ssrMiddleware);

// Pre-compressed static delivery for CSS & JS (cuts transfer size ~80%)
const staticCompressCache = new Map();
app.use((req, res, next) => {
  if (req.method !== "GET" || !/^\/assets\/(?:css|js)\/[a-z0-9._-]+\.(?:css|js)$/i.test(req.path)) return next();
  const accept = String(req.headers["accept-encoding"] || "");
  const enc = accept.includes("br") ? "br" : accept.includes("gzip") ? "gzip" : null;
  if (!enc) return next();
  const rel = req.path.replace(/^\/+/, "");
  const full = path.join(ROOT, rel);
  if (!full.startsWith(ROOT) || !fs.existsSync(full)) return next();
  try {
    const stat = fs.statSync(full);
    const cacheKey = `${full}:${enc}:${stat.mtimeMs}`;
    let buf = staticCompressCache.get(cacheKey);
    if (!buf) {
      const raw = fs.readFileSync(full);
      buf = enc === "br"
        ? zlib.brotliCompressSync(raw, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } })
        : zlib.gzipSync(raw, { level: 6 });
      staticCompressCache.set(cacheKey, buf);
    }
    res.setHeader("Content-Type", req.path.endsWith(".css") ? "text/css; charset=utf-8" : "application/javascript; charset=utf-8");
    res.setHeader("Content-Encoding", enc);
    res.setHeader("Vary", "Accept-Encoding");
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    res.setHeader("Content-Length", buf.length);
    return res.status(200).end(buf);
  } catch (_) {
    return next();
  }
});

// Static Frontend Assets (CSS, JS, Images, Admin) with dotfiles denied and long-lived caching
app.use(
  express.static(ROOT, {
    dotfiles: "deny",
    index: false,
    extensions: ["html"],
    etag: true,
    setHeaders: (res, filePath) => {
      if (/\.(css|js)$/i.test(filePath)) {
        res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
      } else if (/\.(jpg|jpeg|png|webp|svg|woff2)$/i.test(filePath)) {
        res.setHeader("Cache-Control", "public, max-age=604800, stale-while-revalidate=86400");
      }
    }
  })
);

app.use((req, res) => {
  if (req.path.startsWith("/api/")) {
    return res.status(404).json({ error: "API endpoint not found" });
  }
  return res.status(404).sendFile(path.join(ROOT, "404.html"));
});

// Global error handler (never expose internal stack traces or DB messages to clients)
app.use((err, req, res, _next) => {
  if (err && err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON payload" });
  }
  if (err && err.type === "entity.too.large") {
    return res.status(413).json({ error: "Request payload too large" });
  }
  console.error(`[ERROR] ${req.method} ${req.originalUrl}:`, err && err.message ? err.message : err);
  if (res.headersSent) return;
  return res.status(500).json({ error: "Internal server error" });
});

warmCache();

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`PCNF server running on http://localhost:${PORT}`);
  });
}

module.exports = app;
