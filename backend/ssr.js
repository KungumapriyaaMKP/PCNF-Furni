const fs = require("fs");
const path = require("path");
const vm = require("vm");
const jwt = require("jsonwebtoken");
const { supabase } = require("./db");

const ROOT = path.join(__dirname, "..");
const COOKIE_NAME = "pcnf_token";
const CACHE_TTL_MS = 30 * 1000;

const CATEGORIES = [
  {
    id: "lockers-locks",
    label: "Lockers & Locks",
    brand: "Godrej",
    desc: "Shop genuine Godrej NX Pro, Matrix, Rhino V1, Safire fire-resistant, and Dreambox home lockers and digital safes at P Chinnakannu Nadar Firm on WGC Road, Thoothukudi."
  },
  {
    id: "travel",
    label: "Bags and Luggage",
    brand: "American Tourister",
    desc: "Explore American Tourister trolley bags, cabin luggage, and travel gear at P Chinnakannu Nadar Firm on WGC Road, Thoothukudi, backed by official brand warranty."
  },
  {
    id: "mattresses",
    label: "Mattresses",
    brand: "Sleepwell",
    desc: "Compare Sleepwell, Peps, Cirrus, and Kurlon orthopedic, natural latex, pocket spring, and memory foam mattresses at P Chinnakannu Nadar Firm, Thoothukudi."
  },
  {
    id: "beds",
    label: "Cot / Beds",
    brand: "Godrej Interio",
    desc: "Browse Godrej Interio wooden and hydraulic storage beds and cots at P Chinnakannu Nadar Firm on WGC Road, Thoothukudi, with local home delivery."
  },
  {
    id: "storage",
    label: "Wardrobes & Storage",
    brand: "Godrej Interio",
    desc: "Discover Godrej Interio steel almirahs, slimline wardrobes, and bedroom storage at P Chinnakannu Nadar Firm, Thoothukudi, with showroom installation."
  },
  {
    id: "sofas",
    label: "Sofas & Seating",
    brand: "Godrej Interio",
    desc: "Explore Godrej Interio fabric sofas, recliners, and living room seating at P Chinnakannu Nadar Firm on WGC Road, Thoothukudi, trusted since 1947."
  },
  {
    id: "office",
    label: "Home & Office Furnitures",
    brand: "Godrej Interio",
    desc: "Shop Godrej Interio ergonomic office chairs, study tables, and dining sets at P Chinnakannu Nadar Firm, Thoothukudi, for home and workspace comfort."
  },
  {
    id: "home-essentials",
    label: "Home Essentials / Decors",
    brand: "PCNF",
    desc: "Browse curated home essentials, pillows, bed linen, and practical decor at P Chinnakannu Nadar Firm on WGC Road, Thoothukudi, trusted since 1947."
  }
];

const HEART_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" aria-hidden="true"><path d="M12 20.5s-7.5-4.7-9.3-9A5.4 5.4 0 0 1 12 6a5.4 5.4 0 0 1 9.3 5.5c-1.8 4.3-9.3 9-9.3 9z"/></svg>';

const SEARCH_STOPWORDS = new Set([
  "a", "an", "the", "for", "with", "and", "or", "in", "on", "of", "to", "at", "by", "from",
  "my", "our", "your", "best", "good", "top", "new", "latest", "buy", "price", "cost", "rate",
  "online", "shop", "store", "showroom", "near", "me", "thoothukudi", "tuticorin"
]);

const SEARCH_SYNONYMS = {
  almirah: ["wardrobe", "almirah", "cupboard"],
  almira: ["almirah", "wardrobe", "cupboard"],
  almari: ["almirah", "wardrobe", "cupboard"],
  almarah: ["almirah", "wardrobe", "cupboard"],
  cupboard: ["wardrobe", "almirah", "cabinet"],
  closet: ["wardrobe", "almirah"],
  bureau: ["almirah", "wardrobe"],
  beero: ["almirah", "wardrobe"],
  beeru: ["almirah", "wardrobe"],
  biro: ["almirah", "wardrobe"],
  buro: ["almirah", "wardrobe"],
  safe: ["safe", "locker", "security"],
  locker: ["locker", "safe", "security"],
  lokar: ["locker", "safe", "security"],
  vault: ["safe", "locker", "security"],
  tijori: ["safe", "locker"],
  cashbox: ["safe", "locker"],
  couch: ["sofa", "recliner"],
  settee: ["sofa"],
  divan: ["sofa", "bed"],
  diwan: ["sofa", "bed", "cot"],
  lounger: ["recliner", "sofa"],
  cot: ["bed", "beds", "cot"],
  bed: ["bed", "cot", "beds"],
  kattil: ["bed", "cot", "beds"],
  katil: ["bed", "cot", "beds"],
  palang: ["bed", "cot", "beds"],
  gadda: ["mattress", "mattresses"],
  methai: ["mattress", "mattresses"],
  metha: ["mattress", "mattresses"],
  bedding: ["mattress", "pillow", "protector"],
  suitcase: ["luggage", "trolley", "bag"],
  trolley: ["luggage", "suitcase", "bag"],
  strolley: ["luggage", "suitcase", "bag"],
  duffel: ["luggage", "bag"],
  backpack: ["bag", "luggage"],
  bag: ["luggage", "suitcase", "trolley", "bag"],
  cushion: ["pillow", "pillows", "cushion"],
  thalaianai: ["pillow", "pillows"],
  takiya: ["pillow", "pillows"],
  bolster: ["bolster", "pillow", "cushion"],
  desk: ["table", "study", "office", "work"],
  dinning: ["dining"],
  daining: ["dining"],
  ortho: ["ortho", "orthopedic", "spine"],
  backpain: ["ortho", "orthopedic", "spine"],
  spine: ["spine", "spinetech", "ortho"],
  teak: ["sheesham", "wood", "solid"],
  wooden: ["wood", "sheesham"],
  steel: ["steel", "almirah", "wardrobe", "locker"],
  iron: ["steel", "almirah", "locker"],
  dresser: ["dresser", "dressing", "mirror"],
  tv: ["media", "entertainment", "tv"],
  shoe: ["shoe", "rack"]
};

