const path = require("path");
const fs = require("fs");
const vm = require("vm");
require(path.join(__dirname, "..", "backend", "node_modules", "dotenv")).config({
  path: path.join(__dirname, "..", "backend", ".env")
});
const { Client } = require(path.join(__dirname, "..", "backend", "node_modules", "pg"));
const { createClient } = require(path.join(__dirname, "..", "backend", "node_modules", "@supabase/supabase-js"));

// Load window.PRODUCTS from assets/js/data.js cleanly
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", "assets", "js", "data.js"), "utf8"), sandbox);
const products = sandbox.window.PRODUCTS || [];

const MIGRATION_SQL = `
ALTER TABLE users ADD COLUMN IF NOT EXISTS address TEXT NOT NULL DEFAULT '';
ALTER TABLE users ADD COLUMN IF NOT EXISTS city VARCHAR(80) NOT NULL DEFAULT 'Thoothukudi';
ALTER TABLE users ADD COLUMN IF NOT EXISTS pin VARCHAR(12) NOT NULL DEFAULT '628002';

ALTER TABLE products ADD COLUMN IF NOT EXISTS specs JSONB NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE products ADD COLUMN IF NOT EXISTS firmness VARCHAR(20);
ALTER TABLE products ADD COLUMN IF NOT EXISTS type VARCHAR(20);
ALTER TABLE products ADD COLUMN IF NOT EXISTS cod_enabled BOOLEAN NOT NULL DEFAULT FALSE;

ALTER TABLE orders ADD COLUMN IF NOT EXISTS order_ref VARCHAR(40) UNIQUE;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS items JSONB NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS subtotal INTEGER NOT NULL DEFAULT 0;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS discount INTEGER NOT NULL DEFAULT 0;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS coupon_code VARCHAR(40) NOT NULL DEFAULT '';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS gst_amount INTEGER NOT NULL DEFAULT 0;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_method VARCHAR(80) NOT NULL DEFAULT 'Pay on Delivery';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_status VARCHAR(30) NOT NULL DEFAULT 'pending';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS customer_name VARCHAR(120) NOT NULL DEFAULT '';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS customer_phone VARCHAR(30) NOT NULL DEFAULT '';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS customer_email VARCHAR(180) NOT NULL DEFAULT '';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS shipping_address TEXT NOT NULL DEFAULT '';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS city VARCHAR(80) NOT NULL DEFAULT 'Thoothukudi';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS pin VARCHAR(12) NOT NULL DEFAULT '628002';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS notes TEXT NOT NULL DEFAULT '';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

CREATE TABLE IF NOT EXISTS enquiries (
  id SERIAL PRIMARY KEY,
  type VARCHAR(40) NOT NULL DEFAULT 'showroom',
  name VARCHAR(120) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  email VARCHAR(180) NOT NULL DEFAULT '',
  product VARCHAR(200) NOT NULL DEFAULT '',
  visit_date VARCHAR(30) NOT NULL DEFAULT '',
  message TEXT NOT NULL DEFAULT '',
  status VARCHAR(30) NOT NULL DEFAULT 'New',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS coupons (
  code VARCHAR(40) PRIMARY KEY,
  title VARCHAR(160) NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  type VARCHAR(20) NOT NULL DEFAULT 'flat' CHECK (type IN ('flat', 'percent')),
  value INTEGER NOT NULL CHECK (value > 0),
  min_order INTEGER NOT NULL DEFAULT 0 CHECK (min_order >= 0),
  max_discount INTEGER CHECK (max_discount IS NULL OR max_discount >= 0),
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

GRANT ALL ON TABLE public.coupons, public.enquiries, public.orders, public.products, public.users TO service_role;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO service_role;
NOTIFY pgrst, 'reload schema';
`;

