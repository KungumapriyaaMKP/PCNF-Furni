const path = require("path");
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
const { ssrMiddleware } = require("./ssr");
const { supabase } = require("./db");

const app = express();
const PORT = Number(process.env.PORT) || 5500;
const ROOT = path.join(__dirname, "..");

app.set("trust proxy", 1);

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

// Static Frontend Assets (CSS, JS, Images, Admin)
app.use(express.static(ROOT, { extensions: ["html"] }));

app.use((req, res) => {
  if (req.path.startsWith("/api/")) {
    return res.status(404).json({ error: "API endpoint not found" });
  }
  return res.status(404).sendFile(path.join(ROOT, "404.html"));
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`PCNF server running on http://localhost:${PORT}`);
  });
}

module.exports = app;