function normSearchText(s) {
  return String(s == null ? "" : s).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function phoneticKey(word) {
  if (!word) return "";
  let s = String(word).toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!s) return "";
  return s
    .replace(/ph/g, "f")
    .replace(/ck/g, "k")
    .replace(/gh/g, "g")
    .replace(/kn/g, "n")
    .replace(/wr/g, "r")
    .replace(/sh/g, "s")
    .replace(/ch/g, "c")
    .replace(/q/g, "k")
    .replace(/c(?=[eiy])/g, "s")
    .replace(/c/g, "k")
    .replace(/z/g, "s")
    .replace(/w/g, "v")
    .replace(/x/g, "ks")
    .replace(/y/g, "i")
    .replace(/(ee|ea|ei|ie)/g, "i")
    .replace(/(oo|ou)/g, "u")
    .replace(/(ai|ay)/g, "e")
    .replace(/(.)\1+/g, "$1");
}

function bigramDice(a, b) {
  if (!a || !b || a.length < 2 || b.length < 2) return 0;
  const sa = new Set();
  const sb = new Set();
  for (let i = 0; i < a.length - 1; i++) sa.add(a.slice(i, i + 2));
  for (let i = 0; i < b.length - 1; i++) sb.add(b.slice(i, i + 2));
  let hit = 0;
  sa.forEach((g) => { if (sb.has(g)) hit++; });
  return (2 * hit) / (sa.size + sb.size);
}

function subseqScore(needle, hay) {
  if (!needle || !hay || needle.length < 3 || needle.length >= hay.length) return 0;
  let ni = 0;
  let firstIdx = -1;
  let lastIdx = -1;
  let gaps = 0;
  for (let hi = 0; hi < hay.length && ni < needle.length; hi++) {
    if (hay.charCodeAt(hi) === needle.charCodeAt(ni)) {
      if (firstIdx === -1) firstIdx = hi;
      else if (hi > lastIdx + 1) gaps += hi - lastIdx - 1;
      lastIdx = hi;
      ni++;
    }
  }
  if (ni !== needle.length) return 0;
  const span = lastIdx - firstIdx + 1;
  const density = needle.length / span;
  if (density < 0.48 || gaps > needle.length + 2) return 0;
  return Math.round(42 + density * 24 + (firstIdx === 0 ? 12 : 0));
}

function damerauDist(a, b, maxDist) {
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > maxDist) return maxDist + 1;
  if (!la) return lb;
  if (!lb) return la;
  let prev2 = new Array(lb + 1);
  let prev1 = new Array(lb + 1);
  let curr = new Array(lb + 1);
  for (let j = 0; j <= lb; j++) prev1[j] = j;
  for (let i = 1; i <= la; i++) {
    curr[0] = i;
    let rowMin = i;
    const ca = a.charCodeAt(i - 1);
    for (let j = 1; j <= lb; j++) {
      const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
      let val = Math.min(prev1[j] + 1, curr[j - 1] + 1, prev1[j - 1] + cost);
      if (i > 1 && j > 1 && ca === b.charCodeAt(j - 2) && a.charCodeAt(i - 2) === b.charCodeAt(j - 1)) {
        val = Math.min(val, prev2[j - 2] + 1);
      }
      curr[j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return maxDist + 1;
    const tmp = prev2;
    prev2 = prev1;
    prev1 = curr;
    curr = tmp;
  }
  return prev1[lb];
}

const SYNONYM_ENTRIES = Object.keys(SEARCH_SYNONYMS).map((k) => ({
  key: k,
  ph: phoneticKey(k),
  aliases: SEARCH_SYNONYMS[k]
}));

function getFuzzyAliases(token, tokPh) {
  if (SEARCH_SYNONYMS[token]) return SEARCH_SYNONYMS[token];
  if (token.length < 3) return null;
  for (let i = 0; i < SYNONYM_ENTRIES.length; i++) {
    const e = SYNONYM_ENTRIES[i];
    if (e.ph && tokPh && e.ph === tokPh) return e.aliases;
    if (token.length >= 4 && Math.abs(e.key.length - token.length) <= 1 && damerauDist(token, e.key, 1) <= 1) {
      return e.aliases;
    }
  }
  return null;
}

function scoreRawToken(token, field, tokPh) {
  if (!token || !field.norm) return 0;
  const { words, phWords, compact, phCompact } = field;
  const tPh = tokPh || phoneticKey(token);
  let best = 0;
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (w === token) return 100;
    if (w.startsWith(token)) {
      const sc = 88 + Math.min(10, Math.round((token.length / w.length) * 10));
      if (sc > best) best = sc;
    } else if (token.length >= 3 && w.includes(token)) {
      if (76 > best) best = 76;
    }
  }
  if (best >= 88) return best;
  if (token.length >= 3 && compact.includes(token)) best = Math.max(best, 78);
  if (tPh.length >= 3 && phCompact.includes(tPh)) best = Math.max(best, 74);

  const maxD = token.length >= 8 ? 3 : token.length >= 5 ? 2 : 1;
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (w.length < 2) continue;
    const pw = phWords[i];
    if (tPh.length >= 3 && pw) {
      if (pw === tPh) {
        if (84 > best) best = 84;
        continue;
      }
      if (pw.startsWith(tPh)) {
        const sc = 76 + Math.min(6, Math.round((tPh.length / pw.length) * 6));
        if (sc > best) best = sc;
      }
    }
    if (token.length >= 3 && w.length >= 3) {
      const allowDist = (token.length === 3 && w.length === 3 && token[0] !== w[0]) ? 0 : maxD;
      const d = allowDist > 0 ? damerauDist(token, w, allowDist) : 99;
      if (d <= allowDist) {
        const sc = d === 1 ? 72 : d === 2 ? 58 : 46;
        if (sc > best) best = sc;
        continue;
      }
      if (tPh.length >= 4 && pw.length >= 4) {
        const phMax = tPh.length >= 6 ? 2 : 1;
        const dp = damerauDist(tPh, pw, phMax);
        if (dp <= phMax) {
          const sc = dp === 1 ? 68 : 54;
          if (sc > best) best = sc;
          continue;
        }
      }
      if (w.length > token.length && (token.length >= 4 || token[0] === w[0])) {
        const sliceLen = Math.min(w.length, token.length + 1);
        const dPref = Math.min(
          damerauDist(token, w.slice(0, token.length), 1),
          damerauDist(token, w.slice(0, sliceLen), 1)
        );
        if (dPref <= 1 && 64 > best) best = 64;
      }
      if (token.length >= 5 && best < 62 && Math.abs(token.length - w.length) <= 3) {
        const dice = bigramDice(tPh || token, pw || w);
        if (dice >= 0.62) {
          const sc = Math.round(44 + dice * 24);
          if (sc > best) best = sc;
        }
      }
      if (token.length >= 4 && best < 60 && token[0] === w[0]) {
        const sub = subseqScore(token, w);
        if (sub > best) best = sub;
      }
    }
  }
  return best;
}

