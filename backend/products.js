const crypto = require("crypto");
const express = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");
const rateLimit = require("express-rate-limit");
const { z } = require("zod");
const { supabase } = require("./db");
const { requireAdmin } = require("./auth");
const { invalidateProductCache } = require("./ssr");

const router = express.Router();

let UPLOAD_DIR = path.join(__dirname, "..", "assets", "img", "uploads");
try {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
} catch (_) {
  UPLOAD_DIR = path.join(require("os").tmpdir(), "pcnf-uploads");
  try { fs.mkdirSync(UPLOAD_DIR, { recursive: true }); } catch (__) {}
}

const ALLOWED_IMAGE_MIMES = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp"
};

function detectImageTypeFromSignature(filePath) {
  let fd;
  try {
    fd = fs.openSync(filePath, "r");
    const buf = Buffer.alloc(12);
    const bytesRead = fs.readSync(fd, buf, 0, 12, 0);
    if (bytesRead < 12) return null;
    // JPEG: FF D8 FF
    if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
    // PNG: 89 50 4E 47 0D 0A 1A 0A
    if (
      buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47 &&
      buf[4] === 0x0d && buf[5] === 0x0a && buf[6] === 0x1a && buf[7] === 0x0a
    ) {
      return "image/png";
    }
    // WEBP: RIFF....WEBP
    if (buf.subarray(0, 4).toString("ascii") === "RIFF" && buf.subarray(8, 12).toString("ascii") === "WEBP") {
      return "image/webp";
    }
    return null;
  } catch (_) {
    return null;
  } finally {
    if (fd !== undefined) {
      try { fs.closeSync(fd); } catch (_) {}
    }
  }
}

const uploadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many file upload requests. Please wait a few minutes." }
});

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = ALLOWED_IMAGE_MIMES[file.mimetype] || ".bin";
    const randomName = `${Date.now()}-${crypto.randomBytes(16).toString("hex")}${ext}`;
    cb(null, randomName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype && Object.prototype.hasOwnProperty.call(ALLOWED_IMAGE_MIMES, file.mimetype)) {
      return cb(null, true);
    }
    return cb(new Error("Only JPEG, PNG, and WebP images are allowed"), false);
  }
});

// Admin: upload product image (validates magic bytes, size limit, and random server filename)
router.post("/upload", requireAdmin, uploadLimiter, (req, res) => {
  upload.single("image")(req, res, (err) => {
    if (err) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({ error: "Image must be 5 MB or smaller" });
      }
      return res.status(400).json({ error: err.message || "Invalid image upload" });
    }
    if (!req.file) return res.status(400).json({ error: "No image file provided" });

    const detected = detectImageTypeFromSignature(req.file.path);
    if (!detected || detected !== req.file.mimetype) {
      try { fs.unlinkSync(req.file.path); } catch (_) {}
      console.warn(`[SECURITY] Rejected spoofed image upload (${req.file.mimetype}) from ${req.ip}`);
      return res.status(400).json({ error: "File content does not match a valid JPEG, PNG, or WebP image" });
    }

    return res.json({ url: `assets/img/uploads/${req.file.filename}` });
  });
});

