const express = require("express");
const rateLimit = require("express-rate-limit");
const { z } = require("zod");
const { supabase } = require("./db");
const { requireAdmin } = require("./auth");

const router = express.Router();

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many enquiry submissions. Please call us directly on +91 82488 93174." }
});

const createEnquirySchema = z
  .object({
    type: z.string().trim().max(40).default("showroom"),
    name: z.string().trim().min(2, "Please enter your name").max(120),
    phone: z.string().trim().min(8, "Please enter a valid phone number").max(30),
    email: z.string().trim().max(180).optional().default(""),
    product: z.string().trim().max(200).optional().default(""),
    visit_date: z.string().trim().max(30).optional().default(""),
    message: z.string().trim().max(1000).optional().default("")
  })
  .strict();

const statusSchema = z
  .object({
    status: z.enum(["New", "Contacted", "Closed"])
  })
  .strict();

// Public: submit showroom visit / quote enquiry
router.post("/", enquiryLimiter, async (req, res) => {
  const parsed = createEnquirySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  try {
    const { data, error } = await supabase
      .from("enquiries")
      .insert({ ...parsed.data, status: "New" })
      .select("*")
      .single();

    if (error) throw error;
    return res.status(201).json({ enquiry: data });
  } catch (err) {
    console.error("POST /api/enquiries error:", err.message);
    return res.status(500).json({ error: "Unable to save enquiry" });
  }
});

// Admin: list enquiries
router.get("/", requireAdmin, async (_req, res) => {
  try {
    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200);

    if (error) throw error;
    return res.json({ enquiries: data || [] });
  } catch (err) {
    console.error("GET /api/enquiries error:", err.message);
    return res.status(500).json({ error: "Failed to load enquiries" });
  }
});

// Admin: update enquiry status
router.patch("/:id", requireAdmin, async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Invalid enquiry ID" });
  }
  const parsed = statusSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  try {
    const { data, error } = await supabase
      .from("enquiries")
      .update({ status: parsed.data.status })
      .eq("id", id)
      .select("*")
      .maybeSingle();

    if (error) throw error;
    if (!data) return res.status(404).json({ error: "Enquiry not found" });
    return res.json({ enquiry: data });
  } catch (err) {
    console.error("PATCH /api/enquiries error:", err.message);
    return res.status(500).json({ error: "Failed to update enquiry" });
  }
});

module.exports = { enquiriesRouter: router };
