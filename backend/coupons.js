const express = require("express");
const { z } = require("zod");
const { supabase } = require("./db");
const { requireAdmin } = require("./auth");

const router = express.Router();

const couponSchema = z.object({
  code: z
    .string()
    .trim()
    .min(3, "Coupon code must be at least 3 characters")
    .max(32, "Coupon code must be at most 32 characters")
    .regex(/^[A-Za-z0-9_-]+$/, "Coupon code can only contain letters, numbers, hyphens, and underscores"),
  title: z.string().trim().max(160).optional().default(""),
  desc: z.string().trim().max(400).optional().default(""),
  type: z.enum(["flat", "percent"]).default("flat"),
  value: z.coerce.number().int().min(1, "Discount value must be at least 1").max(1000000),
  min: z.coerce.number().int().min(0).max(10000000).optional().default(0),
  max: z.union([z.coerce.number().int().min(0).max(10000000), z.null(), z.literal("")]).optional().default(null),
  active: z.boolean().optional().default(true)
});

function serializeCoupon(row) {
  return {
    code: String(row.code || "").toUpperCase(),
    title: row.title || "",
    desc: row.description || "",
    type: row.type === "percent" ? "percent" : "flat",
    value: Number(row.value || 0),
    min: Number(row.min_order || 0),
    max: row.max_discount != null ? Number(row.max_discount) : null,
    active: row.active !== false,
    created_at: row.created_at || null,
    updated_at: row.updated_at || null
  };
}

function isMissingTableError(err) {
  const msg = String((err && err.message) || "");
  return /coupons/i.test(msg) && (/does not exist|schema cache|could not find the table/i.test(msg));
}

async function loadActiveCoupons() {
  try {
    const { data, error } = await supabase
      .from("coupons")
      .select("*")
      .eq("active", true)
      .order("created_at", { ascending: false });
    if (error) {
      if (isMissingTableError(error)) return [];
      throw error;
    }
    return (data || []).map(serializeCoupon);
  } catch (err) {
    console.warn("loadActiveCoupons warning:", err.message);
    return [];
  }
}

// Public: list active coupons for checkout
router.get("/", async (_req, res) => {
  try {
    const coupons = await loadActiveCoupons();
    return res.json({ coupons });
  } catch (err) {
    console.error("GET /api/coupons error:", err.message);
    return res.json({ coupons: [] });
  }
});

// Admin: list all coupons (active & paused)
router.get("/all", requireAdmin, async (_req, res) => {
  try {
    const { data, error } = await supabase
      .from("coupons")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      if (isMissingTableError(error)) return res.json({ coupons: [] });
      throw error;
    }
    return res.json({ coupons: (data || []).map(serializeCoupon) });
  } catch (err) {
    console.error("GET /api/coupons/all error:", err.message);
    return res.status(500).json({ error: "Failed to load coupons" });
  }
});

// Admin: create coupon
router.post("/", requireAdmin, async (req, res) => {
  try {
    const parsed = couponSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0].message });
    }
    const d = parsed.data;
    if (d.type === "percent" && d.value > 95) {
      return res.status(400).json({ error: "Percentage discount cannot exceed 95%" });
    }
    const code = d.code.toUpperCase();
    const row = {
      code,
      title: d.title || (d.type === "percent" ? `${d.value}% Off` : `Flat Rs. ${d.value.toLocaleString("en-IN")} Off`),
      description: d.desc || "",
      type: d.type,
      value: d.value,
      min_order: d.min || 0,
      max_discount: d.type === "percent" && d.max !== "" && d.max != null && Number(d.max) > 0 ? Number(d.max) : null,
      active: d.active !== false,
      updated_at: new Date().toISOString()
    };

    const { data, error } = await supabase
      .from("coupons")
      .insert(row)
      .select("*")
      .single();

    if (error) {
      if (error.code === "23505") {
        return res.status(409).json({ error: "A coupon with this code already exists" });
      }
      throw error;
    }
    return res.status(201).json({ coupon: serializeCoupon(data) });
  } catch (err) {
    console.error("POST /api/coupons error:", err.message);
    return res.status(500).json({ error: "Failed to create coupon" });
  }
});

// Admin: update coupon
router.put("/:code", requireAdmin, async (req, res) => {
  try {
    const targetCode = String(req.params.code || "").trim().toUpperCase();
    if (!targetCode) return res.status(400).json({ error: "Invalid coupon code" });

    const parsed = couponSchema.safeParse({ ...req.body, code: req.body.code || targetCode });
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0].message });
    }
    const d = parsed.data;
    if (d.type === "percent" && d.value > 95) {
      return res.status(400).json({ error: "Percentage discount cannot exceed 95%" });
    }

    const patch = {
      title: d.title || (d.type === "percent" ? `${d.value}% Off` : `Flat Rs. ${d.value.toLocaleString("en-IN")} Off`),
      description: d.desc || "",
      type: d.type,
      value: d.value,
      min_order: d.min || 0,
      max_discount: d.type === "percent" && d.max !== "" && d.max != null && Number(d.max) > 0 ? Number(d.max) : null,
      active: d.active !== false,
      updated_at: new Date().toISOString()
    };

    const { data, error } = await supabase
      .from("coupons")
      .update(patch)
      .eq("code", targetCode)
      .select("*")
      .maybeSingle();

    if (error) throw error;
    if (!data) return res.status(404).json({ error: "Coupon not found" });
    return res.json({ coupon: serializeCoupon(data) });
  } catch (err) {
    console.error("PUT /api/coupons/:code error:", err.message);
    return res.status(500).json({ error: "Failed to update coupon" });
  }
});

// Admin: delete coupon
router.delete("/:code", requireAdmin, async (req, res) => {
  try {
    const targetCode = String(req.params.code || "").trim().toUpperCase();
    if (!targetCode) return res.status(400).json({ error: "Invalid coupon code" });

    const { data, error } = await supabase
      .from("coupons")
      .delete()
      .eq("code", targetCode)
      .select("code")
      .maybeSingle();

    if (error) throw error;
    if (!data) return res.status(404).json({ error: "Coupon not found" });
    return res.json({ deleted: true, code: data.code });
  } catch (err) {
    console.error("DELETE /api/coupons/:code error:", err.message);
    return res.status(500).json({ error: "Failed to delete coupon" });
  }
});

module.exports = { couponsRouter: router, loadActiveCoupons };
