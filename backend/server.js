const path = require("path");
const zlib = require("zlib");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const { authRouter } = require("./auth");
const { productsRouter } = require("./products");
const { customersRouter } = require("./customers");
const { ordersRouter } = require("./orders");
const { enquiriesRouter } = require("./enquiries");
const { ssrMiddleware, warmCache } = require("./ssr");
const { supabase } = require("./db");

const app = express();
const PORT = Number(process.env.PORT) || 5500;
const ROOT = path.join(__dirname, "..");

app.set("trust proxy", 1);

// Fast native Brotli / Gzip compression for HTML, CSS, JS, JSON, SVG
app.use((req, res, next) => {
  const accept = String(req.headers["accept-encoding"] || "");
  const useBr = accept.includes("br");
  const useGzip = !useBr && accept.includes("gzip");
  if (!useBr && !useGzip) return next();

  const origSend = res.send.bind(res);
  res.send = (body) => {
    const ct = String(res.getHeader("Content-Type") || "");
    const compressible = /text\/|application\/json|application\/javascript|image\/svg/.test(ct);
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

app.use(
  helmet({
    contentSecurityPolicy: false
  })
);

app.use(
  cors({
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(",").map((s) => s.trim()) : true,
    credentials: true
  })
);

app.use(express.json({ limit: "2mb" }));
app.use(cookieParser());

// Health check
app.get("/api/health", async (_req, res) => {
  try {
    const { count, error } = await supabase.from("products").select("id", { count: "exact", head: true });
    if (error) throw error;
    return res.json({ ok: true, database: "connected", products: count || 0 });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
});

// API Routes
app.use("/api/auth", authRouter);
app.use("/api/products", productsRouter);
app.use("/api/customers", customersRouter);
app.use("/api/orders", ordersRouter);
app.use("/api/enquiries", enquiriesRouter);

// Server-Side Rendered Storefront Pages (SEO + Live Supabase Data)
app.use(ssrMiddleware);

// Pre-compressed static delivery for CSS & JS (cuts transfer size ~80%)
const fs = require("fs");
const staticCompressCache = new Map();
app.use((req, res, next) => {
  if (req.method !== "GET" || !/\.(css|js)$/i.test(req.path)) return next();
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

// Static Frontend Assets (CSS, JS, Images, Admin) with long-lived caching
app.use(
  express.static(ROOT, {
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

warmCache();

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`PCNF server running on http://localhost:${PORT}`);
  });
}

module.exports = app;