function prepField(raw, weight) {
  const norm = normSearchText(raw);
  const words = norm ? norm.split(" ") : [];
  const phWords = words.map(phoneticKey);
  const compact = norm.replace(/\s+/g, "");
  const phCompact = phoneticKey(compact);
  return { norm, words, phWords, compact, phCompact, weight };
}

function fuzzyScoreProduct(product, query) {
  const qNorm = normSearchText(query);
  if (!qNorm) return 1;
  const rawTokens = qNorm.split(" ").filter(Boolean);
  if (!rawTokens.length) return 1;
  const meaningful = rawTokens.filter((t) => !SEARCH_STOPWORDS.has(t));
  const tokens = meaningful.length ? meaningful : rawTokens;

  const cat = CATEGORIES.find((c) => c.id === product.category);
  const specVals = product.specs && typeof product.specs === "object"
    ? Object.entries(product.specs).filter(([k]) => !String(k).startsWith("_")).map(([, v]) => v).join(" ")
    : "";
  const sizesStr = Array.isArray(product.sizes) ? product.sizes.join(" ") : "";
  const variantsStr = Array.isArray(product.variants) ? product.variants.map((v) => v.label).join(" ") : "";
  const fields = [
    prepField(product.name, 4.2),
    prepField(product.brand, 3.2),
    prepField(`${cat ? cat.label : ""} ${product.category || ""}`, 2.6),
    prepField(`${variantsStr} ${sizesStr} ${product.type || ""} ${product.firmness || ""}`, 2.2),
    prepField(`${product.summary || ""} ${specVals} ${product.id || ""}`, 1.2)
  ];
  const fullCompact = fields[1].compact + fields[0].compact + fields[2].compact;
  const fullPhCompact = fields[1].phCompact + fields[0].phCompact + fields[2].phCompact;

  let total = 0;
  let matchedCount = 0;
  for (let t = 0; t < tokens.length; t++) {
    const tok = tokens[t];
    const tokPh = phoneticKey(tok);
    const aliases = getFuzzyAliases(tok, tokPh);
    let tokBest = 0;
    for (let f = 0; f < fields.length; f++) {
      let sc = scoreRawToken(tok, fields[f], tokPh);
      if (aliases && sc < 82) {
        for (let a = 0; a < aliases.length; a++) {
          const al = aliases[a];
          const asc = Math.round(scoreRawToken(al, fields[f], phoneticKey(al)) * 0.88);
          if (asc > sc) sc = asc;
        }
      }
      if (sc > 0) {
        const weighted = sc * fields[f].weight;
        if (weighted > tokBest) tokBest = weighted;
      }
    }
    if (tokBest === 0 && tok.length >= 4) {
      if (fullCompact.includes(tok)) tokBest = 175;
      else if (tokPh.length >= 4 && fullPhCompact.includes(tokPh)) tokBest = 150;
    }
    if (tokBest > 0) {
      matchedCount++;
      total += tokBest;
    }
  }

  const joined = tokens.join("");
  if (tokens.length >= 2 && joined.length >= 5) {
    const joinedPh = phoneticKey(joined);
    if (fullCompact.includes(joined)) {
      total += 260;
      matchedCount = Math.max(matchedCount, tokens.length);
    } else if (joinedPh.length >= 5 && fullPhCompact.includes(joinedPh)) {
      total += 210;
      matchedCount = Math.max(matchedCount, tokens.length);
    } else {
      const dName = damerauDist(joined, fields[0].compact, 2);
      const dBrand = damerauDist(joined, fields[1].compact, 2);
      if (dName <= 2) {
        total += 220 - dName * 35;
        matchedCount = Math.max(matchedCount, tokens.length);
      } else if (dBrand <= 2) {
        total += 190 - dBrand * 35;
        matchedCount = Math.max(matchedCount, tokens.length);
      }
    }
  }

  if (matchedCount === 0) return 0;
  const coverage = matchedCount / tokens.length;
  if (tokens.length === 2 && matchedCount < 2) {
    if (total < 240) return 0;
    total = Math.round(total * 0.42);
  } else if (tokens.length >= 3) {
    if (coverage < 0.5) return 0;
    total = Math.round(total * (0.45 + 0.55 * coverage));
  }

  if (matchedCount === tokens.length) total += 110;
  if (fields[0].norm.includes(qNorm)) total += 180;
  else if ((fields[1].norm + " " + fields[0].norm).includes(qNorm)) total += 110;
  return total;
}

const CATEGORY_KEYWORDS = [
  { id: "mattresses", words: ["mattress", "mattresses", "matress", "matres", "methai", "metha", "gadda"] },
  { id: "lockers-locks", words: ["locker", "lockers", "lock", "locks", "safe", "safes", "tijori", "vault", "lokar"] },
  { id: "travel", words: ["bag", "bags", "luggage", "luggages", "travel", "trolley", "suitcase", "suitcases", "backpack", "backpacks", "strolley"] },
  { id: "beds", words: ["bed", "beds", "cot", "cots", "kattil", "katil", "palang"] },
  { id: "storage", words: ["wardrobe", "wardrobes", "almirah", "almirahs", "almira", "almari", "almarah", "beero", "beeru", "biro", "buro", "bureau", "cupboard", "cupboards", "storage"] },
  { id: "sofas", words: ["sofa", "sofas", "recliner", "recliners", "couch", "seating", "settee"] },
  { id: "office", words: ["office", "furniture", "furnitures", "dining", "dinning", "desk", "study", "workstation"] },
  { id: "home-essentials", words: ["essentials", "essential", "decor", "decors", "pillow", "pillows", "bolster", "cushion", "cushions", "thalaianai", "takiya", "protector"] }
];

function matchSingleCategoryWord(tok) {
  if (!tok || tok.length < 3) return null;
  const tPh = phoneticKey(tok);
  for (let i = 0; i < CATEGORY_KEYWORDS.length; i++) {
    const entry = CATEGORY_KEYWORDS[i];
    for (let j = 0; j < entry.words.length; j++) {
      const w = entry.words[j];
      if (tok === w) return entry.id;
      if (tok.length >= 4 && tPh && phoneticKey(w) === tPh) return entry.id;
      if (tok.length >= 5 && Math.abs(tok.length - w.length) <= 1 && damerauDist(tok, w, 1) <= 1) return entry.id;
    }
  }
  return null;
}

