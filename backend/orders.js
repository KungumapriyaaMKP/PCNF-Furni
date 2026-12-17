const express = require("express");
const rateLimit = require("express-rate-limit");
const { z } = require("zod");
const { supabase } = require("./db");
const { requireAuth, requireAdmin, optionalAuth } = require("./auth");
const { invalidateProductCache } = require("./ssr");
const { loadActiveCoupons } = require("./coupons");

const router = express.Router();

const ORDER_STATUSES = ["Confirmed", "Packed", "Out for Delivery", "Delivered", "Cancelled"];

const orderLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many order requests. Please wait a few minutes and try again." }
});

async function evaluateCoupon(code, subtotal) {
  const clean = String(code || "").trim().toUpperCase();
  if (!clean) return { valid: false, code: "", discount: 0, msg: "" };
  const activeCoupons = await loadActiveCoupons();
  const c = activeCoupons.find((x) => x.code === clean);
  if (!c) return { valid: false, code: "", discount: 0, msg: "Coupon code not recognised." };
  if (subtotal < (c.min || 0)) {
    return {
      valid: false,
      code: "",
      discount: 0,
      msg: `Minimum order of Rs. ${Number(c.min).toLocaleString("en-IN")} required for ${c.code}.`
    };
  }
  let discount = c.type === "percent" ? Math.round((subtotal * c.value) / 100) : c.value;
  if (c.max) discount = Math.min(discount, c.max);
  discount = Math.min(discount, subtotal);
  return {
    valid: true,
    code: c.code,
    discount,
    msg: `${c.code} applied. You save Rs. ${discount.toLocaleString("en-IN")}.`
  };
}

function serializeOrder(row) {
  const total = Math.round((row.amount_paise || 0) / 100);
  const items = Array.isArray(row.items) ? row.items : [];
  return {
    id: row.id,
    orderId: row.order_ref || `PCN-${String(row.id).padStart(6, "0")}`,
    status: row.status || "Confirmed",
    paymentStatus: row.payment_status || "pending",
    items,
    subtotal: Number(row.subtotal || total),
    discount: Number(row.discount || 0),
    coupon: row.coupon_code || "",
    gst: Number(row.gst_amount || Math.round(total - total / 1.18)),
    total,
    customer: {
      name: row.customer_name || "",
      phone: row.customer_phone || "",
      email: row.customer_email || "",
      address: row.shipping_address || "",
      city: row.city || "Thoothukudi",
      pin: row.pin || "628002",
      notes: row.notes || "",
      payment: row.payment_method || "Pay on Delivery"
    },
    at: row.created_at,
    updatedAt: row.updated_at || row.created_at
  };
}

const createOrderSchema = z
  .object({
    items: z
      .array(
        z
          .object({
            id: z.string().trim().min(1).max(120),
            size: z.string().trim().max(60).default("Standard"),
            qty: z.number().int().min(1).max(20)
          })
          .strict()
      )
      .min(1, "Your cart is empty")
      .max(40),
    coupon: z.string().trim().max(40).optional().default(""),
    customer: z
      .object({
        name: z.string().trim().min(2, "Full name is required").max(120),
        phone: z
          .string()
          .trim()
          .refine((v) => /^(\+?91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/\s+/g, "")), "Enter a valid 10-digit Indian mobile number"),
        email: z.string().trim().email("Enter a valid email address").or(z.literal("")).optional().default(""),
        address: z.string().trim().min(6, "Complete delivery address is required").max(400),
        city: z.string().trim().min(2, "City is required").max(80),
        pin: z.string().trim().regex(/^[1-9]\d{5}$/, "Enter a valid 6-digit Indian pincode"),
        notes: z.string().trim().max(400).optional().default(""),
        payment: z.string().trim().min(2).max(80).default("UPI")
      })
      .strict()
  })
  .strict();

const statusSchema = z
  .object({
    status: z.enum(ORDER_STATUSES),
    paymentStatus: z.enum(["pending", "paid", "refunded"]).optional()
  })
  .strict();

function resolveVariantPrice(product, sizeLabel) {
  if (!product) return 0;
  const variants = Array.isArray(product.variants)
    ? product.variants
    : (product.specs && Array.isArray(product.specs._variants) ? product.specs._variants : null);
  if (variants && variants.length && sizeLabel) {
    const clean = String(sizeLabel).trim();
    const match = variants.find((v) => v.label === clean || clean.startsWith(`${v.label} - `));
    if (match) return Number(match.price) || 0;
  }
  return Number(product.price) || 0;
}