const safeImagePath = z
  .string()
  .trim()
  .min(1, "Image path is required")
  .max(400)
  .refine(
    (v) => /^(?:assets\/img\/[a-zA-Z0-9_./-]+\.(?:webp|jpg|jpeg|png)|https:\/\/[^\s"'<>]+)$/i.test(v) && !v.includes(".."),
    "Image must be a valid local assets/img/ path or HTTPS URL"
  );

const variantSchema = z.object({
  label: z.string().trim().min(1).max(80),
  price: z.number().int().min(0).max(10000000).default(0),
  image: safeImagePath.optional(),
  summary: z.string().trim().max(1000).optional(),
  specs: z.record(z.string().trim().max(60), z.string().trim().max(200)).optional()
});

const productSchema = z
  .object({
    id: z.string().trim().min(1, "Product ID is required").max(120).regex(/^[a-z0-9-]+$/i, "Product ID may only contain letters, numbers, and hyphens"),
    name: z.string().trim().min(1, "Product name is required").max(200),
    brand: z.string().trim().min(1, "Brand is required").max(120),
    category: z.string().trim().min(1, "Category is required").max(80),
    price: z.number().int().min(1, "Price must be greater than 0").max(10000000),
    image: safeImagePath,
    badge: z.string().trim().max(60).nullable().optional(),
    featured: z.number().int().min(1).max(99).nullable().optional(),
    sizes: z.array(z.string().trim().max(60)).max(30).default([]),
    variantLabel: z.string().trim().max(60).optional(),
    singleDimension: z.boolean().optional(),
    variants: z.array(variantSchema).max(30).optional(),
    summary: z.string().trim().max(1000).default(""),
    specs: z.record(z.string().trim().max(60), z.string().trim().max(200)).optional().default({}),
    firmness: z.string().trim().max(30).nullable().optional(),
    type: z.string().trim().max(30).nullable().optional(),
    stock: z.number().int().min(0).max(10000).default(10),
    cod_enabled: z.boolean().optional().default(false)
  })
  .strict();

const stockSchema = z
  .object({
    stock: z.number().int().min(0, "Stock cannot be negative").max(10000)
  })
  .strict();

const codSchema = z
  .object({
    cod_enabled: z.boolean()
  })
  .strict();

function normalizeProductRow(row) {
  if (!row) return row;
  const specs = row.specs && typeof row.specs === "object" ? { ...row.specs } : {};
  const codEnabled = typeof row.cod_enabled === "boolean" ? row.cod_enabled : Boolean(specs.cod_enabled);
  const rawVariants = Array.isArray(row.variants) ? row.variants : Array.isArray(specs._variants) ? specs._variants : undefined;
  const pricedVariants = Array.isArray(rawVariants) ? rawVariants.filter((v) => Number(v && v.price) > 0) : undefined;
  const variantLabel = row.variantLabel || specs._variantLabel || undefined;
  const singleDimension = typeof row.singleDimension === "boolean" ? row.singleDimension : (typeof specs._singleDimension === "boolean" ? specs._singleDimension : undefined);
  delete specs._variants;
  delete specs._variantLabel;
  delete specs._singleDimension;
  delete specs.cod_enabled;
  const out = { ...row, specs, cod_enabled: codEnabled };
  if (pricedVariants && pricedVariants.length > 1) {
    out.variants = pricedVariants;
    out.price = Math.min(...pricedVariants.map((v) => Number(v.price)));
    if (variantLabel) out.variantLabel = variantLabel;
  } else {
    delete out.variants;
    delete out.variantLabel;
    if (pricedVariants && pricedVariants.length === 1) {
      out.price = Number(pricedVariants[0].price);
    }
  }
  if (typeof singleDimension === "boolean") out.singleDimension = singleDimension;
  return out;
}

function isMissingCodColumn(err) {
  const msg = String((err && (err.message || err.details || err.hint)) || "").toLowerCase();
  return msg.includes("cod_enabled") || msg.includes("variants") || msg.includes("variantlabel") || msg.includes("singledimension");
}

// Public: list products (strict query allowlists prevent injection/WAF abuse)
router.get("/", async (req, res) => {
  try {
    let query = supabase.from("products").select("*").gt("price", 0).order("created_at", { ascending: false }).limit(1000);

    if (req.query.category) {
      const cat = String(req.query.category).trim();
      if (!/^[a-z0-9-]{1,60}$/i.test(cat)) {
        return res.status(400).json({ error: "Invalid category filter" });
      }
      query = query.eq("category", cat);
    }
    if (req.query.brand) {
      const brand = String(req.query.brand).trim();
      if (!/^[a-z0-9 &.-]{1,80}$/i.test(brand)) {
        return res.status(400).json({ error: "Invalid brand filter" });
      }
      query = query.eq("brand", brand);
    }

    const { data, error } = await query;
    if (error) throw error;
    return res.json({ products: (data || []).map(normalizeProductRow).filter((p) => Number(p.price) > 0) });
  } catch (err) {
    console.error("GET /api/products error:", err.message);
    return res.status(500).json({ error: "Failed to load products" });
  }
});

// Admin: create product
router.post("/", requireAdmin, async (req, res) => {
  const parsed = productSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  try {
    let { data, error } = await supabase
      .from("products")
      .insert(parsed.data)
      .select("*")
      .single();

    if (error && isMissingCodColumn(error)) {
      const { cod_enabled, ...rest } = parsed.data;
      const fallback = await supabase
        .from("products")
        .insert({ ...rest, specs: { cod_enabled: Boolean(cod_enabled) } })
        .select("*")
        .single();
      data = fallback.data;
      error = fallback.error;
    }

    if (error) {
      if (error.code === "23505") {
        return res.status(409).json({ error: "A product with this ID already exists" });
      }
      throw error;
    }
    invalidateProductCache();
    return res.status(201).json({ product: normalizeProductRow(data) });
  } catch (err) {
    console.error("POST /api/products error:", err.message);
    return res.status(500).json({ error: "Failed to create product" });
  }
});

// Admin: update product
router.put("/:id", requireAdmin, async (req, res) => {
  const parsed = productSchema.partial().strict().safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  try {
    let { data, error } = await supabase
      .from("products")
      .update({ ...parsed.data, updated_at: new Date().toISOString() })
      .eq("id", req.params.id)
      .select("*")
      .maybeSingle();

    if (error && isMissingCodColumn(error)) {
      const { cod_enabled, ...rest } = parsed.data;
      const { data: existing } = await supabase
        .from("products")
        .select("specs")
        .eq("id", req.params.id)
        .maybeSingle();
      const nextSpecs = {
        ...(existing && existing.specs && typeof existing.specs === "object" ? existing.specs : {}),
        ...(typeof cod_enabled === "boolean" ? { cod_enabled } : {})
      };
      const fallback = await supabase
        .from("products")
        .update({ ...rest, specs: nextSpecs, updated_at: new Date().toISOString() })
        .eq("id", req.params.id)
        .select("*")
        .maybeSingle();
      data = fallback.data;
      error = fallback.error;
    }

    if (error) throw error;
    if (!data) return res.status(404).json({ error: "Product not found" });
    invalidateProductCache();
    return res.json({ product: normalizeProductRow(data) });
  } catch (err) {
    console.error("PUT /api/products error:", err.message);
    return res.status(500).json({ error: "Failed to update product" });
  }
});

// Admin: toggle Pay on Delivery (COD) for a product
router.patch("/:id/cod", requireAdmin, async (req, res) => {
  const parsed = codSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  try {
    let { data, error } = await supabase
      .from("products")
      .update({ cod_enabled: parsed.data.cod_enabled, updated_at: new Date().toISOString() })
      .eq("id", req.params.id)
      .select("*")
      .maybeSingle();

    if (error && isMissingCodColumn(error)) {
      const { data: existing, error: exErr } = await supabase
        .from("products")
        .select("specs")
        .eq("id", req.params.id)
        .maybeSingle();
      if (exErr) throw exErr;
      if (!existing) return res.status(404).json({ error: "Product not found" });
      const nextSpecs = {
        ...(existing.specs && typeof existing.specs === "object" ? existing.specs : {}),
        cod_enabled: parsed.data.cod_enabled
      };
      const fallback = await supabase
        .from("products")
        .update({ specs: nextSpecs, updated_at: new Date().toISOString() })
        .eq("id", req.params.id)
        .select("*")
        .maybeSingle();
      data = fallback.data;
      error = fallback.error;
    }

    if (error) throw error;
    if (!data) return res.status(404).json({ error: "Product not found" });
    invalidateProductCache();
    return res.json({ product: normalizeProductRow(data) });
  } catch (err) {
    console.error("PATCH /api/products/cod error:", err.message);
    return res.status(500).json({ error: "Failed to update Pay on Delivery setting" });
  }
});

// Admin: update stock
router.patch("/:id/stock", requireAdmin, async (req, res) => {
  const parsed = stockSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  try {
    const { data, error } = await supabase
      .from("products")
      .update({ stock: parsed.data.stock, updated_at: new Date().toISOString() })
      .eq("id", req.params.id)
      .select("id, stock")
      .maybeSingle();

    if (error) throw error;
    if (!data) return res.status(404).json({ error: "Product not found" });
    invalidateProductCache();
    return res.json({ product: data });
  } catch (err) {
    console.error("PATCH /api/products/stock error:", err.message);
    return res.status(500).json({ error: "Failed to update stock" });
  }
});

// Admin: delete product
router.delete("/:id", requireAdmin, async (req, res) => {
  try {
    const { error } = await supabase.from("products").delete().eq("id", req.params.id);
    if (error) throw error;
    invalidateProductCache();
    return res.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/products error:", err.message);
    return res.status(500).json({ error: "Failed to delete product" });
  }
});

module.exports = { productsRouter: router };