function resolveCategorySearch(query) {
  const qNorm = normSearchText(query);
  if (!qNorm) return { cat: null, q: "" };
  const tokens = qNorm.split(" ").filter(Boolean);
  for (let i = 0; i < CATEGORIES.length; i++) {
    if (normSearchText(CATEGORIES[i].label) === qNorm) {
      return { cat: CATEGORIES[i].id, q: "" };
    }
  }
  const meaningful = tokens.filter((t) => !SEARCH_STOPWORDS.has(t));
  if (!meaningful.length) return { cat: null, q: String(query || "").trim() };
  let matchedCat = null;
  const leftover = [];
  for (let i = 0; i < meaningful.length; i++) {
    const cid = matchSingleCategoryWord(meaningful[i]);
    if (cid && (!matchedCat || matchedCat === cid)) matchedCat = cid;
    else leftover.push(meaningful[i]);
  }
  if (!matchedCat) return { cat: null, q: String(query || "").trim() };
  if (leftover.some((w) => matchSingleCategoryWord(w) && matchSingleCategoryWord(w) !== matchedCat)) {
    return { cat: null, q: String(query || "").trim() };
  }
  return { cat: matchedCat, q: leftover.join(" ") };
}

let fallbackProductsCache = null;
let productsCache = { items: null, expiresAt: 0 };
const templateCache = new Map();

function invalidateProductCache() {
  productsCache = { items: null, expiresAt: 0 };
}

function getFallbackProducts() {
  if (fallbackProductsCache) return fallbackProductsCache;
  try {
    const sandbox = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets", "js", "data.js"), "utf8"), sandbox);
    fallbackProductsCache = Array.isArray(sandbox.window.PRODUCTS) ? sandbox.window.PRODUCTS : [];
  } catch (_) {
    fallbackProductsCache = [];
  }
  return fallbackProductsCache;
}

async function getLiveProducts() {
  const now = Date.now();
  if (productsCache.items && now < productsCache.expiresAt) {
    return productsCache.items;
  }
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .gt("price", 0)
      .order("featured", { ascending: true, nullsFirst: false })
      .order("created_at", { ascending: false });
    if (!error && Array.isArray(data) && data.length) {
      const normalized = data
        .map((row) => {
          const specs = row.specs && typeof row.specs === "object" ? { ...row.specs } : {};
          const codEnabled = typeof row.cod_enabled === "boolean" ? row.cod_enabled : Boolean(specs.cod_enabled);
          const rawVars = Array.isArray(row.variants) ? row.variants : (Array.isArray(specs._variants) ? specs._variants : null);
          const pricedVars = rawVars ? rawVars.filter((v) => Number(v && v.price) > 0) : null;
          const variantLabel = row.variantLabel || specs._variantLabel;
          const singleDimension = typeof row.singleDimension === "boolean" ? row.singleDimension : (typeof specs._singleDimension === "boolean" ? specs._singleDimension : undefined);
          delete specs._variants;
          delete specs._variantLabel;
          delete specs._singleDimension;
          delete specs.cod_enabled;
          const out = { ...row, specs, cod_enabled: codEnabled };
          if (pricedVars && pricedVars.length > 1) {
            out.variants = pricedVars;
            out.price = Math.min(...pricedVars.map((v) => Number(v.price)));
            if (variantLabel) out.variantLabel = variantLabel;
          } else {
            delete out.variants;
            delete out.variantLabel;
            if (pricedVars && pricedVars.length === 1) out.price = Number(pricedVars[0].price);
          }
          if (typeof singleDimension === "boolean") out.singleDimension = singleDimension;
          return out;
        })
        .filter((p) => Number(p.price) > 0);
      productsCache = { items: normalized, expiresAt: now + CACHE_TTL_MS };
      return normalized;
    }
  } catch (_) {}
  return getFallbackProducts();
}

function readTemplate(fileName) {
  if (process.env.NODE_ENV === "production" && templateCache.has(fileName)) {
    return templateCache.get(fileName);
  }
  const fullPath = path.join(ROOT, fileName);
  const html = fs.readFileSync(fullPath, "utf8");
  if (process.env.NODE_ENV === "production") {
    templateCache.set(fileName, html);
  }
  return html;
}