// Public: validate coupon server-side against live product prices
router.post("/validate-coupon", async (req, res) => {
  const code = String((req.body && req.body.code) || "").trim();
  const items = Array.isArray(req.body && req.body.items) ? req.body.items : [];
  let subtotal = Number(req.body && req.body.subtotal) || 0;

  try {
    if (items.length) {
      const ids = [...new Set(items.map((x) => String(x.id)))];
      const { data: prods } = await supabase.from("products").select("id, price, specs").in("id", ids);
      if (prods && prods.length) {
        const prodMap = new Map(prods.map((p) => [p.id, p]));
        subtotal = items.reduce((s, it) => s + resolveVariantPrice(prodMap.get(it.id), it.size) * Math.max(1, Number(it.qty) || 1), 0);
      }
    }
    const result = await evaluateCoupon(code, subtotal);
    return res.json({ ...result, subtotal, total: Math.max(0, subtotal - result.discount) });
  } catch (err) {
    console.error("POST /api/orders/validate-coupon error:", err.message);
    return res.status(500).json({ error: "Unable to validate coupon" });
  }
});

// Authenticated only: place order / complete payment with authoritative DB pricing and stock check
router.post("/", orderLimiter, requireAuth, async (req, res) => {
  const parsed = createOrderSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  const { items, coupon, customer } = parsed.data;

  try {
    const ids = [...new Set(items.map((x) => x.id))];
    const { data: dbProducts, error: prodErr } = await supabase
      .from("products")
      .select("*")
      .in("id", ids);

    if (prodErr) throw prodErr;
    const prodMap = new Map((dbProducts || []).map((p) => [p.id, p]));

    const isCodPayment = /delivery|cod|cash/i.test(customer.payment);

    // Aggregate requested qty per product to verify stock and COD eligibility accurately
    const neededById = new Map();
    const resolvedItems = [];
    let subtotal = 0;

    for (const it of items) {
      const p = prodMap.get(it.id);
      if (!p) {
        return res.status(400).json({ error: `Product "${it.id}" is no longer available.` });
      }
      const unitPrice = resolveVariantPrice(p, it.size);
      if (unitPrice <= 0) {
        return res.status(400).json({ error: `${p.name} (${it.size}) is priced on request. Please enquire on WhatsApp or call +91 82488 93174.` });
      }
      const codAllowed = typeof p.cod_enabled === "boolean"
        ? p.cod_enabled
        : Boolean(p.specs && typeof p.specs === "object" && p.specs.cod_enabled);
      if (isCodPayment && !codAllowed) {
        return res.status(400).json({
          error: `Pay on Delivery is not available for ${p.name}. Please complete payment via UPI, Card, or Net Banking.`
        });
      }
      const nextNeed = (neededById.get(it.id) || 0) + it.qty;
      if (Number(p.stock) < nextNeed) {
        return res.status(409).json({
          error:
            Number(p.stock) === 0
              ? `${p.name} is currently out of stock.`
              : `Only ${p.stock} unit(s) of ${p.name} available in showroom stock.`
        });
      }
      neededById.set(it.id, nextNeed);
      subtotal += unitPrice * it.qty;
      resolvedItems.push({
        id: p.id,
        name: p.name,
        brand: p.brand,
        price: unitPrice,
        size: it.size,
        qty: it.qty
      });
    }

    const couponRes = await evaluateCoupon(coupon, subtotal);
    const discount = couponRes.valid ? couponRes.discount : 0;
    const total = Math.max(1, subtotal - discount);
    const gstAmount = Math.round(total - total / 1.18);
    const orderRef = `PCN-${Math.floor(100000 + Math.random() * 900000)}`;
    const isOnlinePay = !/delivery|cod|cash/i.test(customer.payment);

    // Decrement stock in Supabase for each ordered product
    for (const [prodId, qtyUsed] of neededById.entries()) {
      const p = prodMap.get(prodId);
      const newStock = Math.max(0, Number(p.stock) - qtyUsed);
      const { error: stockErr } = await supabase
        .from("products")
        .update({ stock: newStock, updated_at: new Date().toISOString() })
        .eq("id", prodId);
      if (stockErr) throw stockErr;
    }
    invalidateProductCache();

    const { data: created, error: insErr } = await supabase
      .from("orders")
      .insert({
        order_ref: orderRef,
        user_id: req.user ? req.user.sub : null,
        items: resolvedItems,
        subtotal,
        discount,
        coupon_code: couponRes.valid ? couponRes.code : "",
        gst_amount: gstAmount,
        amount_paise: total * 100,
        payment_method: customer.payment,
        payment_status: isOnlinePay ? "paid" : "pending",
        customer_name: customer.name,
        customer_phone: customer.phone,
        customer_email: customer.email || (req.user ? req.user.email : ""),
        shipping_address: customer.address,
        city: customer.city,
        pin: customer.pin,
        notes: customer.notes || "",
        status: "Confirmed"
      })
      .select("*")
      .single();

    if (insErr) throw insErr;

    // Also update signed-in user's saved delivery address for faster next checkout
    if (req.user && req.user.sub) {
      await supabase
        .from("users")
        .update({
          phone: customer.phone,
          address: customer.address,
          city: customer.city,
          pin: customer.pin
        })
        .eq("id", req.user.sub);
    }

    return res.status(201).json({ order: serializeOrder(created) });
  } catch (err) {
    console.error("POST /api/orders error:", err.message);
    return res.status(500).json({ error: "Unable to place order. Please try again." });
  }
});