async function syncViaSupabaseRest() {
  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false }
  });
  const validSet = new Set(products.map((p) => p.id));

  // Fetch existing product IDs so we can delete any unpriced / removed rows
  const { data: existing, error: listErr } = await sb.from("products").select("id, price").limit(2000);
  if (listErr) throw listErr;
  const toDelete = (existing || []).map((r) => r.id).filter((id) => !validSet.has(id));
  let deleted = 0;
  for (let i = 0; i < toDelete.length; i += 100) {
    const chunk = toDelete.slice(i, i + 100);
    const { error: delErr } = await sb.from("products").delete().in("id", chunk);
    if (delErr) throw delErr;
    deleted += chunk.length;
  }
  console.log("Deleted unpriced/legacy products via Supabase API:", deleted);

  const rows = products.map((p) => {
    const defaultStock = p.stock != null ? Number(p.stock) : (p.price >= 40000 ? 5 : p.price >= 20000 ? 8 : 12);
    const mergedSpecs = { ...(p.specs || {}), cod_enabled: Boolean(p.cod_enabled) };
    if (Array.isArray(p.variants) && p.variants.length) mergedSpecs._variants = p.variants;
    if (p.variantLabel) mergedSpecs._variantLabel = p.variantLabel;
    if (typeof p.singleDimension === "boolean") mergedSpecs._singleDimension = p.singleDimension;
    return {
      id: p.id,
      name: p.name,
      brand: p.brand,
      category: p.category,
      price: Number(p.price),
      image: p.image,
      badge: p.badge || null,
      featured: p.featured || null,
      sizes: p.sizes || [],
      summary: p.summary || "",
      specs: mergedSpecs,
      firmness: p.firmness || null,
      type: p.type || null,
      stock: defaultStock,
      cod_enabled: Boolean(p.cod_enabled),
      updated_at: new Date().toISOString()
    };
  });

  for (let i = 0; i < rows.length; i += 50) {
    const chunk = rows.slice(i, i + 50);
    let { error: upErr } = await sb.from("products").upsert(chunk, { onConflict: "id" });
    if (upErr && String(upErr.message || "").includes("cod_enabled")) {
      const stripped = chunk.map(({ cod_enabled, ...rest }) => rest);
      const retry = await sb.from("products").upsert(stripped, { onConflict: "id" });
      upErr = retry.error;
    }
    if (upErr) throw upErr;
  }

  const { count, error: cntErr } = await sb.from("products").select("id", { count: "exact", head: true });
  if (cntErr) throw cntErr;
  const { count: zeroCnt, error: zErr } = await sb.from("products").select("id", { count: "exact", head: true }).lte("price", 0);
  if (zErr) throw zErr;
  console.log(`Supabase DB synced cleanly: ${count} products total, ${zeroCnt} unpriced.`);
}

(async () => {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });
  try {
    await client.connect();
  } catch (pgErr) {
    console.log("Direct Postgres host unavailable on IPv4 (" + pgErr.message + "), syncing via Supabase HTTPS API...");
    await syncViaSupabaseRest();
    return;
  }
  console.log("Connected to Supabase Postgres.");
  await client.query(MIGRATION_SQL);
  console.log("Schema migration applied and PostgREST schema reload triggered.");

  // Clear all legacy demo products not present in the official 2026 PDF catalogue
  const validIds = products.map((p) => p.id);
  const delRes = await client.query("DELETE FROM products WHERE NOT (id = ANY($1::text[]))", [validIds]);
  console.log("Cleared legacy demo products from Supabase:", delRes.rowCount);

  // Upsert all official 2026 PDF catalogue products
  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    const defaultStock = p.stock != null ? Number(p.stock) : (p.price >= 40000 ? 5 : p.price >= 20000 ? 8 : 12);
    const mergedSpecs = { ...(p.specs || {}) };
    if (Array.isArray(p.variants) && p.variants.length) mergedSpecs._variants = p.variants;
    if (p.variantLabel) mergedSpecs._variantLabel = p.variantLabel;
    if (typeof p.singleDimension === "boolean") mergedSpecs._singleDimension = p.singleDimension;
    await client.query(
      `INSERT INTO products (id, name, brand, category, price, image, badge, featured, sizes, summary, specs, firmness, type, stock, cod_enabled, updated_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,NOW())
       ON CONFLICT (id) DO UPDATE SET
         name=EXCLUDED.name, brand=EXCLUDED.brand, category=EXCLUDED.category,
         price=EXCLUDED.price, image=EXCLUDED.image, badge=EXCLUDED.badge,
         featured=EXCLUDED.featured, sizes=EXCLUDED.sizes, summary=EXCLUDED.summary,
         specs=EXCLUDED.specs, firmness=EXCLUDED.firmness, type=EXCLUDED.type,
         stock=EXCLUDED.stock, cod_enabled=EXCLUDED.cod_enabled,
         updated_at=NOW()`,
      [
        p.id, p.name, p.brand, p.category, Number(p.price), p.image,
        p.badge || null, p.featured || null, p.sizes || [], p.summary || "",
        JSON.stringify(mergedSpecs), p.firmness || null, p.type || null, defaultStock, Boolean(p.cod_enabled)
      ]
    );
  }
  const { rows } = await client.query("SELECT COUNT(*)::int AS cnt FROM products");
  console.log("Seeded products in Supabase:", rows[0].cnt);
  await client.end();

  // Verify PostgREST API sees the new schema cleanly
  await new Promise((r) => setTimeout(r, 1200));
  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
  const { data: prodCheck, error: pErr } = await sb.from("products").select("id,name,stock,specs").limit(3);
  const { error: eErr } = await sb.from("enquiries").select("id").limit(1);
  console.log("PostgREST products check:", pErr ? pErr.message : `${prodCheck.length} sample rows OK`);
  console.log("PostgREST enquiries check:", eErr ? eErr.message : "OK");
})().catch((err) => {
  console.error("MIGRATION ERROR:", err.message);
  process.exit(1);
});