function esc(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeJson(obj) {
  return JSON.stringify(obj)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function fmtPrice(n) {
  return Number(n) > 0 ? "\u20B9" + Number(n).toLocaleString("en-IN") : "Price on Request";
}

function renderProductCard(p, k) {
  const cat = CATEGORIES.find((c) => c.id === p.category) || {};
  const stock = typeof p.stock === "number" ? p.stock : 10;
  const oos = stock === 0;
  const variants = Array.isArray(p.variants) && p.variants.length > 1 ? p.variants : null;
  const priced = Number(p.price) > 0;
  const hasRange = Boolean(variants && new Set(variants.map((v) => Number(v.price) || 0).filter((n) => n > 0)).size > 1);
  const badgeLabel = oos ? "Out of Stock" : stock <= 3 ? `Only ${stock} Left` : p.badge;
  const variantWords = variants ? variants.map((v) => v.label.toLowerCase()).join(" ") : "";
  const searchAttr = `${(p.name || "").toLowerCase()} ${(p.brand || "").toLowerCase()} ${(cat.label || "").toLowerCase()} ${variantWords}`.trim();
  const waMsg = encodeURIComponent(`Hello P Chinnakannu Nadar Firm, could you please share the showroom price and availability for ${p.name} (${p.brand})?`);
  let actionsHtml;
  if (variants) {
    actionsHtml = `<button type="button" data-quickview="${esc(p.id)}"${oos ? " disabled" : ""}>${oos ? "Out of Stock" : "Add to Cart"}</button>
          <button type="button" class="buy-btn" data-quickview="${esc(p.id)}"${oos ? " disabled" : ""}>Buy Now</button>`;
  } else {
    actionsHtml = `<button type="button" data-add="${esc(p.id)}"${oos ? " disabled" : ""}>${oos ? "Out of Stock" : "Add to Cart"}</button>
          <button type="button" class="buy-btn" data-buy="${esc(p.id)}"${oos ? " disabled" : ""}>Buy Now</button>`;
  }
  const priceHtml = priced && hasRange ? `<small>From</small>${fmtPrice(p.price)}` : fmtPrice(p.price);

  return `<article class="product reveal is-in" data-delay="${(k % 3) + 1}" data-cat="${esc(p.category)}" data-brand="${esc(p.brand)}" data-name="${esc(searchAttr)}">
      <div class="product-media" data-quickview="${esc(p.id)}" data-cursor="view" role="button" tabindex="0" aria-label="View details for ${esc(p.name)}">
        ${badgeLabel ? `<span class="product-badge">${esc(badgeLabel)}</span>` : ""}
        <button class="wishlist-btn" type="button" data-wishlist="${esc(p.id)}" aria-label="Save ${esc(p.name)} to wishlist" aria-pressed="false">${HEART_SVG}</button>
        <img src="${esc(p.image)}" alt="${esc(p.name)} by ${esc(p.brand)}" width="800" height="1000" loading="${k < 3 ? "eager" : "lazy"}" decoding="async">
        <div class="product-actions">
          ${actionsHtml}
        </div>
      </div>
      <div class="product-info">
        <div>
          <h3 data-quickview="${esc(p.id)}">${esc(p.name)}</h3>
          <p>${esc(p.brand)} . ${esc(cat.label || "")}</p>
          ${variants ? `<span class="product-variants-hint">${variants.length} variations available</span>` : ""}
        </div>
        <span class="price${priced ? "" : " is-quote"}">${priceHtml}</span>
      </div>
    </article>`;
}

function buildItemListJsonLd(products, siteBase = "https://p-chinnakannu-nadar-firm-1947-thoot.vercel.app") {
  const base = String(siteBase || "https://p-chinnakannu-nadar-firm-1947-thoot.vercel.app").replace(/\/+$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    numberOfItems: products.length,
    itemListElement: products.slice(0, 70).map((p, idx) => {
      const img = p.image && /^https?:\/\//i.test(p.image) ? p.image : `${base}/${String(p.image || "").replace(/^\/+/, "")}`;
      return {
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Product",
          sku: String(p.id || idx + 1),
          name: `${p.brand} ${p.name}`,
          image: img,
          url: `${base}/collections.html?cat=${encodeURIComponent(p.category || "")}`,
          description: p.summary || p.name,
          brand: { "@type": "Brand", name: p.brand },
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: Number(p.price || 0),
            itemCondition: "https://schema.org/NewCondition",
            availability:
              typeof p.stock === "number" && p.stock <= 0
                ? "https://schema.org/OutOfStock"
                : "https://schema.org/InStock",
            seller: {
              "@type": "FurnitureStore",
              name: "P Chinnakannu Nadar Firm",
              url: `${base}/`
            },
            shippingDetails: {
              "@type": "OfferShippingDetails",
              shippingRate: { "@type": "MonetaryAmount", value: "0", currency: "INR" },
              shippingDestination: {
                "@type": "DefinedRegion",
                addressCountry: "IN",
                addressRegion: "TN"
              }
            }
          }
        }
      };
    })
  };
}

async function resolveSessionUser(req) {
  const token = req.cookies && req.cookies[COOKIE_NAME];
  const secret = process.env.JWT_SECRET;
  if (!token || !secret) return null;
  try {
    const decoded = jwt.verify(token, secret);
    const { data: user } = await supabase
      .from("users")
      .select("id, name, email, phone, address, city, pin, role, token_version, created_at")
      .eq("id", decoded.sub)
      .maybeSingle();
    if (!user) return null;
    if (typeof decoded.tv === "number" && Number(user.token_version || 0) !== decoded.tv) {
      return null;
    }
    const { token_version: _tv, ...safeUser } = user;
    return safeUser;
  } catch (_) {
    return null;
  }
}