// Authenticated user: list own orders
router.get("/mine", requireAuth, async (req, res) => {
  try {
    const safeEmail = String(req.user.email || "").replace(/"/g, "");
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .or(`user_id.eq.${Number(req.user.sub)},customer_email.eq."${safeEmail}"`)
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) throw error;
    return res.json({ orders: (data || []).map(serializeOrder) });
  } catch (err) {
    console.error("GET /api/orders/mine error:", err.message);
    return res.status(500).json({ error: "Failed to load your orders" });
  }
});

// Public: look up an order receipt by order reference (rate-limited; masks PII for non-owners)
router.get("/track/:orderRef", orderLimiter, optionalAuth, async (req, res) => {
  const ref = String(req.params.orderRef || "").trim().toUpperCase();
  if (!/^PCN-[A-Z0-9-]{4,24}$/.test(ref)) return res.status(400).json({ error: "Valid Order ID is required" });

  try {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .eq("order_ref", ref)
      .maybeSingle();

    if (error) throw error;
    if (!data) return res.status(404).json({ error: "Order not found" });

    const serialized = serializeOrder(data);
    const isOwnerOrAdmin =
      req.user &&
      (req.user.role === "admin" ||
        req.user.sub === data.user_id ||
        (data.customer_email && req.user.email === data.customer_email.toLowerCase()));

    if (!isOwnerOrAdmin) {
      const first = (serialized.customer.name || "").trim().charAt(0);
      serialized.customer.name = first ? `${first}***` : "Customer";
      serialized.customer.phone = serialized.customer.phone
        ? serialized.customer.phone.replace(/\d(?=\d{4})/g, "*")
        : "";
      serialized.customer.email = "";
      serialized.customer.address = `${serialized.customer.city || "Thoothukudi"}, ${serialized.customer.pin || "628002"}`;
      serialized.customer.notes = "";
    }
    return res.json({ order: serialized });
  } catch (err) {
    console.error("GET /api/orders/track error:", err.message);
    return res.status(500).json({ error: "Unable to load order" });
  }
});

// Admin: list all store orders with revenue metrics
router.get("/", requireAdmin, async (_req, res) => {
  try {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200);

    if (error) throw error;
    const list = (data || []).map(serializeOrder);
    const revenue = list
      .filter((o) => o.status !== "Cancelled")
      .reduce((sum, o) => sum + o.total, 0);
    return res.json({ orders: list, revenue });
  } catch (err) {
    console.error("GET /api/orders error:", err.message);
    return res.status(500).json({ error: "Failed to load orders" });
  }
});

// Admin: update order status (auto-restores inventory on cancellation)
router.patch("/:id/status", requireAdmin, async (req, res) => {
  const parsed = statusSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  const key = String(req.params.id || "").trim();
  const nextStatus = parsed.data.status;

  try {
    const query = supabase.from("orders").select("*");
    const { data: existing, error: findErr } = key.startsWith("PCN-")
      ? await query.eq("order_ref", key).maybeSingle()
      : await query.eq("id", Number(key)).maybeSingle();

    if (findErr) throw findErr;
    if (!existing) return res.status(404).json({ error: "Order not found" });

    // Restore stock if moving into Cancelled, or re-deduct if reactivated from Cancelled
    const prevCancelled = existing.status === "Cancelled";
    const nowCancelled = nextStatus === "Cancelled";
    if (prevCancelled !== nowCancelled && Array.isArray(existing.items)) {
      const deltaSign = nowCancelled ? 1 : -1;
      for (const it of existing.items) {
        if (!it.id) continue;
        const { data: p } = await supabase.from("products").select("stock").eq("id", it.id).maybeSingle();
        if (p) {
          const updatedStock = Math.max(0, Number(p.stock) + deltaSign * (Number(it.qty) || 1));
          await supabase
            .from("products")
            .update({ stock: updatedStock, updated_at: new Date().toISOString() })
            .eq("id", it.id);
        }
      }
    }

    const patch = { status: nextStatus, updated_at: new Date().toISOString() };
    if (parsed.data.paymentStatus) {
      patch.payment_status = parsed.data.paymentStatus;
    } else if (nextStatus === "Delivered") {
      patch.payment_status = "paid";
    } else if (nextStatus === "Cancelled" && existing.payment_status === "paid") {
      patch.payment_status = "refunded";
    }

    const { data: updated, error: updErr } = await supabase
      .from("orders")
      .update(patch)
      .eq("id", existing.id)
      .select("*")
      .single();

    if (updErr) throw updErr;
    if (prevCancelled !== nowCancelled) invalidateProductCache();
    return res.json({ order: serializeOrder(updated) });
  } catch (err) {
    console.error("PATCH /api/orders/status error:", err.message);
    return res.status(500).json({ error: "Failed to update order status" });
  }
});

module.exports = { ordersRouter: router };