async function fetchUserOrders(user) {
  if (!user) return [];
  try {
    const safeEmail = String(user.email || "").replace(/"/g, "");
    const { data } = await supabase
      .from("orders")
      .select("*")
      .or(`user_id.eq.${Number(user.id)},customer_email.eq."${safeEmail}"`)
      .order("created_at", { ascending: false })
      .limit(50);
    return (data || []).map((row) => {
      const total = Math.round((row.amount_paise || 0) / 100);
      return {
        id: row.id,
        orderId: row.order_ref || `PCN-${String(row.id).padStart(6, "0")}`,
        status: row.status || "Confirmed",
        paymentStatus: row.payment_status || "pending",
        items: Array.isArray(row.items) ? row.items : [],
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
        at: row.created_at
      };
    });
  } catch (_) {
    return [];
  }
}

async function fetchTrackedOrder(orderRef, user) {
  const ref = String(orderRef || "").trim().toUpperCase();
  if (!ref || !ref.startsWith("PCN-")) return null;
  try {
    const { data: row } = await supabase.from("orders").select("*").eq("order_ref", ref).maybeSingle();
    if (!row) return null;
    const total = Math.round((row.amount_paise || 0) / 100);
    const isOwnerOrAdmin =
      user &&
      (user.role === "admin" ||
        user.id === row.user_id ||
        (row.customer_email && user.email === row.customer_email.toLowerCase()));
    const rawPhone = row.customer_phone || "";
    const rawName = (row.customer_name || "").trim();
    return {
      id: row.id,
      orderId: row.order_ref || ref,
      status: row.status || "Confirmed",
      items: Array.isArray(row.items) ? row.items : [],
      subtotal: Number(row.subtotal || total),
      discount: Number(row.discount || 0),
      coupon: row.coupon_code || "",
      gst: Number(row.gst_amount || Math.round(total - total / 1.18)),
      total,
      customer: {
        name: isOwnerOrAdmin ? rawName : (rawName ? `${rawName.charAt(0)}***` : "Customer"),
        phone: isOwnerOrAdmin ? rawPhone : rawPhone.replace(/\d(?=\d{4})/g, "*"),
        email: isOwnerOrAdmin ? row.customer_email || "" : "",
        address: isOwnerOrAdmin ? row.shipping_address || "" : `${row.city || "Thoothukudi"}, ${row.pin || "628002"}`,
        city: row.city || "Thoothukudi",
        pin: row.pin || "628002",
        notes: isOwnerOrAdmin ? row.notes || "" : "",
        payment: row.payment_method || "Showroom Order"
      },
      at: row.created_at
    };
  } catch (_) {
    return null;
  }
}

const SSR_PAGES = new Set([
  "index.html",
  "collections.html",
  "about.html",
  "sleep-finder.html",
  "contact.html",
  "checkout.html",
  "profile.html",
  "privacy.html",
  "terms.html"
]);

const PAGE_CRUMBS = {
  "collections.html": [{ name: "Collections", path: "/collections.html" }],
  "about.html": [{ name: "Heritage", path: "/about.html" }],
  "sleep-finder.html": [{ name: "Sleep Finder", path: "/sleep-finder.html" }],
  "contact.html": [{ name: "Contact", path: "/contact.html" }],
  "checkout.html": [
    { name: "Collections", path: "/collections.html" },
    { name: "Checkout", path: "/checkout.html" }
  ],
  "profile.html": [{ name: "Profile", path: "/profile.html" }],
  "privacy.html": [{ name: "Privacy Policy", path: "/privacy.html" }],
  "terms.html": [{ name: "Terms of Use", path: "/terms.html" }]
};

function resolveSiteBase(req) {
  const configured = (process.env.SITE_URL || "").replace(/\/+$/, "");
  const rawHost = String(req.get("x-forwarded-host") || req.get("host") || "").split(",")[0].trim();
  const host = /^[a-z0-9.-]+(?::\d+)?$/i.test(rawHost) ? rawHost : "";
  const isLocal = !host || /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(host);
  const rawProto = String(req.get("x-forwarded-proto") || req.protocol || "https").split(",")[0].trim().toLowerCase();
  const proto = rawProto === "http" ? "http" : "https";
  return configured || (isLocal ? "https://p-chinnakannu-nadar-firm-1947-thoot.vercel.app" : `${proto}://${host}`);
}

function buildCanonicalUrl(req, fileName, products = []) {
  const base = resolveSiteBase(req);
  const pathPart = fileName === "index.html" ? "/" : `/${fileName}`;
  if (fileName === "collections.html") {
    const cat = String(req.query.cat || "").trim();
    const brand = String(req.query.brand || "").trim();
    if (cat && CATEGORIES.some((c) => c.id === cat)) {
      return `${base}/collections.html?cat=${encodeURIComponent(cat)}`;
    }
    if (brand && brand.toLowerCase() !== "all") {
      const matched = products.find((p) => p.brand && p.brand.toLowerCase() === brand.toLowerCase());
      if (matched) {
        return `${base}/collections.html?brand=${encodeURIComponent(matched.brand)}`;
      }
    }
  }
  return `${base}${pathPart}`;
}

function buildBreadcrumbJsonLd(base, fileName, extraCrumb = null) {
  const trail = PAGE_CRUMBS[fileName];
  if (!trail) return null;
  const items = [{ name: "Home", item: `${base}/` }];
  trail.forEach((step) => items.push({ name: step.name, item: `${base}${step.path}` }));
  if (extraCrumb) items.push({ name: extraCrumb.name, item: extraCrumb.item });
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: entry.name,
      item: entry.item
    }))
  };
}

const NAV_ITEMS = [
  { href: "index.html", label: "Home" },
  { href: "collections.html", label: "Collections" },
  { href: "about.html", label: "Heritage" },
  { href: "sleep-finder.html", label: "Sleep Finder" },
  { href: "contact.html", label: "Contact" }
];

function renderSsrHeader(fileName, isLight) {
  const links = NAV_ITEMS.map(
    (n) => `<li><a href="${n.href}"${n.href === fileName ? ' aria-current="page"' : ""}>${n.label}</a></li>`
  ).join("");
  return `<header class="site-header${isLight ? " is-light" : ""}" data-ssr-chrome="1"><div class="container wide header-inner"><a class="brand" href="index.html" aria-label="P Chinnakannu Nadar Firm home"><span class="brand-text"><span class="brand-name">P Chinnakannu Nadar</span><span class="brand-sub">Firm . Since 1947</span></span></a><nav class="main-nav" aria-label="Primary"><ul>${links}</ul></nav><div class="header-actions"><a class="icon-btn" href="collections.html" aria-label="Collections"></a><a class="icon-btn" href="checkout.html" aria-label="Checkout"></a><a class="icon-btn profile-btn" href="profile.html" aria-label="My Account"></a></div></div></header>`;
}

function renderSsrFooter(year) {
  const exploreLinks =
    NAV_ITEMS.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join("") +
    '<li><a href="profile.html">My Account</a></li><li><a href="checkout.html">Checkout</a></li>';
  const catLinks = CATEGORIES.map((c) => `<li><a href="collections.html?cat=${esc(c.id)}">${esc(c.label)}</a></li>`).join("");
  return `<footer class="site-footer on-dark" data-ssr-chrome="1"><div class="container wide"><div class="footer-top"><div class="footer-brand"><a class="brand" href="index.html"><span class="brand-text"><span class="brand-name">P Chinnakannu Nadar</span><span class="brand-sub">Firm . Since 1947</span></span></a><p>A Thoothukudi institution since 1947. Home of the Sleepwell Gallery and Godrej Interio, furnishing homes with quiet confidence for over seven decades.</p></div><div class="footer-col"><h4>Explore</h4><ul>${exploreLinks}</ul></div><div class="footer-col"><h4>Collections</h4><ul>${catLinks}</ul></div><div class="footer-col"><h4>Visit the Showroom</h4><address>274, WGC Road, Shanmugapuram<br>Thoothukudi 628002<br>Tamil Nadu, India</address><ul class="mt-1"><li><a href="tel:+918248893174">+91 82488 93174</a></li><li><a href="tel:+918220445548">+91 82204 45548</a></li></ul></div></div></div><div class="footer-word" aria-hidden="true">Since 1947</div><div class="container wide"><div class="footer-bottom"><span>&copy; ${year} P Chinnakannu Nadar Firm. All rights reserved.</span><nav aria-label="Legal"><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms of Use</a><a href="index.html#faq">FAQ</a></nav></div></div></footer>`;
}

async function renderPage(req, res, fileName) {
  try {
    let html = readTemplate(fileName);
    const years = Math.max(79, new Date().getFullYear() - 1947);
    const [products, sessionUser] = await Promise.all([
      getLiveProducts(),
      resolveSessionUser(req)
    ]);
    const siteBase = resolveSiteBase(req);
    const canonicalUrl = buildCanonicalUrl(req, fileName, products);
    const ogImageUrl = `${siteBase}/assets/img/og-share.jpg?v=2`;
    let extraCrumb = null;
    if (/<link rel="canonical" href="[^"]*">/.test(html)) {
      html = html.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${esc(canonicalUrl)}">`);
    } else {
      html = html.replace("</head>", `  <link rel="canonical" href="${esc(canonicalUrl)}">\n</head>`);
    }
    html = html.replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${esc(canonicalUrl)}">`);
    html = html.replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${esc(ogImageUrl)}">`);
    html = html.replace(/<meta property="og:image:secure_url" content="[^"]*">/, `<meta property="og:image:secure_url" content="${esc(ogImageUrl)}">`);
    html = html.replace(/<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${esc(ogImageUrl)}">`);
    html = html.replace(/<meta itemprop="image" content="[^"]*">/, `<meta itemprop="image" content="${esc(ogImageUrl)}">`);
    res.set("Link", `<${canonicalUrl}>; rel="canonical"`);

    const ssrState = {
      ssr: true,
      renderedAt: new Date().toISOString(),
      products,
      user: sessionUser,
      orders: null,
      trackedOrder: null
    };

    let extraHead = "";

    // Replace dynamic years count server-side
    html = html.replace(/<span data-years>\d+<\/span>/g, `<span data-years>${years}</span>`);

    if (fileName === "index.html") {
      const featured = products
        .filter((p) => p.featured)
        .sort((a, b) => Number(a.featured) - Number(b.featured))
        .slice(0, 6);
      const renderedCards = (featured.length ? featured : products.slice(0, 6))
        .map((p, k) => renderProductCard(p, k))
        .join("");
      html = html.replace(
        '<div class="products" data-featured="6"></div>',
        `<div class="products" data-featured="6" data-ssr="1">${renderedCards}</div>`
      );
      extraHead += `\n  <script type="application/ld+json">${safeJson(buildItemListJsonLd(featured.length ? featured : products, siteBase))}</script>`;
    }

    if (fileName === "collections.html") {
      let cat = String(req.query.cat || "all").trim();
      const brand = String(req.query.brand || "all").trim();
      let q = String(req.query.q || "").trim();
      if (cat === "all" && q) {
        const resolved = resolveCategorySearch(q);
        if (resolved.cat) {
          cat = resolved.cat;
          q = resolved.q;
        }
      }

      let filtered = products.slice();
      if (cat && cat !== "all") filtered = filtered.filter((p) => p.category === cat);
      if (brand && brand !== "all") filtered = filtered.filter((p) => p.brand === brand);
      if (q) {
        filtered = filtered
          .map((p) => ({ p, score: fuzzyScoreProduct(p, q) }))
          .filter((x) => x.score > 0)
          .sort((a, b) => b.score - a.score || (a.p.featured || 99) - (b.p.featured || 99))
          .map((x) => x.p);
      }

      const chipsHtml = [
        `<button class="chip${cat === "all" ? " is-active" : ""}" type="button" data-cat="all">All</button>`
      ]
        .concat(
          CATEGORIES.map(
            (c) => `<button class="chip${cat === c.id ? " is-active" : ""}" type="button" data-cat="${esc(c.id)}">${esc(c.label)}</button>`
          )
        )
        .join("");

      html = html.replace(
        '<div class="filter-bar" data-cat-chips role="tablist" aria-label="Filter by category"></div>',
        `<div class="filter-bar" data-cat-chips role="tablist" aria-label="Filter by category">${chipsHtml}</div>`
      );

      // Render category-filtered brand options server-side
      const catPool = cat && cat !== "all" ? products.filter((p) => p.category === cat) : products;
      const catBrands = [];
      catPool.forEach((p) => {
        const b = String(p.brand || "").trim();
        if (b && !catBrands.includes(b)) catBrands.push(b);
      });
      const brandOptsHtml =
        `<option value="all">All brands</option>` +
        catBrands.map((b) => `<option value="${esc(b)}"${brand === b ? " selected" : ""}>${esc(b)}</option>`).join("");
      html = html.replace(
        /<select id="brand" data-brand-select>[\s\S]*?<\/select>/,
        `<select id="brand" data-brand-select>${brandOptsHtml}</select>`
      );

      const gridHtml = filtered.length
        ? filtered.slice(0, 36).map((p, k) => renderProductCard(p, k)).join("")
        : '<div class="center" style="grid-column:1/-1;padding:64px 0"><p class="h3">No pieces match that filter.</p><p class="muted mt-2">Try clearing your search or choosing another category.</p></div>';

      html = html.replace(
        '<div class="products" data-products></div>',
        `<div class="products" data-products data-ssr="1">${gridHtml}</div>`
      );

      // Dynamic SEO title, meta description & H1 for filtered category/brand URLs
      const catObj = CATEGORIES.find((c) => c.id === cat);
      const matchedBrand =
        brand && brand.toLowerCase() !== "all"
          ? (products.find((p) => p.brand && p.brand.toLowerCase() === brand.toLowerCase()) || {}).brand || ""
          : "";
      let dynamicTitle = "";
      let dynamicDesc = "";
      if (catObj) {
        dynamicTitle = `${catObj.label} | P Chinnakannu Nadar Firm, Thoothukudi`;
        dynamicDesc = catObj.desc;
        extraCrumb = { name: catObj.label, item: canonicalUrl };
        html = html.replace(
          '<span data-cat-title>The full <em>collection</em></span>',
          `<span data-cat-title>${esc(catObj.label)} <em>collection</em></span>`
        );
      } else if (matchedBrand) {
        dynamicTitle = `${matchedBrand} Collection | P Chinnakannu Nadar Firm, Thoothukudi`;
        dynamicDesc = `Explore genuine ${matchedBrand} products at P Chinnakannu Nadar Firm on WGC Road, Thoothukudi, with authorized warranty and local delivery.`;
        extraCrumb = { name: matchedBrand, item: canonicalUrl };
        html = html.replace(
          '<span data-cat-title>The full <em>collection</em></span>',
          `<span data-cat-title>${esc(matchedBrand)} <em>collection</em></span>`
        );
      }
      if (extraCrumb) {
        html = html.replace(
          /<nav class="breadcrumb reveal" data-hero-reveal data-collections-crumb aria-label="Breadcrumb">[\s\S]*?<\/nav>/,
          `<nav class="breadcrumb reveal" data-hero-reveal data-collections-crumb aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><a href="collections.html">Collections</a><span aria-hidden="true">/</span><span aria-current="page">${esc(extraCrumb.name)}</span></nav>`
        );
      }
      if (dynamicTitle) {
        html = html.replace(/<title>.*?<\/title>/, `<title>${esc(dynamicTitle)}</title>`);
        html = html.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(dynamicTitle)}">`);
        html = html.replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${esc(dynamicTitle)}">`);
      }
      if (dynamicDesc) {
        html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(dynamicDesc)}">`);
        html = html.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(dynamicDesc)}">`);
        html = html.replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${esc(dynamicDesc)}">`);
      }

      extraHead += `\n  <script type="application/ld+json">${safeJson(buildItemListJsonLd(filtered, siteBase))}</script>`;
    }

    const breadcrumbLd = buildBreadcrumbJsonLd(siteBase, fileName, extraCrumb);
    if (breadcrumbLd) {
      const ldTag = `<script type="application/ld+json" data-breadcrumb-schema>${safeJson(breadcrumbLd)}</script>`;
      if (/<script type="application\/ld\+json" data-breadcrumb-schema>[\s\S]*?<\/script>/.test(html)) {
        html = html.replace(/<script type="application\/ld\+json" data-breadcrumb-schema>[\s\S]*?<\/script>/, ldTag);
      } else {
        extraHead += `\n  ${ldTag}`;
      }
    }

    if (fileName === "profile.html" && sessionUser) {
      ssrState.orders = await fetchUserOrders(sessionUser);
    }

    if (fileName === "checkout.html" && req.query.order) {
      ssrState.trackedOrder = await fetchTrackedOrder(req.query.order, sessionUser);
    }

    // Inject SSR header and footer navigation for immediate crawlability and zero orphan pages
    const isLightHeader = /<body[^>]*data-header="light"/i.test(html);
    html = html.replace(/(<body[^>]*>)/i, `$1\n${renderSsrHeader(fileName, isLightHeader)}`);
    html = html.replace(/<\/main>/i, `</main>\n${renderSsrFooter(new Date().getFullYear())}`);

    // Inject XSS-safe SSR hydration payload right before </head>
    const stateScript = `\n  <script>window.__SSR_STATE__=${safeJson(ssrState)};</script>`;
    html = html.replace("</head>", `${extraHead}${stateScript}\n</head>`);

    const isPrivate = fileName === "profile.html" || fileName === "checkout.html" || Boolean(sessionUser);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("X-Rendered-By", "PCNF-SSR");
    res.setHeader(
      "Cache-Control",
      isPrivate ? "private, no-store" : "public, max-age=0, s-maxage=30, stale-while-revalidate=300"
    );
    return res.status(200).send(html);
  } catch (err) {
    console.error(`SSR error (${fileName}):`, err.message);
    return res.sendFile(path.join(ROOT, fileName));
  }
}

const LEGACY_REDIRECTS = {
  "/home": "/",
  "/shop": "/collections.html",
  "/products": "/collections.html",
  "/heritage": "/about.html",
  "/gallery": "/about.html#gallery",
  "/gallery.html": "/about.html#gallery",
  "/account": "/profile.html",
  "/cart": "/checkout.html",
  "/wishlist": "/profile.html#wishlist",
  "/faq": "/index.html#faq",
  "/admin": "/admin.html"
};

function renderDynamicSitemap(req, res) {
  const base = resolveSiteBase(req);
  const today = new Date().toISOString().slice(0, 10);
  const brands = ["Sleepwell", "Peps", "Cirrus", "Kurlon", "Godrej Interio", "Godrej", "American Tourister"];
  const entries = [
    { loc: `${base}/`, freq: "weekly", prio: "1.0" },
    { loc: `${base}/collections.html`, freq: "weekly", prio: "0.95" },
    ...CATEGORIES.map((c) => ({ loc: `${base}/collections.html?cat=${encodeURIComponent(c.id)}`, freq: "weekly", prio: "0.9" })),
    ...brands.map((b) => ({ loc: `${base}/collections.html?brand=${encodeURIComponent(b)}`, freq: "weekly", prio: "0.85" })),
    { loc: `${base}/sleep-finder.html`, freq: "monthly", prio: "0.85" },
    { loc: `${base}/about.html`, freq: "monthly", prio: "0.85" },
    { loc: `${base}/contact.html`, freq: "monthly", prio: "0.85" },
    { loc: `${base}/checkout.html`, freq: "monthly", prio: "0.5" },
    { loc: `${base}/profile.html`, freq: "monthly", prio: "0.4" },
    { loc: `${base}/privacy.html`, freq: "yearly", prio: "0.3" },
    { loc: `${base}/terms.html`, freq: "yearly", prio: "0.3" },
    { loc: `${base}/llms.txt`, freq: "weekly", prio: "0.75" },
    { loc: `${base}/llms-full.txt`, freq: "weekly", prio: "0.75" }
  ];
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries
      .map((e) => `  <url><loc>${esc(e.loc)}</loc><lastmod>${today}</lastmod><changefreq>${e.freq}</changefreq><priority>${e.prio}</priority></url>`)
      .join("\n") +
    "\n</urlset>\n";
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=3600, stale-while-revalidate=86400");
  return res.status(200).send(xml);
}

function ssrMiddleware(req, res, next) {
  if (req.method !== "GET") return next();
  const cleanPath = req.path.replace(/\/+$/, "") || "/";
  if (cleanPath === "/sitemap.xml") {
    return renderDynamicSitemap(req, res);
  }
  if (LEGACY_REDIRECTS[cleanPath.toLowerCase()]) {
    return res.redirect(301, LEGACY_REDIRECTS[cleanPath.toLowerCase()]);
  }
  if (cleanPath === "/" || cleanPath === "/index.html") {
    return renderPage(req, res, "index.html");
  }
  const fileName = cleanPath.replace(/^\/+/, "");
  if (SSR_PAGES.has(fileName)) {
    return renderPage(req, res, fileName);
  }
  if (!fileName.includes(".") && SSR_PAGES.has(`${fileName}.html`)) {
    return renderPage(req, res, `${fileName}.html`);
  }
  return next();
}

function warmCache() {
  getLiveProducts().catch(() => {});
}

module.exports = { ssrMiddleware, invalidateProductCache, warmCache };
