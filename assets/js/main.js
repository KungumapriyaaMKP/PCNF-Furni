/* ==========================================================================
   P Chinnakannu Nadar Firm . Interactions
   ========================================================================== */
(function () {
  "use strict";

  const SITE = window.SITE;
  const SSR = window.__SSR_STATE__ || null;
  const keepPricedProducts = list => (Array.isArray(list) ? list : [])
    .map(p => {
      if (!p) return null;
      if (Array.isArray(p.variants) && p.variants.length) {
        const pv = p.variants.filter(v => Number(v && v.price) > 0);
        if (pv.length > 1) return { ...p, variants: pv, price: Math.min(...pv.map(v => Number(v.price))) };
        if (pv.length === 1) {
          const next = { ...p, price: Number(pv[0].price) };
          delete next.variants;
          delete next.variantLabel;
          return next;
        }
      }
      return p;
    })
    .filter(p => p && Number(p.price) > 0);

  const PRODUCTS = keepPricedProducts(window.PRODUCTS || []);
  if (SSR && Array.isArray(SSR.products) && SSR.products.length) {
    PRODUCTS.splice(0, PRODUCTS.length, ...keepPricedProducts(SSR.products));
  } else {
    try {
      const ver = window.CATALOG_VERSION || "2026-pdf-v1";
      const savedVer = localStorage.getItem("pcn-catalog-version");
      if (savedVer !== ver) {
        localStorage.removeItem("pcn-admin-products");
        localStorage.setItem("pcn-catalog-version", ver);
      } else {
        const adminSaved = JSON.parse(localStorage.getItem("pcn-admin-products") || "null");
        if (Array.isArray(adminSaved) && adminSaved.length) {
          const catFix = { dining: "office", "sleep-essentials": "home-essentials" };
          PRODUCTS.splice(0, PRODUCTS.length, ...keepPricedProducts(adminSaved.map(p => (catFix[p.category] ? { ...p, category: catFix[p.category] } : p))));
        }
      }
    } catch (_) {}
  }
  const CATEGORIES = window.CATEGORIES || [];
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const body = document.body;
  const page = body.dataset.page || "";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
  const yearsSince = new Date().getFullYear() - SITE.founded;

  /* ------------------------------------------------------------------
     Icons
     ------------------------------------------------------------------ */
  const ICON = {
    arrow: '<svg class="arrow" viewBox="0 0 22 10" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M0 5h21M17 1l4 4-4 4"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" width="18" height="18" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.4-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
    map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
    up: '<svg viewBox="0 0 14 18" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M7 18V1M1 7l6-6 6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" aria-hidden="true"><path d="M12 20.5s-7.5-4.7-9.3-9A5.4 5.4 0 0 1 12 6a5.4 5.4 0 0 1 9.3 5.5c-1.8 4.3-9.3 9-9.3 9z"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" aria-hidden="true"><circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5c1.3-4 4.1-6 7.5-6s6.2 2 7.5 6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 3l18 18M10.6 10.6a3 3 0 0 0 4.2 4.2M9.9 5.2A10.6 10.6 0 0 1 12 5c6.2 0 10 7 10 7a18 18 0 0 1-3.4 4.4M6.6 6.6A18.2 18.2 0 0 0 2 12s3.8 7 10 7a10.4 10.4 0 0 0 4.1-.8"/></svg>'
  };
  window.ICON = ICON;
  const fmtPrice = n => "\u20B9" + Number(n || 0).toLocaleString("en-IN");
  const getVariants = p => (p && Array.isArray(p.variants) && p.variants.length > 1 ? p.variants : null);
  const findVariantForSize = (p, size) => {
    const vars = getVariants(p);
    if (!vars || !size) return null;
    const clean = String(size).trim();
    return vars.find(v => v.label === clean || clean.startsWith(v.label + " - ")) || null;
  };
  const getUnitPrice = (p, size) => {
    if (!p) return 0;
    const v = findVariantForSize(p, size);
    if (v) return Number(v.price) || 0;
    return Number(p.price) || 0;
  };
  const getItemImage = (p) => (p && p.image) || "";
  const hasPrice = (p, size) => Boolean(p && getUnitPrice(p, size) > 0);
  const hasPriceRange = p => {
    const vars = getVariants(p);
    if (!vars) return false;
    return new Set(vars.map(v => Number(v.price) || 0).filter(n => n > 0)).size > 1;
  };
  const getDefaultCartSize = p => {
    if (!p) return "Standard";
    const vars = getVariants(p);
    if (vars) {
      const defVar = vars.find(v => Number(v.price) > 0 && Number(v.price) === Number(p.price)) || vars.find(v => Number(v.price) > 0) || vars[0];
      if (p.singleDimension) return defVar.label;
      const sz = (Array.isArray(p.sizes) && p.sizes[0]) || "Standard";
      return `${defVar.label} - ${sz}`;
    }
    return (Array.isArray(p.sizes) && p.sizes[0]) || "Standard";
  };
  const fmtProductPrice = n => (Number(n) > 0 ? fmtPrice(n) : "Price on Request");
  const enquirePriceLink = (p, variantLabel) => waLink(`Hello ${SITE.name}, could you please share the showroom price and availability for ${p.name}${variantLabel ? ` (${variantLabel})` : ""} (${p.brand})?`);
  const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ------------------------------------------------------------------
     Fuzzy search & relevance ranking (phonetic + typo + Indian synonyms)
     ------------------------------------------------------------------ */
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
    s = s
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
    return s;
  }

  function bigramSet(s) {
    const out = new Set();
    if (!s || s.length < 2) return out;
    for (let i = 0; i < s.length - 1; i++) out.add(s.slice(i, i + 2));
    return out;
  }

  function bigramDice(a, b) {
    if (!a || !b || a.length < 2 || b.length < 2) return 0;
    const sa = bigramSet(a);
    const sb = bigramSet(b);
    let hit = 0;
    sa.forEach(g => { if (sb.has(g)) hit++; });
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
        else if (hi > lastIdx + 1) gaps += (hi - lastIdx - 1);
        lastIdx = hi;
        ni++;
      }
    }
    if (ni !== needle.length) return 0;
    const span = lastIdx - firstIdx + 1;
    const density = needle.length / span;
    if (density < 0.48 || gaps > needle.length + 2) return 0;
    const startBonus = firstIdx === 0 ? 12 : 0;
    return Math.round(42 + density * 24 + startBonus);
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

  const SYNONYM_ENTRIES = Object.keys(SEARCH_SYNONYMS).map(k => ({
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
    const words = field.words;
    const phWords = field.phWords;
    const compact = field.compact;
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

    if (token.length >= 3 && compact.includes(token)) {
      best = Math.max(best, 78);
    }
    if (tPh.length >= 3 && field.phCompact.includes(tPh)) {
      best = Math.max(best, 74);
    }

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

  function scoreTokenInField(token, field, tokPh) {
    let best = scoreRawToken(token, field, tokPh);
    if (best < 82) {
      const aliases = getFuzzyAliases(token, tokPh);
      if (aliases) {
        for (let i = 0; i < aliases.length; i++) {
          const a = aliases[i];
          const sc = Math.round(scoreRawToken(a, field, phoneticKey(a)) * 0.88);
          if (sc > best) best = sc;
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

  const SEARCH_INDEX_CACHE = new WeakMap();
  function getProductSearchFields(product) {
    const cached = SEARCH_INDEX_CACHE.get(product);
    if (cached && cached.name === product.name && cached.brand === product.brand && cached.category === product.category) {
      return cached.fields;
    }
    const cat = CATEGORIES.find(c => c.id === product.category);
    const specVals = product.specs && typeof product.specs === "object"
      ? Object.entries(product.specs).filter(([k]) => !String(k).startsWith("_")).map(([, v]) => v).join(" ")
      : "";
    const sizesStr = Array.isArray(product.sizes) ? product.sizes.join(" ") : "";
    const variantsStr = Array.isArray(product.variants) ? product.variants.map(v => v.label).join(" ") : "";
    const fields = [
      prepField(product.name, 4.2),
      prepField(product.brand, 3.2),
      prepField(`${cat ? cat.label : ""} ${product.category || ""}`, 2.6),
      prepField(`${variantsStr} ${sizesStr} ${product.type || ""} ${product.firmness || ""}`, 2.2),
      prepField(`${product.summary || ""} ${specVals} ${product.id || ""}`, 1.2)
    ];
    SEARCH_INDEX_CACHE.set(product, { name: product.name, brand: product.brand, category: product.category, fields });
    return fields;
  }

  function fuzzyScoreProduct(product, query) {
    const qNorm = normSearchText(query);
    if (!qNorm) return 1;
    const rawTokens = qNorm.split(" ").filter(Boolean);
    if (!rawTokens.length) return 1;
    const meaningful = rawTokens.filter(t => !SEARCH_STOPWORDS.has(t));
    const tokens = meaningful.length ? meaningful : rawTokens;

    const fields = getProductSearchFields(product);
    const fullCompact = fields[1].compact + fields[0].compact + fields[2].compact;
    const fullPhCompact = fields[1].phCompact + fields[0].phCompact + fields[2].phCompact;

    let total = 0;
    let matchedCount = 0;
    for (let t = 0; t < tokens.length; t++) {
      const tok = tokens[t];
      const tokPh = phoneticKey(tok);
      let tokBest = 0;
      for (let f = 0; f < fields.length; f++) {
        const sc = scoreTokenInField(tok, fields[f], tokPh);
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

    // Compound word check (e.g. "sleep well" -> "sleepwell", "kurl on" -> "kurlon", "sofa bed" -> "sofabed")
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

    // Require strong coverage for multi-word queries while still tolerating 1 unmatched extra word
    const coverage = matchedCount / tokens.length;
    if (tokens.length === 2 && matchedCount < 2) {
      // Allow single-token match only if it's a very strong name/brand hit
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
    // Exact full category label match (e.g. "Bags and Luggage", "Lockers & Locks", "Cot / Beds")
    for (let i = 0; i < CATEGORIES.length; i++) {
      if (normSearchText(CATEGORIES[i].label) === qNorm) {
        return { cat: CATEGORIES[i].id, q: "" };
      }
    }
    const meaningful = tokens.filter(t => !SEARCH_STOPWORDS.has(t));
    if (!meaningful.length) return { cat: null, q: query.trim() };

    let matchedCat = null;
    const leftover = [];
    for (let i = 0; i < meaningful.length; i++) {
      const cid = matchSingleCategoryWord(meaningful[i]);
      if (cid && (!matchedCat || matchedCat === cid)) {
        matchedCat = cid;
      } else {
        leftover.push(meaningful[i]);
      }
    }
    if (!matchedCat) return { cat: null, q: query.trim() };
    // Avoid hijacking compound names like "sofa cum bed" or "mattress protector" when leftover is another category
    if (leftover.some(w => matchSingleCategoryWord(w) && matchSingleCategoryWord(w) !== matchedCat)) {
      return { cat: null, q: query.trim() };
    }
    return { cat: matchedCat, q: leftover.join(" ") };
  }

  function buildSearchUrl(query) {
    const q = String(query || "").trim();
    if (!q) return "collections.html";
    const resolved = resolveCategorySearch(q);
    if (resolved.cat) {
      const sp = new URLSearchParams();
      sp.set("cat", resolved.cat);
      if (resolved.q) sp.set("q", resolved.q);
      return `collections.html?${sp.toString()}`;
    }
    return `collections.html?q=${encodeURIComponent(q)}`;
  }

  const NAV = [
    { href: "index.html", label: "Home", id: "home" },
    { href: "collections.html", label: "Collections", id: "collections" },
    { href: "about.html", label: "Heritage", id: "about" },
    { href: "sleep-finder.html", label: "Sleep Finder", id: "finder" },
    { href: "contact.html", label: "Contact", id: "contact" }
  ];

  const addressText = `${SITE.address.line1}, ${SITE.address.city}, ${SITE.address.state} ${SITE.address.pin}`;
  const waLink = (text) => `https://wa.me/${SITE.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;
  window.waLink = waLink;

  /* ------------------------------------------------------------------
     Layout injection (header, menu, footer, drawers, utilities)
     ------------------------------------------------------------------ */
  function renderLayout() {
    const navLinks = NAV.map(n => `<li><a href="${n.href}"${n.id === page ? ' aria-current="page"' : ""}>${n.label}</a></li>`).join("");

    const header = `
      <a class="skip-link" href="#main">Skip to content</a>
      <header class="site-header${body.dataset.header === "light" ? " is-light" : ""}" id="siteHeader">
        <div class="container wide header-inner">
          <a class="brand" href="index.html" aria-label="${SITE.name} home">
            
            <span class="brand-text">
              <span class="brand-name">P Chinnakannu Nadar</span>
              <span class="brand-sub">Firm . Since ${SITE.founded}</span>
            </span>
          </a>
          <nav class="main-nav" aria-label="Primary"><ul>${navLinks}</ul></nav>
          <div class="header-actions">
            <button class="icon-btn" type="button" data-open-search aria-label="Search collections" aria-expanded="false" aria-controls="navSearch">
              ${ICON.search}
            </button>
            <button class="icon-btn" type="button" data-open-wishlist aria-label="Open wishlist">
              ${ICON.heart}<span class="badge" data-wishlist-count>0</span>
            </button>
            <button class="icon-btn" type="button" data-open-cart aria-label="Open cart">
              ${ICON.bag}<span class="badge" data-cart-count>0</span>
            </button>
            <button class="icon-btn profile-btn" type="button" data-open-profile aria-label="Account and profile">
              ${ICON.user}<span class="profile-dot" aria-hidden="true"></span>
            </button>
            <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="menuPanel"><span></span><span></span></button>
          </div>
        </div>
      </header>
      <div class="nav-search-sheet" id="navSearch" aria-hidden="true">
        <div class="nav-search-backdrop" data-close-search></div>
        <div class="nav-search-inner">
          <div class="container wide">
            <form class="nav-search-form" data-home-search role="search" autocomplete="off">
              <div class="hero-search-bar">
                ${ICON.search}
                <label class="sr-only" for="navSearchInput">Search lockers, bags, mattresses, cots, sofas</label>
                <input id="navSearchInput" type="search" name="q" placeholder="Search mattresses, sofas, cots..." data-home-search-input>
                <button class="hs-clear" type="button" data-home-search-clear aria-label="Clear search" hidden>&times;</button>
                <button class="hs-submit" type="submit">Search</button>
                <button class="nav-search-close" type="button" data-close-search aria-label="Close search">${ICON.close}</button>
              </div>
              <div class="hs-panel" data-home-search-panel hidden></div>
            </form>
          </div>
        </div>
      </div>
      <div class="menu-panel" id="menuPanel" aria-hidden="true">
        <nav aria-label="Mobile"><ol>${NAV.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join("")}</ol></nav>
        <div class="menu-quick-actions">
          <button type="button" class="menu-pill" data-menu-open-wishlist>${ICON.heart}<span>Wishlist</span></button>
          <button type="button" class="menu-pill" data-menu-open-profile>${ICON.user}<span>Profile</span></button>
          <a class="menu-pill" href="${waLink("Hello, I would like to enquire about your collections.")}" target="_blank" rel="noopener">${ICON.whatsapp}<span>WhatsApp</span></a>
        </div>
        <div class="menu-panel-foot">
          <div><strong>Visit</strong>${addressText}</div>
          <div><strong>Call</strong><a href="tel:${SITE.phoneLinks[0]}">${SITE.phones[0]}</a><br><a href="tel:${SITE.phoneLinks[1]}">${SITE.phones[1]}</a></div>
          <div><strong>Follow</strong><a href="${SITE.instagram}" target="_blank" rel="noopener">${SITE.instagramHandle}</a></div>
        </div>
      </div>`;

    const footer = `
      <footer class="site-footer on-dark">
        <div class="container wide">
          <div class="footer-top">
            <div class="footer-brand">
              <a class="brand" href="index.html">
                
                <span class="brand-text"><span class="brand-name">P Chinnakannu Nadar</span><span class="brand-sub">Firm . Since ${SITE.founded}</span></span>
              </a>
              <p>A Thoothukudi institution since ${SITE.founded}. Home of the Sleepwell Gallery and Godrej Interio, furnishing homes with quiet confidence for over seven decades.</p>
              <div class="socials">
                <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.instagram}</a>
                <a href="${waLink("Hello, I would like to know more about your collections.")}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICON.whatsapp}</a>
                <a href="${SITE.mapsLink}" target="_blank" rel="noopener" aria-label="Google Maps">${ICON.map}</a>
                <a href="tel:${SITE.phoneLinks[0]}" aria-label="Call">${ICON.phone}</a>
              </div>
            </div>
            <div class="footer-col">
              <h4>Explore</h4>
              <ul>${NAV.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join("")}<li><a href="profile.html">My Account</a></li><li><a href="checkout.html">Checkout</a></li></ul>
            </div>
            <div class="footer-col">
              <h4>Collections</h4>
              <ul>${CATEGORIES.map(c => `<li><a href="collections.html?cat=${c.id}">${c.label}</a></li>`).join("")}</ul>
            </div>
            <div class="footer-col">
              <h4>Visit the Showroom</h4>
              <address>${SITE.address.line1}<br>${SITE.address.city} ${SITE.address.pin}<br>${SITE.address.state}, India</address>
              <ul class="mt-1">
                <li><a href="tel:${SITE.phoneLinks[0]}">${SITE.phones[0]}</a></li>
                <li><a href="tel:${SITE.phoneLinks[1]}">${SITE.phones[1]}</a></li>
              </ul>
              <div class="newsletter mt-2">
                <p>Receive new arrivals and seasonal offers, quietly and rarely.</p>
                <form data-newsletter novalidate>
                  <label class="sr-only" for="nl-email">Email address</label>
                  <input id="nl-email" type="email" placeholder="Your email address" required>
                  <button type="submit" aria-label="Subscribe">${ICON.arrow}</button>
                </form>
                <div class="form-note" aria-live="polite"></div>
              </div>
            </div>
          </div>
        </div>
        <div class="footer-word" aria-hidden="true">Since 1947</div>
        <div class="container wide">
          <div class="footer-bottom">
            <span>&copy; <span data-year></span> ${SITE.name}. All rights reserved.</span>
            <nav aria-label="Legal">
              <a href="privacy.html">Privacy Policy</a>
              <a href="terms.html">Terms of Use</a>
              <a href="index.html#faq">FAQ</a>
            </nav>
          </div>
        </div>
      </footer>`;

    const utilities = `
      <div class="float-actions">
        <button class="float-btn to-top" type="button" aria-label="Back to top">${ICON.up}</button>
        <a class="float-btn whatsapp" href="${waLink("Hello, I would like to know more about your collections.")}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${ICON.whatsapp}</a>
      </div>
      <div class="overlay" data-overlay></div>
      <aside class="drawer" id="wishlistDrawer" aria-label="Wishlist" aria-hidden="true">
        <div class="drawer-head">
          <h3>Wishlist <small data-wishlist-count-text>0 items</small></h3>
          <button class="circle-btn" type="button" data-close-drawer aria-label="Close wishlist" style="width:46px;height:46px;border-color:var(--line)">${ICON.close}</button>
        </div>
        <div class="drawer-body" data-wishlist-body></div>
        <div class="drawer-foot" data-wishlist-foot>
          <button class="btn solid block" type="button" data-wishlist-move-all>Move All to Cart ${ICON.arrow}</button>
        </div>
      </aside>
      <aside class="drawer" id="cartDrawer" aria-label="Shopping cart" aria-hidden="true">
        <div class="drawer-head">
          <h3>Your Cart <small data-cart-count-text>0 items</small></h3>
          <button class="circle-btn" type="button" data-close-drawer aria-label="Close cart" style="width:46px;height:46px;border-color:var(--line)">${ICON.close}</button>
        </div>
        <div class="drawer-body" data-cart-body></div>
        <div class="drawer-foot" data-cart-foot>
          <div class="drawer-total"><span>Subtotal</span><strong data-cart-total>\u20B90</strong></div>
          <button class="btn solid block" type="button" data-open-checkout>Proceed to Checkout ${ICON.arrow}</button>
          <a class="btn block" data-send-cart href="#" target="_blank" rel="noopener">Order via WhatsApp</a>
        </div>
      </aside>
      <div class="modal" id="quickView" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="qvTitle">
        <div class="modal-backdrop" data-close-modal></div>
        <div class="modal-dialog">
          <button class="circle-btn modal-close" type="button" data-close-modal aria-label="Close">${ICON.close}</button>
          <div class="qv-media"><img alt="Product preview" data-qv-img></div>
          <div class="qv-body">
            <span class="eyebrow" data-qv-brand></span>
            <h3 class="h3" id="qvTitle" data-qv-name></h3>
            <div class="qv-price-row">
              <span class="qv-price" data-qv-price></span>
              <span class="qv-tax">Inclusive of all taxes</span>
            </div>
            <div class="body-copy"><p data-qv-summary></p></div>
            <ul class="spec-list" data-qv-specs></ul>
            <div class="qv-variants-block" data-qv-variants-block hidden>
              <div class="option-label" data-qv-variant-label>Select variation</div>
              <div class="option-row" data-qv-variants></div>
            </div>
            <div class="qv-sizes-block" data-qv-sizes-block>
              <div class="option-label" data-qv-size-label>Select size</div>
              <div class="option-row" data-qv-sizes></div>
            </div>
            <div class="qv-actions mt-3">
              <div class="qv-actions-grid">
                <button class="btn block" type="button" data-qv-add>Add to Cart</button>
                <button class="btn solid block" type="button" data-qv-buy>Buy Now ${ICON.arrow}</button>
              </div>
              <button class="btn block" type="button" data-qv-wish>Add to Wishlist</button>
            </div>
          </div>
        </div>
      </div>
      <div class="modal" id="authModal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="authTitle">
        <div class="modal-backdrop" data-close-auth></div>
        <div class="auth-dialog">
          <button class="circle-btn modal-close" type="button" data-close-auth aria-label="Close account dialog">${ICON.close}</button>
          <span class="eyebrow">My Account</span>
          <h3 class="h3 mt-1" id="authTitle">Welcome <em>back.</em></h3>
          <div class="auth-tabs" role="tablist">
            <button type="button" class="is-active" data-auth-tab="login" role="tab" aria-selected="true">Log In</button>
            <button type="button" data-auth-tab="signup" role="tab" aria-selected="false">Sign Up</button>
          </div>
          <p class="auth-error" data-auth-error hidden role="alert"></p>
          <p class="auth-info" data-auth-info hidden role="status"></p>
          <form data-login-form novalidate>
            <div class="form-grid">
              <div class="field full"><label for="li-id">Phone or Email</label><input id="li-id" name="contact" type="text" autocomplete="username" placeholder="Phone number or email address" required><span class="bar"></span><span class="error"></span></div>
              <div class="field full">
                <div class="auth-label-row">
                  <label for="li-pass">Password</label>
                  <button type="button" class="auth-text-link" data-open-forgot>Forgot password?</button>
                </div>
                <div class="pw-wrap">
                  <input id="li-pass" name="password" type="password" autocomplete="current-password" placeholder="Enter your password" required>
                  <button type="button" class="pw-toggle" data-pw-toggle="li-pass" aria-label="Show password" aria-pressed="false">${ICON.eye}</button>
                </div>
                <span class="bar"></span><span class="error"></span>
              </div>
              <div class="full"><button class="btn solid block" type="submit">Log In ${ICON.arrow}</button></div>
              <p class="auth-switch full">If you are a new user, <button type="button" class="auth-text-link" data-auth-tab="signup">sign up</button>.</p>
            </div>
          </form>
          <form data-forgot-form hidden novalidate>
            <div class="form-grid">
              <p class="auth-note full">Enter your registered email address. We will send a 6-digit verification code valid for 15 minutes.</p>
              <div class="field full"><label for="fg-email">Registered Email</label><input id="fg-email" name="email" type="email" autocomplete="email" placeholder="name@email.com" required><span class="bar"></span><span class="error"></span></div>
              <div class="full"><button class="btn solid block" type="submit" data-fg-submit>Send Verification Code ${ICON.arrow}</button></div>
              <div class="full auth-foot-links"><button type="button" class="auth-text-link" data-auth-tab="login">Back to Log In</button></div>
            </div>
          </form>
          <form data-reset-form hidden novalidate>
            <div class="form-grid">
              <p class="auth-note full">Enter the 6-digit code sent to <strong data-rs-email-label></strong> and choose a new password.</p>
              <div class="field full">
                <label for="rs-code">6-Digit Email Verification Code</label>
                <input id="rs-code" name="code" type="text" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" autocomplete="one-time-code" placeholder="000000" class="otp-input" required>
                <span class="bar"></span><span class="error"></span>
              </div>
              <div class="field full">
                <label for="rs-pass">New password</label>
                <div class="pw-wrap">
                  <input id="rs-pass" name="password" type="password" autocomplete="new-password" placeholder="Min. 8 chars with A-Z, a-z, 0-9 &amp; symbol" data-pw-strong required>
                  <button type="button" class="pw-toggle" data-pw-toggle="rs-pass" aria-label="Show password" aria-pressed="false">${ICON.eye}</button>
                </div>
                <span class="bar"></span>
                <div class="pw-meter" data-rs-pw-meter data-score="0" aria-live="polite">
                  <div class="pw-bars"><i></i><i></i><i></i><i></i></div>
                  <div class="pw-head"><span>Password strength</span><strong data-pw-label>Required</strong></div>
                  <div class="pw-rules">
                    <span data-pw-rule="len">8+ characters</span>
                    <span data-pw-rule="case">Upper &amp; lowercase</span>
                    <span data-pw-rule="num">Number (0-9)</span>
                    <span data-pw-rule="sym">Special symbol</span>
                  </div>
                </div>
                <span class="error"></span>
              </div>
              <div class="field full">
                <label for="rs-pass-confirm">Confirm new password</label>
                <div class="pw-wrap">
                  <input id="rs-pass-confirm" name="confirmPassword" type="password" autocomplete="new-password" placeholder="Re-enter your new password" data-pw-match="rs-pass" required>
                  <button type="button" class="pw-toggle" data-pw-toggle="rs-pass-confirm" aria-label="Show password" aria-pressed="false">${ICON.eye}</button>
                </div>
                <span class="bar"></span><span class="error"></span>
              </div>
              <div class="full"><button class="btn solid block" type="submit" data-rs-submit>Verify &amp; Reset Password ${ICON.arrow}</button></div>
              <div class="full auth-foot-links">
                <button type="button" class="auth-text-link" data-rs-resend>Resend code</button>
                <button type="button" class="auth-text-link" data-open-forgot>Change email</button>
              </div>
            </div>
          </form>
          <form data-signup-form hidden novalidate>
            <div class="form-grid">
              <div class="field full"><label for="su-name">Full name</label><input id="su-name" name="name" type="text" autocomplete="name" required><span class="bar"></span><span class="error"></span></div>
              <div class="field"><label for="su-phone">Phone number</label><input id="su-phone" name="phone" type="tel" autocomplete="tel" required><span class="bar"></span><span class="error"></span></div>
              <div class="field"><label for="su-email">Email</label><input id="su-email" name="email" type="email" autocomplete="email" required><span class="bar"></span><span class="error"></span></div>
              <div class="field full">
                <label for="su-pass">Create password</label>
                <div class="pw-wrap">
                  <input id="su-pass" name="password" type="password" autocomplete="new-password" placeholder="Min. 8 chars with A-Z, a-z, 0-9 &amp; symbol" data-pw-strong required>
                  <button type="button" class="pw-toggle" data-pw-toggle="su-pass" aria-label="Show password" aria-pressed="false">${ICON.eye}</button>
                </div>
                <span class="bar"></span>
                <div class="pw-meter" data-pw-meter data-score="0" aria-live="polite">
                  <div class="pw-bars"><i></i><i></i><i></i><i></i></div>
                  <div class="pw-head"><span>Password strength</span><strong data-pw-label>Required</strong></div>
                  <div class="pw-rules">
                    <span data-pw-rule="len">8+ characters</span>
                    <span data-pw-rule="case">Upper &amp; lowercase</span>
                    <span data-pw-rule="num">Number (0-9)</span>
                    <span data-pw-rule="sym">Special symbol</span>
                  </div>
                </div>
                <span class="error"></span>
              </div>
              <div class="field full">
                <label for="su-pass-confirm">Confirm password</label>
                <div class="pw-wrap">
                  <input id="su-pass-confirm" name="confirmPassword" type="password" autocomplete="new-password" placeholder="Re-enter your password" data-pw-match="su-pass" required>
                  <button type="button" class="pw-toggle" data-pw-toggle="su-pass-confirm" aria-label="Show password" aria-pressed="false">${ICON.eye}</button>
                </div>
                <span class="bar"></span><span class="error"></span>
              </div>
              <div class="full"><button class="btn solid block" type="submit">Create Account ${ICON.arrow}</button></div>
              <p class="auth-switch full">Already have an account? <button type="button" class="auth-text-link" data-auth-tab="login">Log in</button>.</p>
            </div>
          </form>
        </div>
      </div>
      <div class="lightbox" id="lightbox" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Image viewer">
        <button class="circle-btn lb-close" type="button" aria-label="Close">${ICON.close}</button>
        <button class="circle-btn lb-prev prev" type="button" aria-label="Previous image">${ICON.arrow}</button>
        <figure><img alt="Showroom photograph"><figcaption></figcaption></figure>
        <button class="circle-btn lb-next" type="button" aria-label="Next image">${ICON.arrow}</button>
      </div>
      <div class="toast" role="status" aria-live="polite"><i>${ICON.check}</i><span data-toast-text></span><button type="button" data-toast-action hidden></button></div>
      <div class="page-curtain" aria-hidden="true"></div>`;

    $$("[data-ssr-chrome]").forEach(el => el.remove());
    body.insertAdjacentHTML("afterbegin", header);
    const main = $("main");
    if (main) main.insertAdjacentHTML("afterend", footer);
    body.insertAdjacentHTML("beforeend", utilities);

    if (!isTouch && !reduceMotion) {
      body.insertAdjacentHTML("beforeend", '<div class="cursor-dot" aria-hidden="true"></div><div class="cursor-ring" aria-hidden="true"><span>View</span></div>');
    }
  }

  /* ------------------------------------------------------------------
     Dynamic content helpers
     ------------------------------------------------------------------ */
  function fillDynamic() {
    $$("[data-year]").forEach(el => (el.textContent = new Date().getFullYear()));
    $$("[data-years]").forEach(el => (el.textContent = yearsSince));
    $$("[data-count-years]").forEach(el => (el.dataset.count = yearsSince));
    $$("[data-address]").forEach(el => (el.innerHTML = `${SITE.address.line1}<br>${SITE.address.city} ${SITE.address.pin}, ${SITE.address.state}`));
    $$("[data-phone]").forEach(el => {
      const i = Number(el.dataset.phone || 0);
      el.textContent = SITE.phones[i];
      el.setAttribute("href", "tel:" + SITE.phoneLinks[i]);
    });
    $$("[data-wa]").forEach(el => el.setAttribute("href", waLink(el.dataset.wa || "Hello, I would like to know more about your collections.")));
    $$("[data-maps]").forEach(el => el.setAttribute("href", SITE.mapsLink));
    $$("[data-insta]").forEach(el => el.setAttribute("href", SITE.instagram));
    $$("[data-map-embed]").forEach(el => {
      const mountMap = () => {
        if (el.dataset.mapLoaded) return;
        el.dataset.mapLoaded = "1";
        el.innerHTML = `<iframe title="Map to ${SITE.name}" loading="lazy" decoding="async" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed"></iframe>`;
      };
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(entries => {
          if (entries.some(en => en.isIntersecting)) {
            mountMap();
            io.disconnect();
          }
        }, { rootMargin: "300px" });
        io.observe(el);
      } else {
        mountMap();
      }
    });
    renderHours();
  }

  function istNow() {
    const s = new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
    return new Date(s);
  }
  function fmtTime(t) {
    const [h, m] = t.split(":").map(Number);
    const ap = h >= 12 ? "PM" : "AM";
    const hh = ((h + 11) % 12) + 1;
    return `${hh}:${String(m).padStart(2, "0")} ${ap}`;
  }
  function renderHours() {
    const now = istNow();
    const d = now.getDay();
    const mins = now.getHours() * 60 + now.getMinutes();
    const today = SITE.hours[d];
    let open = false;
    if (today && today.open) {
      const [oh, om] = today.open.split(":").map(Number);
      const [ch, cm] = today.close.split(":").map(Number);
      open = mins >= oh * 60 + om && mins < ch * 60 + cm;
    }
    $$("[data-open-status]").forEach(el => {
      el.classList.toggle("closed", !open);
      el.innerHTML = `<i></i>${open ? `Open now . until ${fmtTime(today.close)}` : "Closed now . " + nextOpening(d, mins)}`;
    });
    $$("[data-hours-table]").forEach(tb => {
      const order = [1, 2, 3, 4, 5, 6, 0];
      tb.innerHTML = order.map(i => {
        const h = SITE.hours[i];
        const val = h && h.open ? `${fmtTime(h.open)} to ${fmtTime(h.close)}` : "Closed";
        return `<tr class="${i === d ? "is-today" : ""}"><td>${h.day}${i === d ? " (Today)" : ""}</td><td>${val}</td></tr>`;
      }).join("");
    });
    $$("[data-hours-short]").forEach(el => {
      const wk = SITE.hours[1], su = SITE.hours[0];
      el.innerHTML = `Monday to Saturday, ${fmtTime(wk.open)} to ${fmtTime(wk.close)}<br>Sunday, ${su && su.open ? fmtTime(su.open) + " to " + fmtTime(su.close) : "Closed"}`;
    });
  }
  function nextOpening(d, mins) {
    for (let k = 0; k < 7; k++) {
      const i = (d + k) % 7;
      const h = SITE.hours[i];
      if (!h || !h.open) continue;
      const [oh, om] = h.open.split(":").map(Number);
      if (k === 0 && mins >= oh * 60 + om) continue;
      return `opens ${k === 0 ? "today" : k === 1 ? "tomorrow" : h.day} at ${fmtTime(h.open)}`;
    }
    return "";
  }

  /* ------------------------------------------------------------------
     Instant load and link prefetching (zero latency navigation)
     ------------------------------------------------------------------ */
  function intro(done) {
    const pre = $(".preloader");
    if (pre) pre.remove();
    done();
  }

  function pageTransitions() {
    const prefetched = new Set();
    const prefetch = a => {
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || a.target === "_blank" || /^(https?:|mailto:|tel:|#|javascript:)/i.test(href)) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      const key = url.pathname + url.search;
      if (prefetched.has(key)) return;
      prefetched.add(key);
      const link = document.createElement("link");
      link.rel = "prefetch";
      link.as = "document";
      link.href = key;
      document.head.appendChild(link);
    };
    const getAnchor = e => (e.target && typeof e.target.closest === "function" ? e.target.closest("a") : null);
    document.addEventListener("pointerenter", e => prefetch(getAnchor(e)), { capture: true, passive: true });
    document.addEventListener("touchstart", e => prefetch(getAnchor(e)), { capture: true, passive: true });
  }

  /* ------------------------------------------------------------------
     Header behaviour and menu
     ------------------------------------------------------------------ */
  function headerBehaviour() {
    const h = $("#siteHeader");
    const toTop = $(".float-btn.to-top");
    let ticking = false;
    const onScroll = () => {
      const y = window.scrollY;
      h.classList.toggle("is-scrolled", y > 40);
      h.classList.remove("is-hidden");
      toTop.classList.toggle("is-visible", y > 900);
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();
    toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

    const toggle = $(".menu-toggle");
    const panel = $("#menuPanel");
    const setMenu = open => {
      body.classList.toggle("menu-open", open);
      body.classList.toggle("is-locked", open);
      toggle.setAttribute("aria-expanded", open);
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      panel.setAttribute("aria-hidden", !open);
      if (open) h.classList.remove("is-hidden");
    };
    toggle.addEventListener("click", () => setMenu(!body.classList.contains("menu-open")));
    panel.addEventListener("click", e => {
      if (e.target.closest("a")) { setMenu(false); return; }
      if (e.target.closest("[data-menu-open-wishlist]")) { setMenu(false); openWishlistDrawer(); return; }
      if (e.target.closest("[data-menu-open-profile]")) { setMenu(false); openProfileModal("info"); return; }
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && body.classList.contains("menu-open")) setMenu(false); });
  }

  /* ------------------------------------------------------------------
     Reveal on scroll, counters, parallax
     ------------------------------------------------------------------ */
  function reveals() {
    const els = $$(".reveal, .reveal-fade, .split-lines, .img-reveal, .t-item, [data-count]").filter(el => !el.hasAttribute("data-hero-reveal"));
    if (!("IntersectionObserver" in window)) { els.forEach(el => el.classList.add("is-in")); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target;
        el.classList.add("is-in");
        if (el.hasAttribute("data-count")) countUp(el);
        io.unobserve(el);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    els.forEach(el => io.observe(el));
  }
  function revealHero() {
    $$("[data-hero-reveal]").forEach(el => el.classList.add("is-in"));
  }
  function countUp(el) {
    const target = Number(el.dataset.count);
    const span = el.querySelector("[data-count-num]") || el;
    if (reduceMotion) { span.textContent = target.toLocaleString("en-IN"); return; }
    const dur = 900; const start = performance.now();
    const step = t => {
      const p = clamp((t - start) / dur, 0, 1);
      const e = 1 - Math.pow(1 - p, 4);
      span.textContent = Math.round(target * e).toLocaleString("en-IN");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function parallax() {
    const items = $$("[data-parallax]");
    if (!items.length || reduceMotion || isTouch || window.innerWidth < 961) return;
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      items.forEach(el => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const speed = parseFloat(el.dataset.parallax) || 0.15;
        const offset = (r.top + r.height / 2 - vh / 2) * -speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------
     Hero slider
     ------------------------------------------------------------------ */
  function heroSlider() {
    const hero = $(".hero");
    const slides = $$(".hero-slide");
    const dotsWrap = $(".hero-dots");
    if (slides.length < 2 || !dotsWrap) return;
    let i = 0, timer = null, active = true;
    dotsWrap.innerHTML = slides.map((_, k) => `<button type="button" aria-label="Show slide ${k + 1}"></button>`).join("");
    const dots = $$("button", dotsWrap);
    const schedule = () => {
      clearTimeout(timer);
      if (active && !document.hidden && !reduceMotion) timer = setTimeout(() => go(i + 1), 2800);
    };
    const go = n => {
      slides[i].classList.remove("is-active"); dots[i].classList.remove("is-active");
      i = (n + slides.length) % slides.length;
      slides[i].classList.add("is-active");
      void dots[i].offsetWidth;
      dots[i].classList.add("is-active");
      schedule();
    };
    dots.forEach((d, k) => d.addEventListener("click", () => go(k)));
    slides.forEach(s => s.classList.remove("is-active"));
    i = 0; slides[0].classList.add("is-active"); dots[0].classList.add("is-active");
    if (hero && "IntersectionObserver" in window) {
      new IntersectionObserver(entries => {
        active = entries[0].isIntersecting;
        if (active) schedule(); else clearTimeout(timer);
      }, { threshold: 0.1 }).observe(hero);
    }
    document.addEventListener("visibilitychange", () => { if (document.hidden) clearTimeout(timer); else schedule(); });
    schedule();
  }

  /* ------------------------------------------------------------------
     Horizontal scroll section
     ------------------------------------------------------------------ */
  function horizontalScroll() {
    const sec = $(".hscroll");
    if (!sec) return;
    const track = $(".hscroll-track", sec);
    const bar = $(".hscroll-progress i", sec);
    const mq = window.matchMedia("(min-width: 961px)");
    let max = 0, ticking = false;
    const measure = () => {
      if (!mq.matches || reduceMotion || isTouch) { sec.style.height = ""; track.style.transform = ""; sec.classList.add("is-native"); return; }
      sec.classList.remove("is-native");
      max = Math.max(0, track.scrollWidth - window.innerWidth + 40);
      sec.style.height = window.innerHeight + max + "px";
      update();
    };
    const update = () => {
      ticking = false;
      if (!mq.matches || reduceMotion || isTouch) return;
      const r = sec.getBoundingClientRect();
      if (r.bottom < -120 || r.top > window.innerHeight + 120) return;
      const p = clamp(-r.top / (sec.offsetHeight - window.innerHeight || 1), 0, 1);
      track.style.transform = `translate3d(${-p * max}px,0,0)`;
      if (bar) bar.style.transform = `scaleX(${p})`;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("load", measure);
    measure();
  }

  /* ------------------------------------------------------------------
     Testimonials slideshow
     ------------------------------------------------------------------ */
  function testimonials() {
    const wrap = $("[data-testimonials]");
    if (!wrap || !window.TESTIMONIALS) return;
    const list = window.TESTIMONIALS;
    const vp = $(".t-viewport", wrap);
    const stars5 = ICON.star.repeat(5);
    vp.innerHTML = `<div class="t-track">${list.map((t, k) => `
      <article class="t-slide" role="group" aria-roledescription="slide" aria-label="${k + 1} of ${list.length}">
        <div>
          <div class="t-slide-stars" aria-label="5 out of 5 stars">${stars5}</div>
          <blockquote>"${t.quote}"</blockquote>
        </div>
        <cite>${t.name}<span>${t.meta}</span></cite>
      </article>`).join("")}</div>`;

    const track = $(".t-track", vp);
    const slides = $$(".t-slide", track);
    const count = $(".t-count", wrap);
    let i = 0, timer = null, paused = false, inView = true, rzTimer = null;

    const perView = () => (window.innerWidth <= 680 ? 1 : window.innerWidth <= 1024 ? 2 : 3);
    const maxIndex = () => Math.max(0, slides.length - perView());

    const position = () => {
      const gap = parseFloat(getComputedStyle(track).gap) || 22;
      const cardW = slides[0] ? slides[0].getBoundingClientRect().width : 0;
      const maxI = maxIndex();
      if (i > maxI) i = maxI;
      track.style.transform = `translate3d(${-(i * (cardW + gap)).toFixed(1)}px, 0, 0)`;
      if (count) count.innerHTML = `<b>${String(i + 1).padStart(2, "0")}</b> / ${String(maxI + 1).padStart(2, "0")}`;
    };

    const startTimer = () => {
      clearInterval(timer);
      if (reduceMotion || !inView || document.hidden) return;
      timer = setInterval(() => { if (!paused && inView && !document.hidden) go(i + 1); }, 2400);
    };

    const go = n => {
      const maxI = maxIndex();
      if (n > maxI) i = 0;
      else if (n < 0) i = maxI;
      else i = n;
      position();
      startTimer();
    };

    $(".prev", wrap).addEventListener("click", () => go(i - 1));
    $(".next", wrap).addEventListener("click", () => go(i + 1));
    wrap.addEventListener("mouseenter", () => (paused = true));
    wrap.addEventListener("mouseleave", () => (paused = false));
    window.addEventListener("resize", () => { clearTimeout(rzTimer); rzTimer = setTimeout(position, 120); }, { passive: true });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(entries => {
        inView = entries[0].isIntersecting;
        if (inView) { position(); startTimer(); } else clearInterval(timer);
      }, { threshold: 0.05 }).observe(wrap);
    }
    document.addEventListener("visibilitychange", () => { if (document.hidden) clearInterval(timer); else startTimer(); });

    let sx = 0;
    vp.addEventListener("touchstart", e => { sx = e.touches[0].clientX; paused = true; }, { passive: true });
    vp.addEventListener("touchend", e => {
      const dx = e.changedTouches[0].clientX - sx;
      paused = false;
      if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
    }, { passive: true });

    position();
    startTimer();
  }

  /* ------------------------------------------------------------------
     Lightbox
     ------------------------------------------------------------------ */
  function lightbox() {
    const lb = $("#lightbox");
    const img = $("img", lb), cap = $("figcaption", lb);
    let group = [], idx = 0;
    const show = n => {
      const visible = group.filter(el => el.offsetParent !== null);
      if (!visible.length) return;
      idx = (n + visible.length) % visible.length;
      const el = visible[idx];
      const im = $("img", el);
      img.style.opacity = 0;
      setTimeout(() => {
        img.src = el.dataset.full || im.currentSrc || im.src;
        img.alt = im.alt;
        cap.textContent = ($("figcaption", el) || {}).textContent || im.alt || "";
        img.onload = () => (img.style.opacity = 1);
      }, 150);
    };
    const open = el => {
      group = $$("[data-lightbox]");
      const visible = group.filter(g => g.offsetParent !== null);
      lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false"); body.classList.add("is-locked");
      show(visible.indexOf(el));
      $(".lb-close", lb).focus();
    };
    const close = () => { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); body.classList.remove("is-locked"); };
    document.addEventListener("click", e => {
      const el = e.target.closest("[data-lightbox]");
      if (el) { e.preventDefault(); open(el); }
    });
    $(".lb-close", lb).addEventListener("click", close);
    $(".lb-prev", lb).addEventListener("click", () => show(idx - 1));
    $(".lb-next", lb).addEventListener("click", () => show(idx + 1));
    lb.addEventListener("click", e => { if (e.target === lb) close(); });
    let lbStartX = 0;
    lb.addEventListener("touchstart", e => { lbStartX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", e => {
      const dx = e.changedTouches[0].clientX - lbStartX;
      if (Math.abs(dx) > 48) show(dx < 0 ? idx + 1 : idx - 1);
    }, { passive: true });
    document.addEventListener("keydown", e => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") show(idx + 1);
      if (e.key === "ArrowLeft") show(idx - 1);
    });
  }

  /* ------------------------------------------------------------------
     Toast
     ------------------------------------------------------------------ */
  let toastTimer;
  function toast(msg, actionLabel, action) {
    const t = $(".toast");
    $("[data-toast-text]", t).textContent = msg;
    const b = $("[data-toast-action]", t);
    if (actionLabel) { b.hidden = false; b.textContent = actionLabel; b.onclick = () => { action(); t.classList.remove("is-visible"); }; }
    else b.hidden = true;
    t.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-visible"), 4200);
  }
  window.toast = toast;

  /* ------------------------------------------------------------------
     Cart, Wishlist and Checkout
     ------------------------------------------------------------------ */
  const getStock = p => (p && typeof p.stock === "number" ? p.stock : 10);
  const calcGst = total => Math.round(Number(total || 0) - Number(total || 0) / 1.18);
  const luhnValid = num => {
    const d = String(num || "").replace(/\D/g, "");
    if (d.length < 13 || d.length > 19) return false;
    let sum = 0, alt = false;
    for (let i = d.length - 1; i >= 0; i--) {
      let n = Number(d[i]);
      if (alt) { n *= 2; if (n > 9) n -= 9; }
      sum += n; alt = !alt;
    }
    return sum % 10 === 0;
  };
  const expiryValid = mmYY => {
    const m = String(mmYY || "").trim().match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
    if (!m) return false;
    const now = new Date();
    const yr = 2000 + Number(m[2]), mo = Number(m[1]);
    return yr > now.getFullYear() || (yr === now.getFullYear() && mo >= now.getMonth() + 1);
  };

  function resolveProductId(id) {
    if (!id) return null;
    if (PRODUCTS.some(x => x.id === id)) return id;
    const parent = PRODUCTS.find(x => Array.isArray(x.variants) && x.variants.some(v => v.id === id));
    return parent ? parent.id : null;
  }

  const Cart = {
    key: "pcn-cart",
    items: [],
    prune() {
      if (!PRODUCTS.length) return;
      const clean = [];
      let changed = false;
      for (const it of (Array.isArray(this.items) ? this.items : [])) {
        if (!it || !it.id) { changed = true; continue; }
        const validId = resolveProductId(it.id);
        if (!validId) { changed = true; continue; }
        if (validId !== it.id) changed = true;
        const size = it.size || "Standard";
        const qty = Math.max(1, Number(it.qty) || 1);
        const ex = clean.find(x => x.id === validId && x.size === size);
        if (ex) { ex.qty += qty; changed = true; }
        else clean.push({ id: validId, size, qty });
      }
      if (changed) {
        this.items = clean;
        try { localStorage.setItem(this.key, JSON.stringify(this.items)); } catch (e) {}
      }
    },
    load() {
      try { this.items = JSON.parse(localStorage.getItem(this.key)) || []; } catch (e) { this.items = []; }
      this.prune();
    },
    save() { try { localStorage.setItem(this.key, JSON.stringify(this.items)); } catch (e) {} this.render(); },
    count() { this.prune(); return this.items.reduce((a, b) => a + b.qty, 0); },
    total() {
      return this.items.reduce((sum, it) => {
        const p = PRODUCTS.find(x => x.id === it.id);
        return sum + getUnitPrice(p, it.size) * it.qty;
      }, 0);
    },
    add(id, size, silent) {
      const p = PRODUCTS.find(x => x.id === id);
      if (!p) return;
      size = size || getDefaultCartSize(p);
      const stock = getStock(p);
      if (stock <= 0) { if (!silent) toast(`${p.name} is currently out of stock`); return; }
      const totalInCart = this.items.filter(x => x.id === id).reduce((s, x) => s + x.qty, 0);
      if (totalInCart >= stock) { if (!silent) toast(`Only ${stock} available in showroom stock`); return; }
      const ex = this.items.find(x => x.id === id && x.size === size);
      if (ex) ex.qty += 1; else this.items.push({ id, size, qty: 1 });
      this.save();
      const badge = $("[data-cart-count]");
      if (badge) { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }
      if (!silent) toast(`${p.name} (${size}) added to cart`, "View Cart", openCartDrawer);
    },
    remove(i) { this.items.splice(i, 1); this.save(); },
    qty(i, d) {
      const it = this.items[i]; if (!it) return;
      const p = PRODUCTS.find(x => x.id === it.id);
      const stock = getStock(p);
      const next = Math.max(1, it.qty + d);
      if (d > 0 && next > stock) { toast(`Only ${stock} available in showroom stock`); return; }
      it.qty = next; this.save();
    },
    clear() { this.items = []; this.save(); },
    message() {
      const hasQuote = this.items.some(it => getUnitPrice(PRODUCTS.find(x => x.id === it.id), it.size) <= 0);
      const lines = this.items.map((it, k) => {
        const p = PRODUCTS.find(x => x.id === it.id) || { name: it.id, brand: "", price: 0 };
        const lineAmt = getUnitPrice(p, it.size) * it.qty;
        return `${k + 1}. ${p.name} (${p.brand}), Option: ${it.size}, Qty: ${it.qty} . ${lineAmt > 0 ? fmtPrice(lineAmt) : "Price on Request"}`;
      });
      const tot = this.total();
      const totLabel = tot > 0 ? (hasQuote ? `${fmtPrice(tot)} + quote items` : fmtPrice(tot)) : "Price on Request";
      return `Hello ${SITE.name}, I would like to place an order:\n\n${lines.join("\n")}\n\nTotal: ${totLabel}\nPlease confirm delivery details. Thank you.`;
    },
    render() {
      const n = this.count();
      $$("[data-cart-count]").forEach(b => { b.textContent = n; b.classList.toggle("is-visible", n > 0); });
      $$("[data-cart-count-text]").forEach(b => (b.textContent = `${n} ${n === 1 ? "item" : "items"}`));
      const bodyEl = $("[data-cart-body]"), foot = $("[data-cart-foot]");
      if (!bodyEl) return;
      if (!this.items.length) {
        bodyEl.innerHTML = `<div class="drawer-empty"><p class="serif">Your cart is empty</p><p>Explore our Sleepwell and Godrej Interio collections to add pieces to your cart.</p><a class="btn sm mt-3" href="collections.html">Shop Collections ${ICON.arrow}</a></div>`;
        foot.style.display = "none";
      } else {
        let hasQuote = false;
        bodyEl.innerHTML = this.items.map((it, k) => {
          const p = PRODUCTS.find(x => x.id === it.id) || { price: 0 };
          const unit = getUnitPrice(p, it.size);
          if (unit <= 0) hasQuote = true;
          const img = getItemImage(p, it.size);
          return `<div class="drawer-item">
            <img src="${img}" alt="${p.name}">
            <div><h4>${p.name}</h4><p>${p.brand} . ${it.size}</p>
              <div class="drawer-item-price">${unit > 0 ? fmtPrice(unit * it.qty) : "Price on Request"}</div>
              <div class="qty"><button type="button" data-qty="${k}" data-d="-1" aria-label="Decrease quantity">&minus;</button><span>${it.qty}</span><button type="button" data-qty="${k}" data-d="1" aria-label="Increase quantity">+</button></div>
            </div>
            <button class="remove-btn" type="button" data-remove="${k}" aria-label="Remove ${p.name}">${ICON.close}</button>
          </div>`;
        }).join("");
        foot.style.display = "";
        const tot = this.total();
        $("[data-cart-total]").textContent = tot > 0 ? (hasQuote ? `${fmtPrice(tot)} + quote` : fmtPrice(tot)) : "Price on Request";
        $("[data-send-cart]").setAttribute("href", waLink(this.message()));
      }
      $$("[data-add]").forEach(b => {
        const added = this.items.some(x => x.id === b.dataset.add);
        b.classList.toggle("is-added", added);
        b.textContent = added ? "Added to Cart" : "Add to Cart";
      });
    }
  };
  window.Cart = Cart;

  const Wishlist = {
    key: "pcn-wishlist",
    items: [],
    prune() {
      if (!PRODUCTS.length) return;
      const seen = new Set();
      const clean = [];
      let changed = false;
      for (const rawId of (Array.isArray(this.items) ? this.items : [])) {
        const validId = resolveProductId(rawId);
        if (!validId || seen.has(validId)) { changed = true; continue; }
        if (validId !== rawId) changed = true;
        seen.add(validId);
        clean.push(validId);
      }
      if (changed) {
        this.items = clean;
        try { localStorage.setItem(this.key, JSON.stringify(this.items)); } catch (e) {}
      }
    },
    load() {
      try { this.items = JSON.parse(localStorage.getItem(this.key)) || []; } catch (e) { this.items = []; }
      this.prune();
    },
    save() { try { localStorage.setItem(this.key, JSON.stringify(this.items)); } catch (e) {} this.render(); },
    has(id) { return this.items.includes(id); },
    toggle(id) {
      const p = PRODUCTS.find(x => x.id === id);
      if (!p) return;
      const idx = this.items.indexOf(id);
      if (idx >= 0) {
        this.items.splice(idx, 1);
        this.save();
        toast(`${p.name} removed from wishlist`);
      } else {
        this.items.push(id);
        this.save();
        const badge = $("[data-wishlist-count]");
        if (badge) { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }
        toast(`${p.name} saved to wishlist`, "View Wishlist", openWishlistDrawer);
      }
    },
    remove(id) {
      const idx = this.items.indexOf(id);
      if (idx >= 0) { this.items.splice(idx, 1); this.save(); }
    },
    render() {
      this.prune();
      const n = this.items.length;
      $$("[data-wishlist-count]").forEach(b => { b.textContent = n; b.classList.toggle("is-visible", n > 0); });
      $$("[data-wishlist-count-text]").forEach(b => (b.textContent = `${n} ${n === 1 ? "item" : "items"}`));
      const bodyEl = $("[data-wishlist-body]"), foot = $("[data-wishlist-foot]");
      if (bodyEl) {
        if (!n) {
          bodyEl.innerHTML = `<div class="drawer-empty"><p class="serif">Your wishlist is empty</p><p>Tap the heart icon on any piece to save it here for later.</p><a class="btn sm mt-3" href="collections.html">Explore Collections ${ICON.arrow}</a></div>`;
          if (foot) foot.style.display = "none";
        } else {
          bodyEl.innerHTML = this.items.map(id => {
            const p = PRODUCTS.find(x => x.id === id);
            if (!p) return "";
            return `<div class="drawer-item">
              <img src="${p.image}" alt="${p.name}">
              <div>
                <h4>${p.name}</h4>
                <p>${p.brand}</p>
                <div class="drawer-item-price">${fmtProductPrice(p.price)}</div>
                <div class="wishlist-item-actions">
                  <button class="mini-btn" type="button" data-wish-to-cart="${p.id}">Add to Cart</button>
                  <button class="mini-btn solid" type="button" data-buy="${p.id}">Buy Now</button>
                </div>
              </div>
              <button class="remove-btn" type="button" data-wish-remove="${p.id}" aria-label="Remove ${p.name}">${ICON.close}</button>
            </div>`;
          }).join("");
          if (foot) foot.style.display = "";
        }
      }
      $$("[data-wishlist]").forEach(b => {
        const active = this.has(b.dataset.wishlist);
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active);
      });
    }
  };
  window.Wishlist = Wishlist;

  function closeDrawers() {
    $$("#cartDrawer, #wishlistDrawer").forEach(d => {
      d.classList.remove("is-open");
      d.setAttribute("aria-hidden", "true");
    });
    $("[data-overlay]").classList.remove("is-open");
    body.classList.remove("is-locked");
  }
  function openCartDrawer() {
    closeDrawers();
    $("#cartDrawer").classList.add("is-open");
    $("#cartDrawer").setAttribute("aria-hidden", "false");
    $("[data-overlay]").classList.add("is-open");
    body.classList.add("is-locked");
  }
  function openWishlistDrawer() {
    closeDrawers();
    $("#wishlistDrawer").classList.add("is-open");
    $("#wishlistDrawer").setAttribute("aria-hidden", "false");
    $("[data-overlay]").classList.add("is-open");
    body.classList.add("is-locked");
  }

  const COUPONS = [];
  function setActiveCoupons(list) {
    const clean = Array.isArray(list)
      ? list
          .filter(c => c && c.code && c.active !== false && Number(c.value) > 0)
          .map(c => ({
            code: String(c.code).trim().toUpperCase(),
            title: String(c.title || ""),
            desc: String(c.desc || ""),
            type: c.type === "percent" ? "percent" : "flat",
            value: Number(c.value) || 0,
            min: Number(c.min) || 0,
            max: c.max != null && Number(c.max) > 0 ? Number(c.max) : null,
            active: true
          }))
      : [];
    COUPONS.splice(0, COUPONS.length, ...clean);
    window.COUPONS = COUPONS;
    window.dispatchEvent(new CustomEvent("pcn-coupons-change"));
  }
  (function loadInitialCoupons() {
    try {
      const saved = JSON.parse(localStorage.getItem("pcn-admin-coupons") || "null");
      if (Array.isArray(saved)) {
        setActiveCoupons(saved);
        return;
      }
    } catch (_) {}
    setActiveCoupons(window.COUPONS || []);
  })();
  window.addEventListener("storage", e => {
    if (e.key === "pcn-admin-coupons") {
      try { setActiveCoupons(JSON.parse(e.newValue || "[]")); } catch (_) {}
    }
  });
  if (/^https?:$/i.test(location.protocol)) {
    fetch("/api/coupons", { credentials: "same-origin" })
      .then(r => (r.ok && (r.headers.get("content-type") || "").includes("application/json") ? r.json() : null))
      .then(d => {
        if (d && Array.isArray(d.coupons)) {
          setActiveCoupons(d.coupons);
        }
      })
      .catch(() => {});
  }
  let activeCouponCode = "";

  const Recent = {
    key: "pcn-recent",
    items: [],
    load() {
      try { this.items = JSON.parse(localStorage.getItem(this.key)) || []; } catch (e) { this.items = []; }
      if (!this.items.length && PRODUCTS.length) {
        this.items = PRODUCTS.slice(0, 4).map(p => p.id);
      }
    },
    add(id) {
      if (!id || !PRODUCTS.some(p => p.id === id)) return;
      this.items = [id].concat(this.items.filter(x => x !== id)).slice(0, 8);
      try { localStorage.setItem(this.key, JSON.stringify(this.items)); } catch (e) {}
    }
  };
  window.Recent = Recent;

  const Account = {
    key: "pcn-user",
    usersKey: "pcn-users",
    user: null,
    load() {
      if (SSR && SSR.ssr) {
        this.user = SSR.user ? { ...SSR.user, tier: "Member" } : null;
        if (Array.isArray(SSR.orders)) this.remoteOrders = SSR.orders;
        try {
          if (this.user) localStorage.setItem(this.key, JSON.stringify(this.user));
          else localStorage.removeItem(this.key);
        } catch (_) {}
        return;
      }
      try { this.user = JSON.parse(localStorage.getItem(this.key)) || null; } catch (e) { this.user = null; }
    },
    save(u) {
      this.user = u;
      try {
        if (u) localStorage.setItem(this.key, JSON.stringify(u));
        else localStorage.removeItem(this.key);
      } catch (e) {}
      this.syncHeader();
      window.dispatchEvent(new CustomEvent("pcn-account-change"));
    },
    getUsers() { try { return JSON.parse(localStorage.getItem(this.usersKey)) || []; } catch (e) { return []; } },
    saveUsers(list) { try { localStorage.setItem(this.usersKey, JSON.stringify(list)); } catch (e) {} },
    initials(name) {
      const parts = String(name || "P").trim().split(/\s+/);
      return ((parts[0] || "P")[0] + (parts[1] ? parts[1][0] : "")).toUpperCase();
    },
    syncHeader() {
      $$("[data-open-profile]").forEach(b => {
        b.classList.toggle("is-signed-in", !!this.user);
        b.setAttribute("aria-label", this.user ? `Profile (${this.user.name})` : "Log in or Sign up");
      });
    },
    orders() {
      if (Array.isArray(this.remoteOrders)) return this.remoteOrders;
      let list = [];
      try { list = JSON.parse(localStorage.getItem("pcn-orders") || "[]"); } catch (e) {}
      return list.slice().reverse();
    },
    remoteOrders: null
  };
  window.Account = Account;

  function calcCoupon(code, subtotal) {
    const clean = String(code || "").trim().toUpperCase();
    if (!clean) return { valid: false, discount: 0, msg: "" };
    const c = COUPONS.find(x => x.code === clean);
    if (!c) return { valid: false, discount: 0, msg: "Coupon code not recognised." };
    if (subtotal < c.min) return { valid: false, discount: 0, msg: `Minimum order of ${fmtPrice(c.min)} required for ${c.code}.` };
    let discount = c.type === "percent" ? Math.round((subtotal * c.value) / 100) : c.value;
    if (c.max) discount = Math.min(discount, c.max);
    return { valid: true, discount, code: c.code, msg: `${c.code} applied . You save ${fmtPrice(discount)}.` };
  }

  function openAuthModal(tab = "login") {
    closeDrawers();
    closeQuickView();
    closeProfileModal();
    const m = $("#authModal");
    setAuthTab(tab);
    m.classList.add("is-open");
    m.setAttribute("aria-hidden", "false");
    body.classList.add("is-locked");
  }
  function closeAuthModal() {
    const m = $("#authModal");
    if (!m) return;
    m.classList.remove("is-open");
    m.setAttribute("aria-hidden", "true");
    body.classList.remove("is-locked");
  }
  function setAuthTab(tab) {
    const m = $("#authModal");
    if (!m) return;
    const isResetFlow = tab === "forgot" || tab === "reset";
    const tabsWrap = $(".auth-tabs", m);
    if (tabsWrap) tabsWrap.hidden = isResetFlow;
    $$(".auth-tabs [data-auth-tab]", m).forEach(b => {
      const on = b.dataset.authTab === tab;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on);
    });
    const loginF = $("[data-login-form]", m);
    const signupF = $("[data-signup-form]", m);
    const forgotF = $("[data-forgot-form]", m);
    const resetF = $("[data-reset-form]", m);
    if (loginF) loginF.hidden = tab !== "login";
    if (signupF) signupF.hidden = tab !== "signup";
    if (forgotF) forgotF.hidden = tab !== "forgot";
    if (resetF) resetF.hidden = tab !== "reset";
    const titles = {
      login: "Welcome <em>back.</em>",
      signup: "Create <em>your account.</em>",
      forgot: "Reset <em>password.</em>",
      reset: "Verify <em>your email.</em>"
    };
    $("#authTitle", m).innerHTML = titles[tab] || titles.login;
    const errEl = $("[data-auth-error]", m);
    if (errEl) { errEl.textContent = ""; errEl.hidden = true; }
    const infoEl = $("[data-auth-info]", m);
    if (infoEl && tab !== "reset") { infoEl.textContent = ""; infoEl.hidden = true; }
  }

  function openProfileModal(tab = "info") {
    if (!Account.user) { openAuthModal("login"); return; }
    closeDrawers();
    closeQuickView();
    closeAuthModal();
    if (body.dataset.page === "profile") {
      renderProfile();
      setProfileTab(tab);
      return;
    }
    location.href = tab && tab !== "info" ? `profile.html#${encodeURIComponent(tab)}` : "profile.html";
  }
  function closeProfileModal() {}
  function setProfileTab(tab) {
    const root = $("[data-profile-page]");
    if (!root) return;
    const allowed = ["info", "orders", "recent"];
    const next = allowed.includes(tab) ? tab : "info";
    $$("[data-prof-tab]", root).forEach(b => b.classList.toggle("is-active", b.dataset.profTab === next));
    $$("[data-prof-pane]", root).forEach(p => p.classList.toggle("is-active", p.dataset.profPane === next));
    if (body.dataset.page === "profile" && location.hash !== `#${next}`) {
      try { history.replaceState(null, "", next === "info" ? "profile.html" : `#${next}`); } catch (_) {}
    }
  }
  function renderProfile() {
    const root = $("[data-profile-page]");
    if (!root) return;
    const u = Account.user;
    const guest = $("[data-pf-guest]", root);
    const workspace = $("[data-pf-workspace]", root);
    const heroActions = $("[data-pf-hero-actions]");
    if (guest) guest.hidden = !!u;
    if (workspace) workspace.hidden = !u;
    if (heroActions) heroActions.hidden = !u;
    if (!u) return;

    const orders = Account.orders();
    $("[data-prof-initials]", root).textContent = Account.initials(u.name);
    $("[data-prof-name]", root).textContent = u.name;
    const contactEl = $("[data-prof-contact]", root);
    if (contactEl) contactEl.textContent = u.email || u.phone || "";
    const setTxt = (sel, val) => { const el = $(sel, root); if (el) el.textContent = val; };
    setTxt("[data-prof-orders-count]", orders.length);
    setTxt("[data-prof-recent-count]", Recent.items.length);
    setTxt("[data-prof-wish-count]", Wishlist.items.length);
    setTxt("[data-kpi-orders]", orders.length);
    setTxt("[data-kpi-wish]", Wishlist.items.length);
    setTxt("[data-kpi-recent]", Recent.items.length);

    const pf = $("[data-profile-form]", root);
    if (pf) {
      pf.name.value = u.name || "";
      pf.phone.value = u.phone || "";
      pf.email.value = u.email || "";
      pf.address.value = u.address || "";
      pf.city.value = u.city || "";
      pf.pin.value = u.pin || "";
    }

    const oWrap = $("[data-prof-orders-list]", root);
    if (!orders.length) {
      oWrap.innerHTML = `<div class="drawer-empty"><p class="serif">No orders yet</p><p>Once you place an order, it will appear here for easy tracking.</p><a class="btn sm mt-3" href="collections.html">Explore Collections ${ICON.arrow}</a></div>`;
    } else {
      oWrap.innerHTML = orders.map(o => {
        const dt = new Date(o.at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
        const rows = (o.items || []).map(it => {
          const p =
            PRODUCTS.find(x => x.id === it.id) ||
            PRODUCTS.find(x => it.name && x.name.toLowerCase() === String(it.name).toLowerCase()) ||
            { name: it.name || it.id, price: it.price || 0 };
          const unit = it.price != null ? it.price : (p.price || 0);
          const rawImg = p.image || it.image || "";
          const img = /^assets\/img\/(?:store|catalogue)\/.*\.jpg$/i.test(rawImg)
            ? rawImg.replace(/\.jpg$/i, ".webp")
            : rawImg;
          const label = it.name || p.name;
          const meta = [p.brand, it.size, `Qty ${it.qty}`].filter(Boolean).join(" . ");
          const thumb = img
            ? `<img class="order-item-thumb" src="${esc(img)}" alt="${esc(label)}" width="58" height="58" loading="lazy" decoding="async"${p.id ? ` data-quickview="${esc(p.id)}"` : ""}>`
            : "";
          return `<div class="order-item-row">
            <div class="order-item-main">
              ${thumb}
              <div class="order-item-copy">
                <strong${p.id ? ` data-quickview="${esc(p.id)}"` : ""}>${esc(label)}</strong>
                <small>${esc(meta)}</small>
              </div>
            </div>
            <span class="order-item-price">${fmtPrice(unit * it.qty)}</span>
          </div>`;
        }).join("");
        const st = o.status || "Confirmed";
        const isCancelled = /cancel/i.test(st);
        return `<div class="order-card">
          <div class="order-head">
            <div><strong>Order #${o.orderId}</strong><div class="small muted">${dt} . ${(o.customer && o.customer.payment) || "Showroom Order"}</div></div>
            <span class="order-status${isCancelled ? " is-cancelled" : ""}">${st}</span>
          </div>
          <div class="order-items">${rows}</div>
          <div class="order-foot">
            <span>${o.coupon ? `Coupon ${o.coupon} applied` : "Delivery &amp; installation charged separately at delivery"}</span>
            <div style="display:flex;align-items:center;gap:12px">
              <b>Total: ${fmtPrice(o.total)}</b>
              <a class="mini-btn" href="checkout.html?order=${encodeURIComponent(o.orderId)}">Invoice &amp; Receipt</a>
            </div>
          </div>
        </div>`;
      }).join("");
    }

    const cardHtml = id => {
      const p = PRODUCTS.find(x => x.id === id);
      if (!p) return "";
      return `<div class="recent-card">
        <img src="${p.image}" alt="${p.name}" data-quickview="${p.id}" loading="lazy" decoding="async">
        <div>
          <h4 data-quickview="${p.id}">${p.name}</h4>
          <div class="meta">${p.brand}</div>
          <div class="price">${fmtPrice(p.price)}</div>
          <div class="wishlist-item-actions">
            <button class="mini-btn" type="button" data-add="${p.id}">Add to Cart</button>
            <button class="mini-btn solid" type="button" data-buy="${p.id}">Buy Now</button>
          </div>
        </div>
      </div>`;
    };

    const rWrap = $("[data-prof-recent-list]", root);
    if (rWrap) rWrap.innerHTML = Recent.items.length ? Recent.items.map(cardHtml).join("") : `<p class="muted mt-2">Browse our collections to see your recently viewed pieces here.</p>`;

    const wWrap = $("[data-prof-wish-list]", root);
    if (wWrap) wWrap.innerHTML = Wishlist.items.length ? Wishlist.items.map(cardHtml).join("") : `<p class="muted mt-2">No saved items yet. Tap the heart icon on any product to save it here.</p>`;
  }

  let checkoutItems = [];
  let checkoutFromCart = false;
  function updateCheckoutTotals() {
    const m = $("#checkoutModal");
    if (!m) return;
    let sum = 0;
    checkoutItems.forEach(it => {
      const p = PRODUCTS.find(x => x.id === it.id);
      sum += getUnitPrice(p, it.size) * it.qty;
    });
    const res = calcCoupon(activeCouponCode, sum);
    const discRow = $("[data-co-discount-row]", m);
    const msgEl = $("[data-coupon-msg]", m);
    $("[data-co-sub]", m).textContent = fmtPrice(sum);
    if (res.valid) {
      discRow.hidden = false;
      $("[data-co-discount]", m).textContent = "-" + fmtPrice(res.discount);
      $("[data-co-total]", m).textContent = fmtPrice(Math.max(0, sum - res.discount));
      msgEl.textContent = res.msg;
    } else {
      discRow.hidden = true;
      $("[data-co-total]", m).textContent = fmtPrice(sum);
      msgEl.textContent = activeCouponCode ? res.msg : "";
    }
    return { sum, discount: res.valid ? res.discount : 0, coupon: res.valid ? res.code : "" };
  }

  function openCheckout(directItems) {
    closeDrawers();
    closeQuickView();
    closeProfileModal();
    let items, fromCart;
    if (directItems && directItems.length) {
      items = directItems;
      fromCart = false;
    } else {
      items = Cart.items.map(x => ({ ...x }));
      fromCart = true;
    }
    if (!items.length) {
      toast("Your cart is empty");
      return;
    }
    try {
      sessionStorage.setItem("pcn-checkout", JSON.stringify({ items, fromCart, coupon: activeCouponCode }));
    } catch (e) {}
    location.href = "checkout.html";
  }
  function closeCheckout() {
    const m = $("#checkoutModal");
    if (!m) return;
    m.classList.remove("is-open");
    m.setAttribute("aria-hidden", "true");
    body.classList.remove("is-locked");
  }

  function enquiryEvents() {
    Cart.load();
    Wishlist.load();
    Recent.load();
    Account.load();
    Cart.render();
    Wishlist.render();
    Account.syncHeader();

    document.addEventListener("click", e => {
      const t = e.target;
      if (t.closest("[data-open-cart]")) { openCartDrawer(); return; }
      if (t.closest("[data-open-wishlist]")) { openWishlistDrawer(); return; }
      if (t.closest("[data-open-profile]")) { openProfileModal("info"); return; }
      if (t.closest("[data-close-drawer]") || t.closest("[data-overlay]")) { closeDrawers(); return; }
      if (t.closest("[data-open-checkout]")) { openCheckout(); return; }
      if (t.closest("[data-close-checkout]")) { closeCheckout(); return; }
      if (t.closest("[data-close-auth]")) { closeAuthModal(); return; }
      if (t.closest("[data-close-profile]")) { closeProfileModal(); return; }

      const authTab = t.closest("[data-auth-tab]");
      if (authTab) { setAuthTab(authTab.dataset.authTab); return; }
      if (t.closest("[data-open-forgot]")) {
        const liId = $("#li-id");
        const fgEmail = $("#fg-email");
        if (liId && fgEmail && liId.value.includes("@") && !fgEmail.value) fgEmail.value = liId.value.trim();
        setAuthTab("forgot");
        if (fgEmail) fgEmail.focus();
        return;
      }
      const pfAuth = t.closest("[data-pf-open-auth]");
      if (pfAuth) { openAuthModal(pfAuth.dataset.pfOpenAuth || "login"); return; }
      const profTab = t.closest("[data-prof-tab]");
      if (profTab) { setProfileTab(profTab.dataset.profTab); return; }
      const profJump = t.closest("[data-prof-tab-jump]");
      if (profJump) { setProfileTab(profJump.dataset.profTabJump); return; }

      if (t.closest("[data-signout]")) {
        fetch("/api/auth/logout", { method: "POST", credentials: "include" }).catch(() => {});
        Account.remoteOrders = null;
        Account.save(null);
        renderProfile();
        toast("You have been signed out");
        return;
      }

      const copyC = t.closest("[data-copy-coupon]");
      if (copyC) {
        const code = copyC.dataset.copyCoupon;
        if (navigator.clipboard) navigator.clipboard.writeText(code).catch(() => {});
        toast(`Coupon ${code} copied`);
        return;
      }
      const useC = t.closest("[data-use-coupon]");
      if (useC) {
        activeCouponCode = useC.dataset.useCoupon;
        toast(`Coupon ${activeCouponCode} ready for checkout`);
        if (Cart.items.length) openCheckout();
        else { location.href = "collections.html"; }
        return;
      }
      if (t.closest("[data-apply-coupon]")) {
        const inp = $("[data-coupon-input]");
        activeCouponCode = (inp ? inp.value : "").trim().toUpperCase();
        updateCheckoutTotals();
        return;
      }

      const wish = t.closest("[data-wishlist]");
      if (wish) { e.preventDefault(); e.stopPropagation(); Recent.add(wish.dataset.wishlist); Wishlist.toggle(wish.dataset.wishlist); if ($("[data-profile-page]")) renderProfile(); return; }
      const wRemove = t.closest("[data-wish-remove]");
      if (wRemove) { Wishlist.remove(wRemove.dataset.wishRemove); if ($("[data-profile-page]")) renderProfile(); return; }
      const wToCart = t.closest("[data-wish-to-cart]");
      if (wToCart) {
        const id = wToCart.dataset.wishToCart;
        Cart.add(id);
        Wishlist.remove(id);
        if ($("[data-profile-page]")) renderProfile();
        return;
      }
      if (t.closest("[data-wishlist-move-all]")) {
        Wishlist.items.slice().forEach(id => Cart.add(id, null, true));
        Wishlist.items = [];
        Wishlist.save();
        if ($("[data-profile-page]")) renderProfile();
        openCartDrawer();
        toast("All wishlist items moved to cart");
        return;
      }
      const add = t.closest("[data-add]");
      if (add) { e.preventDefault(); e.stopPropagation(); Recent.add(add.dataset.add); Cart.add(add.dataset.add, add.dataset.size); return; }
      const buy = t.closest("[data-buy]");
      if (buy) {
        e.preventDefault();
        e.stopPropagation();
        const id = buy.dataset.buy;
        const p = PRODUCTS.find(x => x.id === id);
        if (!p) return;
        Recent.add(id);
        const size = buy.dataset.size || getDefaultCartSize(p);
        openCheckout([{ id, size, qty: 1 }]);
        return;
      }
      const q = t.closest("[data-qty]");
      if (q) { Cart.qty(Number(q.dataset.qty), Number(q.dataset.d)); return; }
      const r = t.closest("[data-remove]");
      if (r) { Cart.remove(Number(r.dataset.remove)); return; }
      const qv = t.closest("[data-quickview]");
      if (qv) { e.preventDefault(); closeProfileModal(); openQuickView(qv.dataset.quickview); }
    });

    async function sha256Text(str) {
      const bytes = new TextEncoder().encode(str);
      if (window.crypto && window.crypto.subtle) {
        const buf = await window.crypto.subtle.digest("SHA-256", bytes);
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
      }
      // Deterministic non-empty fallback for insecure file:// origins
      let h1 = 0x811c9dc5, h2 = 0x1000193;
      for (let i = 0; i < bytes.length; i++) {
        h1 = Math.imul(h1 ^ bytes[i], 0x01000193) >>> 0;
        h2 = Math.imul(h2 ^ (bytes[i] + i), 0x85ebca6b) >>> 0;
      }
      return h1.toString(16).padStart(8, "0") + h2.toString(16).padStart(8, "0");
    }

    const authErrEl = $("[data-auth-error]");
    const setAuthError = msg => {
      if (!authErrEl) return;
      authErrEl.textContent = msg || "";
      authErrEl.hidden = !msg;
    };

    document.addEventListener("click", e => {
      const pwt = e.target.closest("[data-pw-toggle]");
      if (!pwt) return;
      const inp = document.getElementById(pwt.dataset.pwToggle);
      if (!inp) return;
      const show = inp.type === "password";
      inp.type = show ? "text" : "password";
      pwt.innerHTML = show ? ICON.eyeOff : ICON.eye;
      pwt.setAttribute("aria-pressed", show ? "true" : "false");
      pwt.setAttribute("aria-label", show ? "Hide password" : "Show password");
    });

    const suPass = $("#su-pass");
    const suConfirm = $("#su-pass-confirm");
    const pwMeter = $("[data-pw-meter]");
    const updatePwMeter = () => {
      if (!suPass || !pwMeter) return;
      const v = suPass.value || "";
      const rules = {
        len: v.length >= 8 && v.length <= 128 && !/\s/.test(v),
        case: /[A-Z]/.test(v) && /[a-z]/.test(v),
        num: /\d/.test(v),
        sym: /[^A-Za-z0-9\s]/.test(v)
      };
      const score = Object.values(rules).filter(Boolean).length;
      pwMeter.dataset.score = v ? String(score) : "0";
      const labels = ["Required", "Weak", "Fair", "Good", "Strong"];
      const lbl = $("[data-pw-label]", pwMeter);
      if (lbl) lbl.textContent = v ? labels[score] : "Required";
      Object.keys(rules).forEach(k => {
        const el = $(`[data-pw-rule="${k}"]`, pwMeter);
        if (el) el.classList.toggle("is-ok", rules[k]);
      });
    };
    if (suPass) {
      suPass.addEventListener("input", () => {
        updatePwMeter();
        const f = suPass.closest(".field");
        if (f && f.classList.contains("has-error")) validateField(f);
        if (suConfirm && suConfirm.value) validateField(suConfirm.closest(".field"));
      });
    }
    if (suConfirm) {
      suConfirm.addEventListener("input", () => {
        const f = suConfirm.closest(".field");
        if (f && (f.classList.contains("has-error") || suConfirm.value.length >= (suPass ? suPass.value.length : 0))) {
          validateField(f);
        }
      });
    }
    $$("#authModal .field").forEach(f => {
      const inp = $("input", f);
      if (!inp) return;
      inp.addEventListener("blur", () => { if (inp.value) validateField(f); });
      inp.addEventListener("input", () => {
        setAuthError("");
        if (f.classList.contains("has-error")) validateField(f);
      });
    });

    const loginForm = $("[data-login-form]");
    if (loginForm) {
      loginForm.addEventListener("submit", async e => {
        e.preventDefault();
        setAuthError("");
        const ok = $$(".field", loginForm).map(validateField).every(Boolean);
        if (!ok) return;
        const contact = loginForm.contact.value.trim();
        const contactLow = contact.toLowerCase();
        const password = loginForm.password ? loginForm.password.value : "";

        try {
          const res = await fetch("/api/auth/login", {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: contactLow, password })
          });
          const ct = res.headers.get("content-type") || "";
          if (ct.includes("application/json")) {
            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
              setAuthError(data.error || "Invalid email or password.");
              return;
            }
            if (data.requiresOtp) {
              window.location.href = `admin.html?otp=1&email=${encodeURIComponent(data.maskedEmail || "")}`;
              return;
            }
            if (data.user && data.user.role === "admin") {
              window.location.href = "admin.html";
              return;
            }
            Account.save({ ...data.user, city: data.user.city || "", pin: data.user.pin || "", tier: "Member" });
            loginForm.reset();
            closeAuthModal();
            if (body.dataset.page !== "checkout") openProfileModal("info");
            toast(`Welcome back, ${data.user.name.split(" ")[0]}`);
            return;
          }
        } catch (_) {}

        // Static / Local storefront fallback
        if (contactLow === "pchinnakannunadarfirm@gmail.com") {
          const hex = await sha256Text("pcnf-admin-v1:" + password);
          if (hex === "28e5d3021ad1609dc1d483607a2d204d801d21a67269b3ad8df16e9904a6f81c") {
            try { sessionStorage.setItem("pcn-admin-session", "1"); } catch (_) {}
            window.location.href = "admin.html";
            return;
          }
          setAuthError("Incorrect password. Please try again.");
          return;
        }
        const existing = Account.getUsers().find(u => (u.email || "").toLowerCase() === contactLow || (u.phone || "").replace(/\s+/g, "") === contact.replace(/\s+/g, ""));
        if (!existing) {
          setAuthError("Account not found. Please sign up first.");
          return;
        }
        if (!existing.passwordHash) {
          Account.saveUsers(Account.getUsers().filter(u => u !== existing));
          setAuthError("This older local account has no password saved. Please sign up again.");
          return;
        }
        const enteredHash = await sha256Text("pcnf-user-v1:" + (existing.email || existing.phone || "").toLowerCase() + ":" + password);
        if (enteredHash !== existing.passwordHash) {
          setAuthError("Incorrect password. Please try again.");
          return;
        }
        const { passwordHash: _omit, ...safeUser } = existing;
        Account.save(safeUser);
        loginForm.reset();
        closeAuthModal();
        if (body.dataset.page !== "checkout") openProfileModal("info");
        toast(`Welcome back, ${safeUser.name.split(" ")[0]}`);
      });
    }

    const signupForm = $("[data-signup-form]");
    if (signupForm) {
      signupForm.addEventListener("submit", async e => {
        e.preventDefault();
        setAuthError("");
        const ok = $$(".field", signupForm).map(validateField).every(Boolean);
        if (!ok) return;
        const payload = {
          name: signupForm.name.value.trim(),
          phone: signupForm.phone.value.trim(),
          email: signupForm.email.value.trim().toLowerCase(),
          password: signupForm.password ? signupForm.password.value : ""
        };

        try {
          const res = await fetch("/api/auth/signup", {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          const ct = res.headers.get("content-type") || "";
          if (ct.includes("application/json")) {
            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
              setAuthError(data.error || "Unable to create account.");
              return;
            }
            Account.save({ ...data.user, city: data.user.city || "", pin: data.user.pin || "", tier: "Member" });
            signupForm.reset();
            updatePwMeter();
            closeAuthModal();
            if (body.dataset.page !== "checkout") openProfileModal("info");
            toast(`Account created. Welcome, ${data.user.name.split(" ")[0]}`);
            return;
          }
        } catch (_) {}

        // Static / Local storefront fallback
        const users = Account.getUsers();
        const dup = users.find(x => (x.email || "").toLowerCase() === payload.email);
        if (dup) {
          setAuthError("An account with this email already exists. Please log in instead.");
          return;
        }
        const passwordHash = await sha256Text("pcnf-user-v1:" + payload.email + ":" + payload.password);
        const user = {
          name: payload.name,
          phone: payload.phone,
          email: payload.email,
          address: "",
          city: "",
          pin: "",
          tier: "Member",
          created_at: new Date().toISOString()
        };
        users.push({ ...user, passwordHash });
        Account.saveUsers(users);
        Account.save(user);
        signupForm.reset();
        updatePwMeter();
        closeAuthModal();
        if (body.dataset.page !== "checkout") openProfileModal("info");
        toast(`Account created. Welcome, ${user.name.split(" ")[0]}`);
      });
    }

    const forgotForm = $("[data-forgot-form]");
    const resetForm = $("[data-reset-form]");
    const rsPass = $("#rs-pass");
    const rsConfirm = $("#rs-pass-confirm");
    const rsMeter = $("[data-rs-pw-meter]");
    const rsCode = $("#rs-code");
    const rsResendBtn = $("[data-rs-resend]");
    let resetEmail = "";
    let resendTimer = null;

    const setAuthInfo = msg => {
      const el = $("[data-auth-info]");
      if (!el) return;
      el.textContent = msg || "";
      el.hidden = !msg;
    };

    const updateResetPwMeter = () => {
      if (!rsPass || !rsMeter) return;
      const v = rsPass.value || "";
      const rules = {
        len: v.length >= 8 && v.length <= 128 && !/\s/.test(v),
        case: /[A-Z]/.test(v) && /[a-z]/.test(v),
        num: /\d/.test(v),
        sym: /[^A-Za-z0-9\s]/.test(v)
      };
      const score = Object.values(rules).filter(Boolean).length;
      rsMeter.dataset.score = v ? String(score) : "0";
      const lbl = $("[data-pw-label]", rsMeter);
      const labels = ["Required", "Weak", "Fair", "Almost there", "Strong"];
      if (lbl) lbl.textContent = v ? labels[score] : "Required";
      Object.entries(rules).forEach(([k, pass]) => {
        const chip = $(`[data-pw-rule="${k}"]`, rsMeter);
        if (chip) chip.classList.toggle("is-ok", pass);
      });
    };

    if (rsPass) {
      rsPass.addEventListener("input", () => {
        updateResetPwMeter();
        const f = rsPass.closest(".field");
        if (f && f.classList.contains("has-error")) validateField(f);
        if (rsConfirm && rsConfirm.value) validateField(rsConfirm.closest(".field"));
      });
    }
    if (rsConfirm) {
      rsConfirm.addEventListener("input", () => {
        const f = rsConfirm.closest(".field");
        if (f && (f.classList.contains("has-error") || rsConfirm.value.length >= (rsPass ? rsPass.value.length : 0))) {
          validateField(f);
        }
      });
    }
    if (rsCode) {
      rsCode.addEventListener("input", () => {
        rsCode.value = rsCode.value.replace(/\D/g, "").slice(0, 6);
      });
    }

    const startResendCooldown = (seconds = 60) => {
      if (!rsResendBtn) return;
      clearInterval(resendTimer);
      let left = seconds;
      const paint = () => {
        rsResendBtn.disabled = left > 0;
        rsResendBtn.textContent = left > 0 ? `Resend code (${left}s)` : "Resend code";
      };
      paint();
      resendTimer = setInterval(() => {
        left -= 1;
        if (left <= 0) { clearInterval(resendTimer); left = 0; }
        paint();
      }, 1000);
    };

    const requestResetCode = async email => {
      setAuthError("");
      setAuthInfo("");
      if (location.protocol === "file:") {
        setAuthError("Email verification requires the live website or local Node server (http://localhost:3000). It cannot run from a file:// tab.");
        return false;
      }
      try {
        const res = await fetch("/api/auth/forgot-password", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          if (data.retryAfter) startResendCooldown(data.retryAfter);
          const fallback = (res.status === 404 || res.status === 405)
            ? "Backend API not reachable here. Open the site on http://localhost:3000 or the live Vercel URL."
            : "Unable to send verification code right now. Please try again.";
          setAuthError(data.error || fallback);
          return false;
        }
        resetEmail = email;
        const emailLabel = $("[data-rs-email-label]");
        if (emailLabel) emailLabel.textContent = email;
        setAuthTab("reset");
        setAuthInfo(
          data.devConsole
            ? "Verification code generated (check server console in local development mode). Enter the 6-digit code below."
            : (data.message || "A 6-digit verification code has been sent to your email.")
        );
        startResendCooldown(60);
        if (rsCode) rsCode.focus();
        return true;
      } catch (_) {
        setAuthError("Password reset requires the live server connection. Please try again online or call +91 82488 93174.");
        return false;
      }
    };

    if (forgotForm) {
      forgotForm.addEventListener("submit", async e => {
        e.preventDefault();
        setAuthError("");
        const ok = $$(".field", forgotForm).map(validateField).every(Boolean);
        if (!ok) return;
        const btn = $("[data-fg-submit]", forgotForm);
        const orig = btn ? btn.innerHTML : "";
        if (btn) { btn.disabled = true; btn.textContent = "Sending code..."; }
        await requestResetCode(forgotForm.email.value.trim().toLowerCase());
        if (btn) { btn.disabled = false; btn.innerHTML = orig; }
      });
    }

    if (rsResendBtn) {
      rsResendBtn.addEventListener("click", async () => {
        if (!resetEmail || rsResendBtn.disabled) return;
        rsResendBtn.disabled = true;
        rsResendBtn.textContent = "Sending...";
        await requestResetCode(resetEmail);
      });
    }

    if (resetForm) {
      resetForm.addEventListener("submit", async e => {
        e.preventDefault();
        setAuthError("");
        const ok = $$(".field", resetForm).map(validateField).every(Boolean);
        if (!ok) return;
        const code = (resetForm.code ? resetForm.code.value : "").replace(/\D/g, "");
        if (code.length !== 6) {
          setAuthError("Please enter the 6-digit verification code sent to your email.");
          return;
        }
        const btn = $("[data-rs-submit]", resetForm);
        const orig = btn ? btn.innerHTML : "";
        if (btn) { btn.disabled = true; btn.textContent = "Verifying..."; }
        try {
          const res = await fetch("/api/auth/reset-password", {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: resetEmail,
              code,
              newPassword: resetForm.password.value
            })
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) {
            setAuthError(data.error || "Unable to reset password.");
            if (btn) { btn.disabled = false; btn.innerHTML = orig; }
            return;
          }
          resetForm.reset();
          updateResetPwMeter();
          if (forgotForm) forgotForm.reset();
          clearInterval(resendTimer);
          const liId = $("#li-id");
          if (liId && resetEmail) liId.value = resetEmail;
          setAuthTab("login");
          setAuthInfo("Password updated. Log in with your new password.");
          toast("Password reset successfully");
        } catch (_) {
          setAuthError("Unable to reach the server. Please check your connection and try again.");
        } finally {
          if (btn) { btn.disabled = false; btn.innerHTML = orig; }
        }
      });
    }

    const profForm = $("[data-profile-form]");
    if (profForm) {
      profForm.addEventListener("submit", async e => {
        e.preventDefault();
        const ok = $$(".field", profForm).map(validateField).every(Boolean);
        if (!ok || !Account.user) return;
        const nextData = {
          name: profForm.name.value.trim(),
          phone: profForm.phone.value.trim(),
          email: profForm.email.value.trim(),
          address: profForm.address.value.trim(),
          city: profForm.city.value.trim(),
          pin: profForm.pin.value.trim()
        };
        try {
          const res = await fetch("/api/auth/me", {
            method: "PUT",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(nextData)
          });
          const ct = res.headers.get("content-type") || "";
          if (ct.includes("application/json")) {
            const data = await res.json().catch(() => ({}));
            if (!res.ok) { toast(data.error || "Unable to save profile"); return; }
            Account.save({ ...Account.user, ...data.user });
            renderProfile();
            toast("Profile details saved");
            return;
          }
        } catch (_) {}
        Account.save({ ...Account.user, ...nextData });
        renderProfile();
        toast("Profile details saved");
      });
    }

    const changePwForm = $("[data-change-pw-form]");
    if (changePwForm) {
      const pwErr = $("[data-pw-change-error]");
      const setPwErr = msg => { if (!pwErr) return; pwErr.textContent = msg || ""; pwErr.hidden = !msg; };
      $$(".field", changePwForm).forEach(f => {
        const inp = $("input", f);
        if (inp) {
          inp.addEventListener("blur", () => { if (inp.value) validateField(f); });
          inp.addEventListener("input", () => { setPwErr(""); if (f.classList.contains("has-error")) validateField(f); });
        }
      });
      changePwForm.addEventListener("submit", async e => {
        e.preventDefault();
        setPwErr("");
        if (!Account.user) return;
        const ok = $$(".field", changePwForm).map(validateField).every(Boolean);
        if (!ok) return;
        const currentPassword = changePwForm.currentPassword.value;
        const newPassword = changePwForm.newPassword.value;
        try {
          const res = await fetch("/api/auth/change-password", {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ currentPassword, newPassword })
          });
          const ct = res.headers.get("content-type") || "";
          if (ct.includes("application/json")) {
            const data = await res.json().catch(() => ({}));
            if (!res.ok) { setPwErr(data.error || "Unable to update password"); return; }
            changePwForm.reset();
            toast("Password updated successfully");
            return;
          }
        } catch (_) {}

        // Offline local fallback
        const users = Account.getUsers();
        const key = (Account.user.email || Account.user.phone || "").toLowerCase();
        const idx = users.findIndex(u => (u.email || "").toLowerCase() === key || (u.phone || "").toLowerCase() === key);
        if (idx < 0 || !users[idx].passwordHash) {
          setPwErr("Unable to verify current password offline.");
          return;
        }
        const curHash = await sha256Text("pcnf-user-v1:" + key + ":" + currentPassword);
        if (curHash !== users[idx].passwordHash) {
          setPwErr("Current password is incorrect.");
          return;
        }
        users[idx].passwordHash = await sha256Text("pcnf-user-v1:" + key + ":" + newPassword);
        Account.saveUsers(users);
        changePwForm.reset();
        toast("Password updated successfully");
      });
    }

    const coForm = $("[data-checkout-form]");
    if (coForm) {
      $$(".field", coForm).forEach(f => {
        const i = $("input, select, textarea", f);
        if (i) i.addEventListener("blur", () => { if (i.value) validateField(f); });
        if (i) i.addEventListener("input", () => { if (f.classList.contains("has-error")) validateField(f); });
      });
      coForm.addEventListener("submit", e => {
        e.preventDefault();
        const ok = $$(".field", coForm).map(validateField).every(Boolean);
        if (!ok) { const first = $(".has-error input", coForm); if (first) first.focus(); return; }
        const data = Object.fromEntries(new FormData(coForm).entries());
        const orderId = "PCN-" + Math.floor(100000 + Math.random() * 900000);
        const totals = updateCheckoutTotals();
        const finalTotal = Math.max(0, totals.sum - totals.discount);
        const lines = checkoutItems.map((it, k) => {
          const p = PRODUCTS.find(x => x.id === it.id) || { name: it.id, brand: "", price: 0 };
          return `${k + 1}. ${p.name} (${p.brand}), Size: ${it.size}, Qty: ${it.qty} . ${fmtPrice((p.price || 0) * it.qty)}`;
        });
        const waMsg = `Hello ${SITE.name}, my order ${orderId} has been placed.\n\nItems:\n${lines.join("\n")}${totals.coupon ? `\nCoupon: ${totals.coupon} (-${fmtPrice(totals.discount)})` : ""}\nTotal: ${fmtPrice(finalTotal)}\nPayment: ${data.payment}\n\nDelivery to:\n${data.name}\n${data.phone}\n${data.address}, ${data.city} ${data.pin}`;
        try {
          const orders = JSON.parse(localStorage.getItem("pcn-orders") || "[]");
          orders.push({ orderId, status: "Confirmed", items: checkoutItems, total: finalTotal, discount: totals.discount, coupon: totals.coupon, customer: data, at: new Date().toISOString() });
          localStorage.setItem("pcn-orders", JSON.stringify(orders.slice(-20)));
        } catch (err) {}
        if (checkoutFromCart) Cart.clear();
        activeCouponCode = "";
        const m = $("#checkoutModal");
        $("[data-co-form-wrap]", m).hidden = true;
        $("[data-co-aside]", m).hidden = true;
        const done = $("[data-co-done]", m);
        done.hidden = false;
        $("[data-co-order-id]", m).textContent = `Order #${orderId}`;
        $("[data-co-done-name]", m).textContent = data.name.split(" ")[0];
        $("[data-co-wa]", m).setAttribute("href", waLink(waMsg));
        coForm.reset();
      });
    }

    document.addEventListener("keydown", e => {
      if (e.key !== "Escape") return;
      const cd = $("#cartDrawer"), wd = $("#wishlistDrawer"), qv = $("#quickView"), am = $("#authModal"), ns = $("#navSearch");
      if ((cd && cd.classList.contains("is-open")) || (wd && wd.classList.contains("is-open"))) closeDrawers();
      if (qv && qv.classList.contains("is-open")) closeQuickView();
      if (am && am.classList.contains("is-open")) closeAuthModal();
      if (ns && ns.classList.contains("is-open")) { const c = $("[data-close-search]", ns); if (c) c.click(); }
      if (body.classList.contains("menu-open")) { const mt = $(".menu-toggle"); if (mt) mt.click(); }
    });
    window.addEventListener("storage", e => {
      if (e.key === Cart.key) { Cart.load(); Cart.render(); }
      if (e.key === Wishlist.key) { Wishlist.load(); Wishlist.render(); if ($("[data-profile-page]")) renderProfile(); }
      if (e.key === Account.key || e.key === "pcn-orders" || e.key === Recent.key) { Account.load(); Recent.load(); Account.syncHeader(); if ($("[data-profile-page]")) renderProfile(); }
    });
  }

  /* ------------------------------------------------------------------
     Quick view
     ------------------------------------------------------------------ */
  let lastFocus = null;
  function openQuickView(id) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    Recent.add(id);
    const m = $("#quickView");
    lastFocus = document.activeElement;
    const imgEl = $("[data-qv-img]", m);
    const priceEl = $("[data-qv-price]", m);
    const qvTax = $(".qv-tax", m);
    const summaryEl = $("[data-qv-summary]", m);
    const specsEl = $("[data-qv-specs]", m);
    const vBlock = $("[data-qv-variants-block]", m);
    const vLabel = $("[data-qv-variant-label]", m);
    const vWrap = $("[data-qv-variants]", m);
    const sBlock = $("[data-qv-sizes-block]", m);
    const sWrap = $("[data-qv-sizes]", m);
    const qvAdd = $("[data-qv-add]", m);
    const qvBuy = $("[data-qv-buy]", m);

    $("[data-qv-brand]", m).textContent = `${p.brand} . ${(CATEGORIES.find(c => c.id === p.category) || {}).label || ""}`;
    $("[data-qv-name]", m).textContent = p.name;

    const stock = getStock(p);
    const stockNote = stock === 0 ? "Out of stock" : stock <= 3 ? `Only ${stock} left in showroom` : "In stock . Ready for delivery";
    const escAttr = (v) => String(v || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    const formatSizeBtn = (s) => {
      const match = String(s).match(/^(.+?)\s*\(([^)]+)\)$/);
      if (match) return `<span>${escAttr(match[1])}</span><small>${escAttr(match[2])}</small>`;
      return `<span>${escAttr(s)}</span>`;
    };

    const variants = getVariants(p);
    const showSizeRow = !variants || !p.singleDimension;
    const sizes = Array.isArray(p.sizes) && p.sizes.length ? p.sizes : ["Standard"];

    let activeVariantIdx = 0;
    if (variants) {
      const matchIdx = variants.findIndex(v => Number(v.price) > 0 && Number(v.price) === Number(p.price));
      if (matchIdx >= 0) activeVariantIdx = matchIdx;
    }
    let chosenSize = sizes[0];

    const getSelectionLabel = () => {
      if (variants) {
        const v = variants[activeVariantIdx] || variants[0];
        return showSizeRow ? `${v.label} - ${chosenSize}` : v.label;
      }
      return chosenSize;
    };

    imgEl.src = p.image;
    imgEl.alt = p.name;

    const syncSelectedView = () => {
      const activeVar = variants ? (variants[activeVariantIdx] || variants[0]) : null;
      const activePrice = activeVar ? (Number(activeVar.price) || 0) : (Number(p.price) || 0);
      const priced = activePrice > 0;
      const activeSummary = (activeVar && activeVar.summary) || p.summary;
      const activeSpecs = (activeVar && activeVar.specs && Object.keys(activeVar.specs).length) ? activeVar.specs : (p.specs || {});

      priceEl.innerHTML = `${fmtProductPrice(activePrice)} <span class="stock-tag ${stock === 0 ? "is-out" : stock <= 3 ? "is-low" : "is-in"}" style="margin-left:10px;vertical-align:middle">${stockNote}</span>`;
      if (qvTax) {
        qvTax.hidden = !priced;
        if (priced) qvTax.textContent = "Inclusive of all taxes";
      }
      summaryEl.textContent = activeSummary;
      specsEl.innerHTML = Object.entries(activeSpecs)
        .filter(([k]) => !String(k).startsWith("_") && k !== "cod_enabled")
        .map(([k, v]) => `<li><span>${esc(k)}</span><span>${esc(v)}</span></li>`)
        .join("");

      const selection = getSelectionLabel();
      const qvGrid = qvAdd ? qvAdd.closest(".qv-actions-grid") : null;
      if (qvGrid) qvGrid.classList.remove("is-single");
      qvAdd.hidden = false;
      qvAdd.disabled = stock === 0;
      qvBuy.disabled = stock === 0;
      qvAdd.textContent = stock === 0 ? "Out of Stock" : "Add to Cart";
      qvBuy.textContent = "Buy Now";
      qvAdd.onclick = () => { Cart.add(p.id, selection); closeQuickView(); };
      qvBuy.onclick = () => { if (stock > 0) openCheckout([{ id: p.id, size: selection, qty: 1 }]); };
    };

    if (variants && vBlock && vWrap) {
      vBlock.hidden = false;
      if (vLabel) vLabel.textContent = p.variantLabel || "Select variation";
      const showChipPrices = new Set(variants.map(v => Number(v.price) || 0)).size > 1;
      vWrap.innerHTML = variants.map((v, idx) => {
        const sub = showChipPrices ? `<small>${Number(v.price) > 0 ? fmtPrice(v.price) : "Enquire"}</small>` : "";
        return `<button type="button" class="size-opt${idx === activeVariantIdx ? " is-active" : ""}" data-variant-idx="${idx}"><span>${escAttr(v.label)}</span>${sub}</button>`;
      }).join("");
      vWrap.onclick = e => {
        const b = e.target.closest("[data-variant-idx]");
        if (!b) return;
        $$("[data-variant-idx]", vWrap).forEach(x => x.classList.remove("is-active"));
        b.classList.add("is-active");
        activeVariantIdx = Number(b.dataset.variantIdx) || 0;
        syncSelectedView();
      };
    } else if (vBlock) {
      vBlock.hidden = true;
      if (vWrap) vWrap.innerHTML = "";
    }

    if (showSizeRow) {
      if (sBlock) sBlock.hidden = false;
      sWrap.innerHTML = sizes.map((s, k) => `<button type="button" class="size-opt${k === 0 ? " is-active" : ""}" data-size="${escAttr(s)}">${formatSizeBtn(s)}</button>`).join("");
      sWrap.onclick = e => {
        const b = e.target.closest(".size-opt"); if (!b) return;
        $$(".size-opt", sWrap).forEach(x => x.classList.remove("is-active"));
        b.classList.add("is-active"); chosenSize = b.dataset.size;
        syncSelectedView();
      };
    } else if (sBlock) {
      sBlock.hidden = true;
      sWrap.innerHTML = "";
    }

    syncSelectedView();

    const wishBtn = $("[data-qv-wish]", m);
    const syncWish = () => {
      const inW = Wishlist.has(p.id);
      wishBtn.textContent = inW ? "Saved in Wishlist" : "Add to Wishlist";
    };
    syncWish();
    wishBtn.onclick = () => { Wishlist.toggle(p.id); syncWish(); };
    m.classList.add("is-open"); m.setAttribute("aria-hidden", "false"); body.classList.add("is-locked");
    setTimeout(() => $(".modal-close", m).focus(), 50);
  }
  function closeQuickView() {
    const m = $("#quickView");
    m.classList.remove("is-open"); m.setAttribute("aria-hidden", "true"); body.classList.remove("is-locked");
    if (lastFocus) lastFocus.focus();
  }
  function quickViewEvents() {
    $$("[data-close-modal]").forEach(b => b.addEventListener("click", closeQuickView));
  }

  /* ------------------------------------------------------------------
     Product cards
     ------------------------------------------------------------------ */
  function productCard(p, k) {
    const cat = CATEGORIES.find(c => c.id === p.category) || {};
    const wished = Wishlist.has(p.id);
    const stock = getStock(p);
    const oos = stock === 0;
    const variants = getVariants(p);
    const priced = Number(p.price) > 0;
    const priceRange = hasPriceRange(p);
    const badgeLabel = oos ? "Out of Stock" : (stock <= 3 ? `Only ${stock} Left` : p.badge);
    let actionHtml;
    if (variants) {
      actionHtml = `<button type="button" data-quickview="${esc(p.id)}"${oos ? " disabled" : ""}>${oos ? "Out of Stock" : "Add to Cart"}</button>
          <button type="button" class="buy-btn" data-quickview="${esc(p.id)}"${oos ? " disabled" : ""}>Buy Now</button>`;
    } else {
      actionHtml = `<button type="button" data-add="${esc(p.id)}"${oos ? " disabled" : ""}>${oos ? "Out of Stock" : "Add to Cart"}</button>
          <button type="button" class="buy-btn" data-buy="${esc(p.id)}"${oos ? " disabled" : ""}>Buy Now</button>`;
    }
    const priceHtml = priced && priceRange ? `<small>From</small>${fmtPrice(p.price)}` : fmtProductPrice(p.price);
    const variantWords = variants ? " " + variants.map(v => v.label.toLowerCase()).join(" ") : "";
    return `<article class="product reveal" data-delay="${(k % 3) + 1}" data-cat="${esc(p.category)}" data-brand="${esc(p.brand)}" data-name="${esc(p.name.toLowerCase())} ${esc(p.brand.toLowerCase())} ${esc(cat.label ? cat.label.toLowerCase() : "")}${esc(variantWords)}">
      <div class="product-media" data-quickview="${esc(p.id)}" data-cursor="view" role="button" tabindex="0" aria-label="View details for ${esc(p.name)}">
        ${badgeLabel ? `<span class="product-badge">${esc(badgeLabel)}</span>` : ""}
        <button class="wishlist-btn${wished ? " is-active" : ""}" type="button" data-wishlist="${esc(p.id)}" aria-label="Save ${esc(p.name)} to wishlist" aria-pressed="${wished}">${ICON.heart}</button>
        <img src="${esc(p.image)}" alt="${esc(p.name)} by ${esc(p.brand)}" width="800" height="1000" loading="lazy" decoding="async">
        <div class="product-actions">
          ${actionHtml}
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
  window.productCard = productCard;

  function featuredProducts() {
    const wrap = $("[data-featured]");
    if (!wrap) return;
    if (wrap.dataset.ssr === "1" && wrap.children.length) {
      delete wrap.dataset.ssr;
      return;
    }
    const list = PRODUCTS.filter(p => p.featured).sort((a, b) => a.featured - b.featured).slice(0, Number(wrap.dataset.featured) || 6);
    wrap.innerHTML = list.map(productCard).join("");
  }

  /* Navbar live search */
  function homeSearch() {
    const sheet = $("#navSearch");
    const form = $("[data-home-search]", sheet || document);
    if (!sheet || !form) return;
    const input = $("[data-home-search-input]", form);
    const clearBtn = $("[data-home-search-clear]", form);
    const panel = $("[data-home-search-panel]", form);
    const trigger = $("[data-open-search]");
    const trending = ["Lockers", "Bags", "Mattress", "Cot", "Wardrobe", "Sofa", "Office", "Essentials"];

    const open = () => {
      closeDrawers();
      closeAuthModal();
      closeProfileModal();
      sheet.classList.add("is-open");
      sheet.setAttribute("aria-hidden", "false");
      if (trigger) trigger.setAttribute("aria-expanded", "true");
      $("#siteHeader").classList.remove("is-hidden");
      render();
      setTimeout(() => input.focus(), 40);
    };
    const close = () => {
      sheet.classList.remove("is-open");
      sheet.setAttribute("aria-hidden", "true");
      if (trigger) trigger.setAttribute("aria-expanded", "false");
    };
    const render = () => {
      const q = input.value.trim();
      clearBtn.hidden = !q;
      if (!q) {
        panel.innerHTML = `<div class="hs-label">Popular Searches</div><div class="hs-chips">${
          trending.map(t => `<button type="button" class="hs-chip" data-hs-term="${t}">${t}</button>`).join("")
        }</div>`;
        panel.hidden = false;
        return;
      }
      const matches = PRODUCTS
        .map(p => ({ p, score: fuzzyScoreProduct(p, q) }))
        .filter(x => x.score > 0)
        .sort((a, b) => b.score - a.score || (a.p.featured || 99) - (b.p.featured || 99))
        .map(x => x.p);
      if (!matches.length) {
        panel.innerHTML = `<div class="hs-empty">No pieces matched "${esc(q)}". Try searching for Sleepwell, Sofa, Bed or Almirah.</div>`;
      } else {
        const top = matches.slice(0, 6);
        panel.innerHTML = `<div class="hs-label">${matches.length} ${matches.length === 1 ? "Match" : "Matches"}</div>` +
          top.map(p => {
            const vars = getVariants(p);
            const priceLabel = Number(p.price) > 0 && hasPriceRange(p) ? `From ${fmtPrice(p.price)}` : fmtProductPrice(p.price);
            const cta = vars
              ? `<button type="button" class="hs-buy" data-quickview="${esc(p.id)}">Options</button>`
              : `<button type="button" class="hs-buy" data-buy="${esc(p.id)}">Buy</button>`;
            return `<div class="hs-item">
            <img src="${esc(p.image)}" alt="${esc(p.name)}" data-quickview="${esc(p.id)}" loading="lazy" decoding="async">
            <div class="hs-item-info" data-quickview="${esc(p.id)}">
              <strong>${esc(p.name)}</strong>
              <small>${esc(p.brand)}${vars ? ` . ${vars.length} variations` : ""}</small>
            </div>
            <div class="hs-item-right">
              <span class="hs-price">${priceLabel}</span>
              ${cta}
            </div>
          </div>`;
          }).join("") +
          `<a class="hs-all" href="${buildSearchUrl(q)}">View all ${matches.length} results in Collections <span>&rarr;</span></a>`;
      }
      panel.hidden = false;
    };

    let deb;
    document.addEventListener("click", e => {
      if (e.target.closest("[data-open-search]")) {
        if (sheet.classList.contains("is-open")) close(); else open();
        return;
      }
      if (e.target.closest("[data-close-search]")) { close(); return; }
    });
    input.addEventListener("input", () => { clearTimeout(deb); deb = setTimeout(render, 90); });
    clearBtn.addEventListener("click", () => { input.value = ""; input.focus(); render(); });
    panel.addEventListener("click", e => {
      const chip = e.target.closest("[data-hs-term]");
      if (chip) { input.value = chip.dataset.hsTerm; input.focus(); render(); return; }
      if (e.target.closest("[data-quickview]")) close();
    });
    form.addEventListener("submit", e => {
      e.preventDefault();
      const q = input.value.trim();
      location.href = buildSearchUrl(q);
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && sheet.classList.contains("is-open")) close();
      if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName))) {
        e.preventDefault();
        open();
      }
    });
  }

  /* Collections page */
  function collectionsPage() {
    const grid = $("[data-products]");
    if (!grid) return;
    const params = new URLSearchParams(location.search);
    let initCat = params.get("cat") || "all";
    let initQ = (params.get("q") || "").trim();
    if (initCat === "all" && initQ) {
      const resolved = resolveCategorySearch(initQ);
      if (resolved.cat) {
        initCat = resolved.cat;
        initQ = resolved.q;
        const u = new URL(location.href);
        u.searchParams.set("cat", initCat);
        if (initQ) u.searchParams.set("q", initQ);
        else u.searchParams.delete("q");
        history.replaceState(null, "", u);
      }
    }
    let state = { cat: initCat, brand: params.get("brand") || "all", q: initQ, sort: "featured" };
    const chips = $("[data-cat-chips]");
    const brandSel = $("[data-brand-select]");
    chips.innerHTML = [`<button class="chip" type="button" data-cat="all">All</button>`]
      .concat(CATEGORIES.map(c => `<button class="chip" type="button" data-cat="${c.id}">${c.label}</button>`)).join("");

    const syncBrandOptions = () => {
      if (!brandSel) return;
      const pool = state.cat === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === state.cat);
      const brands = [];
      pool.forEach(p => {
        const b = String(p.brand || "").trim();
        if (b && !brands.includes(b)) brands.push(b);
      });
      if (state.brand !== "all" && !brands.includes(state.brand)) {
        state.brand = "all";
        const u = new URL(location.href);
        if (u.searchParams.has("brand")) {
          u.searchParams.delete("brand");
          history.replaceState(null, "", u);
        }
      }
      brandSel.innerHTML = `<option value="all">All brands</option>` +
        brands.map(b => `<option value="${esc(b)}">${esc(b)}</option>`).join("");
      brandSel.value = state.brand;
    };

    const PAGE_SIZE = 36;
    let currentPage = Math.max(1, parseInt(params.get("page") || "1", 10) || 1);
    let paginationWrap = $("[data-load-more-wrap]");
    if (!paginationWrap) {
      paginationWrap = document.createElement("nav");
      paginationWrap.setAttribute("data-load-more-wrap", "");
      paginationWrap.setAttribute("aria-label", "Product pages");
      paginationWrap.className = "catalog-pagination";
      grid.parentNode.appendChild(paginationWrap);
    }

    const syncPageUrl = () => {
      const u = new URL(location.href);
      if (currentPage <= 1) u.searchParams.delete("page");
      else u.searchParams.set("page", String(currentPage));
      history.replaceState(null, "", u);
    };

    const buildPageList = (curr, total) => {
      if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
      const pages = [1];
      const left = Math.max(2, curr - 1);
      const right = Math.min(total - 1, curr + 1);
      if (left > 2) pages.push("...");
      for (let p = left; p <= right; p++) pages.push(p);
      if (right < total - 1) pages.push("...");
      pages.push(total);
      return pages;
    };

    const draw = (resetPage = true) => {
      if (resetPage) {
        currentPage = 1;
        syncPageUrl();
      }
      syncBrandOptions();
      let list = PRODUCTS.slice();
      if (state.cat !== "all") list = list.filter(p => p.category === state.cat);
      if (state.brand !== "all") list = list.filter(p => p.brand === state.brand);
      let scores = null;
      if (state.q) {
        scores = new Map();
        list = list.filter(p => {
          const sc = fuzzyScoreProduct(p, state.q);
          if (sc > 0) {
            scores.set(p.id, sc);
            return true;
          }
          return false;
        });
      }
      if (state.sort === "az") list.sort((a, b) => a.name.localeCompare(b.name));
      else if (state.sort === "za") list.sort((a, b) => b.name.localeCompare(a.name));
      else if (state.sort === "price-asc") {
        list.sort((a, b) => {
          const pa = Number(a.price) > 0 ? Number(a.price) : Infinity;
          const pb = Number(b.price) > 0 ? Number(b.price) : Infinity;
          return pa - pb || a.name.localeCompare(b.name);
        });
      } else if (state.sort === "price-desc") {
        list.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0) || a.name.localeCompare(b.name));
      } else if (scores) {
        list.sort((a, b) => (scores.get(b.id) || 0) - (scores.get(a.id) || 0) || (a.featured || 99) - (b.featured || 99));
      } else {
        list.sort((a, b) => (a.featured || 99) - (b.featured || 99) || (Number(b.price) > 0 ? 1 : 0) - (Number(a.price) > 0 ? 1 : 0));
      }
      const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
      if (currentPage > totalPages) currentPage = totalPages;
      const startIdx = (currentPage - 1) * PAGE_SIZE;
      const shown = list.slice(startIdx, startIdx + PAGE_SIZE);
      grid.innerHTML = shown.length ? shown.map(productCard).join("") :
        `<div class="no-results"><p class="serif">Nothing matches that search yet.</p><p class="muted mt-1">Our showroom holds far more than we can show online. Ask us directly.</p><a class="btn mt-3" href="${waLink("Hello, I am looking for a specific product. Can you help?")}" target="_blank" rel="noopener">Ask on WhatsApp ${ICON.arrow}</a></div>`;
      if (totalPages > 1) {
        const pagesHtml = buildPageList(currentPage, totalPages).map(item => {
          if (item === "...") return `<span class="page-ellipsis" aria-hidden="true">...</span>`;
          const active = item === currentPage;
          return `<button type="button" class="page-btn${active ? " is-active" : ""}" data-page="${item}"${active ? ' aria-current="page"' : ""}>${item}</button>`;
        }).join("");
        paginationWrap.hidden = false;
        paginationWrap.innerHTML = `
          <p class="small muted">Showing ${startIdx + 1}-${startIdx + shown.length} of ${list.length} products (Page ${currentPage} of ${totalPages})</p>
          <div class="pagination-bar">
            <button type="button" class="page-btn is-nav" data-page="${currentPage - 1}"${currentPage <= 1 ? " disabled" : ""} aria-label="Previous page">&larr; Back</button>
            ${pagesHtml}
            <button type="button" class="page-btn is-nav" data-page="${currentPage + 1}"${currentPage >= totalPages ? " disabled" : ""} aria-label="Next page">Next &rarr;</button>
          </div>`;
      } else if (list.length > 0) {
        paginationWrap.hidden = false;
        paginationWrap.innerHTML = `<p class="small muted">Showing all ${list.length} products</p>`;
      } else {
        paginationWrap.hidden = true;
        paginationWrap.innerHTML = "";
      }
      $$(".chip", chips).forEach(c => c.classList.toggle("is-active", c.dataset.cat === state.cat));
      Cart.render();
      Wishlist.render();
      requestAnimationFrame(() => $$(".product.reveal", grid).forEach((el, k) => setTimeout(() => el.classList.add("is-in"), Math.min(k, 12) * 30)));
      const title = $("[data-cat-title]");
      const c = CATEGORIES.find(x => x.id === state.cat);
      if (title) {
        title.innerHTML = c ? `${c.label.replace(" and ", " <em>and</em> ")}` : "The full <em>collection</em>";
      }
      const crumb = $("[data-collections-crumb]");
      if (crumb) {
        const subLabel = c ? c.label : (state.brand && state.brand !== "all" ? state.brand : "");
        crumb.innerHTML = subLabel
          ? `<a href="index.html">Home</a><span aria-hidden="true">/</span><a href="collections.html">Collections</a><span aria-hidden="true">/</span><span aria-current="page">${esc(subLabel)}</span>`
          : `<a href="index.html">Home</a><span aria-hidden="true">/</span><span aria-current="page">Collections</span>`;
      }
    };
    paginationWrap.addEventListener("click", e => {
      const btn = e.target.closest("[data-page]");
      if (!btn || btn.disabled) return;
      const target = parseInt(btn.dataset.page, 10);
      if (!target || target === currentPage) return;
      currentPage = target;
      syncPageUrl();
      draw(false);
      const anchor = $(".shop-toolbar") || grid;
      if (anchor) anchor.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
    chips.addEventListener("click", e => {
      const c = e.target.closest(".chip"); if (!c) return;
      state.cat = c.dataset.cat;
      const u = new URL(location.href);
      if (state.cat === "all") u.searchParams.delete("cat"); else u.searchParams.set("cat", state.cat);
      history.replaceState(null, "", u);
      draw(true);
    });
    if (brandSel) {
      syncBrandOptions();
      brandSel.addEventListener("change", () => { state.brand = brandSel.value; draw(true); });
    }
    $("[data-sort]").addEventListener("change", e => { state.sort = e.target.value; draw(true); });
    let deb;
    const searchEl = $("[data-search]");
    if (searchEl) {
      if (state.q) searchEl.value = state.q;
      searchEl.addEventListener("input", e => { clearTimeout(deb); deb = setTimeout(() => { state.q = e.target.value.trim(); draw(true); }, 180); });
    }
    if (grid.dataset.ssr === "1" && grid.children.length) {
      delete grid.dataset.ssr;
      draw(false);
    } else {
      draw(false);
    }
    grid.addEventListener("keydown", e => {
      if ((e.key === "Enter" || e.key === " ") && e.target.matches(".product-media")) { e.preventDefault(); openQuickView(e.target.dataset.quickview); }
    });
  }

  /* ------------------------------------------------------------------
     Sleep finder
     ------------------------------------------------------------------ */
  function sleepFinder() {
    const root = $("[data-finder]");
    if (!root) return;
    const steps = $$(".finder-step", root);
    const prog = $(".finder-progress", root);
    const back = $("[data-finder-back]", root);
    const next = $("[data-finder-next]", root);
    const answers = {};
    let i = 0;
    const questionSteps = steps.filter(s => s.dataset.q);
    prog.innerHTML = steps.map((st, k) => {
      const isRes = st.dataset.result !== undefined;
      const label = isRes ? "Match" : String(k + 1).padStart(2, "0");
      const aria = isRes ? "View recommendation" : `Go to Question ${k + 1}`;
      return `<button type="button" class="finder-prog-step" data-finder-step="${k}" aria-label="${aria}"><span>${label}</span><i></i></button>`;
    }).join("");
    const progBtns = $$("[data-finder-step]", prog);
    const asideImgs = $$(".finder-aside img");

    const allAnswered = () => questionSteps.every(st => Boolean(answers[st.dataset.q]));

    const syncProgress = () => {
      const readyForResult = allAnswered();
      progBtns.forEach((btn, k) => {
        const st = steps[k];
        const isRes = st.dataset.result !== undefined;
        const answered = isRes ? (readyForResult && i === k) : Boolean(answers[st.dataset.q]);
        const locked = isRes && !readyForResult;
        btn.classList.toggle("is-done", answered || k < i);
        btn.classList.toggle("is-current", k === i);
        btn.classList.toggle("is-locked", locked);
        btn.disabled = locked;
        btn.setAttribute("aria-current", k === i ? "step" : "false");
      });
    };

    const show = (n, scroll = true) => {
      steps[i].classList.remove("is-active");
      i = n;
      steps[i].classList.add("is-active");
      const isResult = steps[i].dataset.result !== undefined;
      back.disabled = i === 0;
      next.style.display = isResult ? "none" : "";
      next.disabled = !isResult && !answers[steps[i].dataset.q];
      next.innerHTML = i === steps.length - 2 ? `See my match ${ICON.arrow}` : `Next ${ICON.arrow}`;
      syncProgress();
      asideImgs.forEach((im, k) => (im.style.opacity = k === Math.min(i, asideImgs.length - 1) ? ".75" : "0"));
      if (isResult) renderResult();
      if (scroll) root.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    };

    prog.addEventListener("click", e => {
      const btn = e.target.closest("[data-finder-step]");
      if (!btn || btn.disabled) return;
      const target = Number(btn.dataset.finderStep);
      if (Number.isNaN(target) || target === i) return;
      if (steps[target].dataset.result !== undefined && !allAnswered()) {
        toast("Please answer all 5 questions to see your match");
        return;
      }
      show(target);
    });

    root.addEventListener("click", e => {
      const o = e.target.closest(".option"); if (!o) return;
      const step = o.closest(".finder-step");
      $$(".option", step).forEach(x => { x.classList.remove("is-selected"); x.setAttribute("aria-pressed", "false"); });
      o.classList.add("is-selected"); o.setAttribute("aria-pressed", "true");
      answers[step.dataset.q] = o.dataset.v;
      next.disabled = false;
      syncProgress();
    });
    next.addEventListener("click", () => {
      if (i < steps.length - 1) {
        if (steps[i + 1].dataset.result !== undefined && !allAnswered()) {
          const missingIdx = steps.findIndex(st => st.dataset.q && !answers[st.dataset.q]);
          if (missingIdx >= 0) {
            toast(`Please answer Question ${missingIdx + 1} first`);
            show(missingIdx);
            return;
          }
        }
        show(i + 1);
      }
    });
    back.addEventListener("click", () => { if (i > 0) show(i - 1); });
    $("[data-finder-restart]", root).addEventListener("click", () => {
      Object.keys(answers).forEach(k => delete answers[k]);
      $$(".option", root).forEach(x => { x.classList.remove("is-selected"); x.setAttribute("aria-pressed", "false"); });
      show(0);
    });

    function score(p) {
      let s = 50;
      const pos = answers.position, feel = answers.feel, share = answers.share, need = answers.need;
      if (feel === "soft") s += p.firmness === "soft" ? 22 : p.firmness === "medium" ? 8 : -8;
      if (feel === "medium") s += p.firmness === "medium" ? 22 : 6;
      if (feel === "firm") s += p.firmness === "firm" ? 22 : p.firmness === "medium" ? 6 : -10;
      if (feel === "unsure") s += p.firmness === "medium" ? 14 : 6;
      if (pos === "side") s += p.firmness === "soft" ? 12 : p.firmness === "medium" ? 8 : 0;
      if (pos === "back") s += p.firmness === "firm" ? 12 : p.firmness === "medium" ? 8 : 2;
      if (pos === "stomach") s += p.firmness === "firm" ? 12 : p.firmness === "medium" ? 5 : -6;
      if (pos === "combo") s += p.type === "spring" ? 10 : p.id === "dignity-duo" ? 12 : 4;
      if (share !== "alone") s += p.id === "nexa-pocket-spring" ? 14 : p.type === "foam" ? 6 : 0;
      if (need === "back") s += ["ortho-pro-spring", "spinekare"].includes(p.id) ? 16 : 0;
      if (need === "cool") s += p.type === "spring" ? 10 : p.id === "starlite-profiled" ? 12 : 0;
      if (need === "motion") s += p.id === "nexa-pocket-spring" ? 14 : p.id === "impressions-memory" ? 12 : 0;
      if (need === "value") s += ["starlite-profiled", "dignity-duo"].includes(p.id) ? 16 : 0;
      return clamp(Math.round(s), 40, 98);
    }
    function renderResult() {
      const out = $("[data-finder-results]", root);
      const list = PRODUCTS.filter(p => p.category === "mattresses").map(p => ({ p, s: score(p) })).sort((a, b) => b.s - a.s).slice(0, 3);
      const size = answers.size || "Queen";
      out.innerHTML = list.map(({ p, s }, k) => {
        const sizes = Array.isArray(p.sizes) && p.sizes.length ? p.sizes : ["Queen"];
        const chosenSize = sizes.includes(size) ? size : sizes[0];
        return `
        <div class="result-card">
          <img src="${esc(p.image)}" alt="${esc(p.name)}">
          <div>
            <span class="match">${k === 0 ? "Your closest match" : "Also suited to you"} . ${s}% match . ${fmtProductPrice(p.price)}</span>
            <h3>${esc(p.name)}</h3>
            <p>${esc(p.summary)}</p>
            <div class="meter"><i style="--w:${s / 100}"></i></div>
            <div class="option-row">
              <button class="btn sm light" type="button" data-add="${p.id}" data-size="${chosenSize}">Add to Cart</button>
              <button class="btn sm brass" type="button" data-buy="${p.id}" data-size="${chosenSize}">Buy Now</button>
              <button class="btn sm light" type="button" data-wishlist="${p.id}">Wishlist</button>
            </div>
          </div>
        </div>`;
      }).join("");
      requestAnimationFrame(() => setTimeout(() => $$(".meter i", out).forEach(m => (m.style.transform = `scaleX(${m.style.getPropertyValue("--w")})`)), 200));
      const summary = `Hello ${SITE.name}, I used the Sleep Finder on your website. My preferences: sleeping position ${answers.position}, feel ${answers.feel}, sharing ${answers.share}, priority ${answers.need}, size ${size}. Suggested: ${list.map(x => x.p.name).join(", ")}. I would like to try these at the showroom.`;
      $("[data-finder-wa]", root).setAttribute("href", waLink(summary));
      Cart.render();
      Wishlist.render();
    }
    show(0, false);
  }

  /* ------------------------------------------------------------------
     Forms
     ------------------------------------------------------------------ */
  function validateField(f) {
    const input = $("input, select, textarea", f);
    if (!input) return true;
    let msg = "";
    const raw = input.value;
    const v = raw.trim();
    const isPw = input.type === "password" || input.hasAttribute("data-pw-strong") || input.hasAttribute("data-pw-match") || input.name === "password" || input.name === "confirmPassword";
    if (input.required && !(isPw ? raw : v)) msg = "This field is required.";
    else if (input.hasAttribute("data-pw-strong") && raw) {
      if (raw.length < 8) msg = "Password must be at least 8 characters.";
      else if (raw.length > 128) msg = "Password must be 128 characters or fewer.";
      else if (/\s/.test(raw)) msg = "Password cannot contain spaces.";
      else if (!/[A-Z]/.test(raw)) msg = "Add at least one uppercase letter (A-Z).";
      else if (!/[a-z]/.test(raw)) msg = "Add at least one lowercase letter (a-z).";
      else if (!/\d/.test(raw)) msg = "Add at least one number (0-9).";
      else if (!/[^A-Za-z0-9]/.test(raw)) msg = "Add at least one special character (e.g. @, #, !).";
    } else if (input.hasAttribute("data-pw-match") && raw) {
      const target = document.getElementById(input.dataset.pwMatch);
      if (target && raw !== target.value) msg = "Passwords do not match.";
    } else if (input.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = "Please enter a valid email address.";
    else if (input.type === "tel" && v && !/^(\+?91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/\s+/g, ""))) msg = "Please enter a valid 10-digit Indian mobile number.";
    else if (input.name === "pin" && v && !/^[1-9]\d{5}$/.test(v)) msg = "Please enter a valid 6-digit Indian pincode.";
    else if (input.type === "date" && v) {
      const d = new Date(v + "T00:00:00"); const t = new Date(); t.setHours(0, 0, 0, 0);
      if (d < t) msg = "Please choose a date from today onwards.";
    }
    f.classList.toggle("has-error", !!msg);
    const err = $(".error", f); if (err) err.textContent = msg;
    return !msg;
  }

  function forms() {
    /* Tabs */
    const tabs = $$("[data-tab]");
    const activate = id => {
      tabs.forEach(t => { const on = t.dataset.tab === id; t.classList.toggle("is-active", on); t.setAttribute("aria-selected", on); });
      $$(".form-panel").forEach(p => p.classList.toggle("is-active", p.id === "panel-" + id));
      $$(".form-success").forEach(s => s.classList.remove("is-visible"));
    };
    tabs.forEach(t => t.addEventListener("click", () => activate(t.dataset.tab)));
    const qp = new URLSearchParams(location.search).get("tab");
    if (qp && tabs.some(t => t.dataset.tab === qp)) activate(qp);

    $$("input[type=date]").forEach(d => (d.min = new Date().toISOString().split("T")[0]));

    $$("form[data-form]").forEach(form => {
      $$(".field", form).forEach(f => {
        const i = $("input, select, textarea", f);
        if (i) i.addEventListener("blur", () => { if (i.value) validateField(f); });
        if (i) i.addEventListener("input", () => { if (f.classList.contains("has-error")) validateField(f); });
      });
      form.addEventListener("submit", e => {
        e.preventDefault();
        const ok = $$(".field", form).map(validateField).every(Boolean);
        const consent = $("input[name=consent]", form);
        if (consent && !consent.checked) { toast("Please agree to be contacted so we can respond."); return; }
        if (!ok) { const first = $(".has-error input, .has-error select, .has-error textarea", form); if (first) first.focus(); return; }
        const data = Object.fromEntries(new FormData(form).entries());
        const type = form.dataset.form;
        let msg;
        if (type === "visit") {
          msg = `Hello ${SITE.name}, I would like to book a showroom visit.\n\nName: ${data.name}\nPhone: ${data.phone}\nPreferred date: ${data.date}\nPreferred time: ${data.time}\nInterested in: ${data.interest}\nGuests: ${data.guests || "1"}\n${data.notes ? "Notes: " + data.notes : ""}`;
        } else {
          msg = `Hello ${SITE.name},\n\nName: ${data.name}\nPhone: ${data.phone}\n${data.email ? "Email: " + data.email + "\n" : ""}Topic: ${data.topic}\n\n${data.message}`;
        }
        fetch("/api/enquiries", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: type || "showroom",
            name: data.name || "",
            phone: data.phone || "",
            email: data.email || "",
            product: data.interest || data.topic || "",
            visit_date: data.date ? `${data.date} ${data.time || ""}`.trim() : "",
            message: data.message || data.notes || ""
          })
        }).catch(() => {});
        try {
          const log = JSON.parse(localStorage.getItem("pcn-submissions") || "[]");
          log.push({ type, data, at: new Date().toISOString() });
          localStorage.setItem("pcn-submissions", JSON.stringify(log.slice(-20)));
        } catch (err) {}
        const success = $(`[data-success="${type}"]`);
        form.closest(".form-panel").classList.remove("is-active");
        if (success) {
          $("[data-success-wa]", success).setAttribute("href", waLink(msg.trim()));
          $("[data-success-name]", success).textContent = data.name.split(" ")[0];
          success.classList.add("is-visible");
          success.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        }
        form.reset();
      });
    });
    $$("[data-form-reset]").forEach(b => b.addEventListener("click", () => {
      const s = b.closest(".form-success"); s.classList.remove("is-visible");
      const p = $("#panel-" + s.dataset.success); if (p) p.classList.add("is-active");
    }));

    /* Newsletter */
    $$("[data-newsletter]").forEach(f => f.addEventListener("submit", e => {
      e.preventDefault();
      const i = $("input", f), note = f.parentElement.querySelector(".form-note");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value.trim())) { note.textContent = "Please enter a valid email address."; return; }
      try { const l = JSON.parse(localStorage.getItem("pcn-newsletter") || "[]"); l.push(i.value.trim()); localStorage.setItem("pcn-newsletter", JSON.stringify(l)); } catch (err) {}
      note.textContent = "Thank you. You are on the list.";
      i.value = "";
    }));
  }

  /* ------------------------------------------------------------------
     FAQ, gallery filters, cursor, magnetic
     ------------------------------------------------------------------ */
  function faq() {
    $$(".faq-q").forEach(q => q.addEventListener("click", () => {
      const it = q.closest(".faq-item");
      const open = !it.classList.contains("is-open");
      $$(".faq-item.is-open", it.parentElement).forEach(x => { x.classList.remove("is-open"); $(".faq-q", x).setAttribute("aria-expanded", "false"); });
      it.classList.toggle("is-open", open);
      q.setAttribute("aria-expanded", open);
    }));
  }

  function galleryFilter() {
    const bar = $("[data-gallery-filter]");
    if (!bar) return;
    const items = $$("[data-gallery] [data-cat]");
    bar.addEventListener("click", e => {
      const c = e.target.closest(".chip"); if (!c) return;
      $$(".chip", bar).forEach(x => x.classList.toggle("is-active", x === c));
      const f = c.dataset.filter;
      items.forEach(it => {
        const show = f === "all" || it.dataset.cat === f;
        it.style.display = show ? "" : "none";
        if (show) { it.classList.remove("is-in"); requestAnimationFrame(() => it.classList.add("is-in")); }
      });
    });
  }

  function cursor() {
    const dot = $(".cursor-dot"), ring = $(".cursor-ring");
    if (!dot || isTouch || reduceMotion) return;
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, rafId = 0;
    const loop = () => {
      rx += (x - rx) * 0.22;
      ry += (y - ry) * 0.22;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0)`;
      if (Math.abs(x - rx) > 0.25 || Math.abs(y - ry) > 0.25) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = 0;
      }
    };
    window.addEventListener("mousemove", e => {
      x = e.clientX; y = e.clientY;
      dot.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (!rafId) rafId = requestAnimationFrame(loop);
    }, { passive: true });
    document.addEventListener("mouseover", e => {
      const v = e.target.closest("[data-cursor='view'], [data-lightbox]");
      const h = e.target.closest("a, button, .option, .chip, input, select, textarea, [role=button]");
      ring.classList.toggle("is-view", !!v);
      ring.classList.toggle("is-hover", !v && !!h);
      $("span", ring).textContent = v && v.hasAttribute("data-lightbox") ? "Open" : "View";
    });
    document.addEventListener("mouseleave", () => { dot.style.opacity = 0; ring.style.opacity = 0; });
    document.addEventListener("mouseenter", () => { dot.style.opacity = 1; ring.style.opacity = 1; });
  }

  function magnetic() {
    if (isTouch || reduceMotion) return;
    $$("[data-magnetic]").forEach(el => {
      el.addEventListener("mousemove", e => {
        const r = el.getBoundingClientRect();
        const mx = e.clientX - r.left - r.width / 2, my = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${mx * 0.25}px, ${my * 0.35}px)`;
      });
      el.addEventListener("mouseleave", () => { el.style.transform = ""; });
      el.style.transition = "transform .6s cubic-bezier(.22,1,.36,1), color .6s, border-color .6s";
    });
  }

  function timelineLine() {
    const tl = $(".timeline");
    if (!tl) return;
    const line = $(".timeline-line", tl);
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = tl.getBoundingClientRect();
      if (r.bottom < -100 || r.top > window.innerHeight + 100) return;
      const p = clamp((window.innerHeight * 0.6 - r.top) / r.height, 0, 1);
      line.style.height = (p * 100).toFixed(2) + "%";
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------
     Interactive Thermal Receipt Printer (physics port of ReceiptPrinter)
     ------------------------------------------------------------------ */
  function createReceiptPrinter(host, opts) {
    if (!host) return null;
    const SLOT_Y = 64;
    const LINE = 15;
    const FEED_RATE = 34;
    const LINE_PAUSE = 0.055;
    const LINE_JITTER = 0.05;
    const STEP = 1 / 120;
    const GRAVITY = 2600;
    const DAMPING = 0.996;
    const MAX_PULL = 18;
    const TEAR_DRAG = 72;
    const TEAR_SPEED = 900;
    const GLIDE = 0.35;
    const REST_EPSILON = 0.02;
    const TOOTH = 8;
    const BARS = [
      2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 1, 2, 1,
      3, 1, 1, 2, 2, 1, 1, 3, 1, 2
    ];

    const edge = side =>
      `conic-gradient(from ${side === "bottom" ? "-45deg at 50% 100%" : "135deg at 50% 0"}, #0000, #000 1deg 89deg, #0000 90deg) 50% ${side === "bottom" ? "100%" : "0"} / ${TOOTH}px ${TOOTH / 2}px repeat-x`;
    const FILL = `linear-gradient(#000 0 0) 0 ${TOOTH / 2}px / 100% calc(100% - ${TOOTH}px) no-repeat`;
    const MASK_RESTING = `${edge("bottom")}, linear-gradient(#000 0 0) 0 0 / 100% calc(100% - ${TOOTH / 2}px) no-repeat`;
    const MASK_TORN = `${edge("top")}, ${edge("bottom")}, ${FILL}`;

    const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const damp = (d, max) => max * (1 - Math.exp(-d / max));
    const turn = (px, py, a) => { const c = Math.cos(a), sn = Math.sin(a); return [px * c - py * sn, px * sn + py * c]; };
    const haptic = (ms = 10) => { if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(ms); };

    const merchant = opts.merchant || SITE.name;
    const order = opts.order || "#PCN-1947";
    const date = opts.date || new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
    const items = opts.items || [];
    const subtotal = opts.subtotal != null ? opts.subtotal : items.reduce((s, it) => s + it.quantity * it.price, 0);
    const discount = opts.discount || 0;
    const coupon = opts.coupon || "";
    const total = opts.total != null ? opts.total : Math.max(0, subtotal - discount);
    const payment = opts.payment || "Showroom Order";
    const autoPrint = opts.autoPrint !== false;

    const money = n => Number(n || 0).toLocaleString("en-IN");
    const dashes = "- ".repeat(26);
    const itemsHtml = items.map(it =>
      `<p class="rp-row"><span class="rp-row-name">${it.quantity} x ${esc(it.name)}</span><span class="rp-num">${money(it.quantity * it.price)}</span></p>`
    ).join("");
    const barsHtml = BARS.map((w, i) =>
      `<span class="rp-bar${i % 2 ? " is-gap" : ""}" style="width:${w}px"></span>`
    ).join("");

    host.innerHTML = `
      <div class="rp-card" data-rp-card>
        <div class="rp-clip" data-rp-clip>
          <div class="rp-paper" data-rp-paper role="document" tabindex="0" aria-label="Receipt from ${esc(merchant)}, order ${esc(order)}">
            <span class="rp-perf" data-rp-perf aria-hidden="true"></span>
            <div class="rp-body">
              <p class="rp-merchant">${esc(merchant)}</p>
              <p class="rp-subline">274, WGC Road . Thoothukudi</p>
              <p class="rp-subline">${esc(date)}</p>
              <p class="rp-subline">Order ${esc(order)}</p>
              <p class="rp-dash" aria-hidden="true">${dashes}</p>
              ${itemsHtml}
              <p class="rp-dash" aria-hidden="true">${dashes}</p>
              <p class="rp-row rp-muted"><span>Subtotal</span><span class="rp-num">&#8377;${money(subtotal)}</span></p>
              ${discount > 0 ? `<p class="rp-row rp-muted"><span>Coupon (${esc(coupon)})</span><span class="rp-num">-&#8377;${money(discount)}</span></p>` : ""}
              <p class="rp-row rp-muted"><span>Delivery &amp; Setup</span><span>Charged at delivery</span></p>
              <p class="rp-row rp-muted"><span>Payment</span><span class="rp-row-name" style="max-width:130px;text-align:right">${esc(payment)}</span></p>
              <p class="rp-total"><span>Total</span><span class="rp-num">&#8377;${money(total)}</span></p>
              <div class="rp-barcode" aria-hidden="true">${barsHtml}</div>
              <p class="rp-thanks">Thank you . Est. 1947</p>
            </div>
          </div>
        </div>
        <div class="rp-housing" data-rp-housing>
          <div class="rp-housing-bar">
            <span class="rp-housing-name">${esc(merchant)}</span>
            <span class="rp-housing-status" data-rp-status aria-live="polite">Ready</span>
          </div>
          <div class="rp-slot" aria-hidden="true"></div>
        </div>
        <button type="button" class="rp-tear-kbd" data-rp-tear-kbd hidden>Tear off receipt</button>
        <div class="rp-footer-cta" data-rp-cta>
          <button type="button" class="rp-reprint-btn" data-rp-print>Print receipt</button>
        </div>
      </div>`;

    const card = $("[data-rp-card]", host);
    const clip = $("[data-rp-clip]", host);
    const paper = $("[data-rp-paper]", host);
    const perf = $("[data-rp-perf]", host);
    const printer = $("[data-rp-housing]", host);
    const statusEl = $("[data-rp-status]", host);
    const tearKbd = $("[data-rp-tear-kbd]", host);
    const ctaWrap = $("[data-rp-cta]", host);
    const printBtn = $("[data-rp-print]", host);

    const s = {
      phase: "idle",
      torn: false,
      width: 0,
      height: 0,
      slotX: 0,
      cx: 0, cy: 0, pcx: 0, pcy: 0,
      angle: 0, spin: 0,
      hx: 0, hy: 0, hingeX: 0, hingeY: 0,
      hidden: 0, feedTarget: 0, pause: 0,
      pointerId: -1,
      grabX: 0, grabY: 0, startX: 0, startY: 0,
      samples: [],
      raf: 0, last: 0, carry: 0,
      visible: true,
      reduceMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches
    };

    const syncUI = () => {
      const mask = s.torn ? MASK_TORN : MASK_RESTING;
      paper.style.mask = mask;
      paper.style.webkitMask = mask;
      clip.classList.toggle("is-torn", s.torn);
      perf.hidden = s.torn;
      paper.classList.toggle("is-hanging", s.phase === "hanging");
      paper.classList.toggle("is-held", s.phase === "held");
      paper.classList.toggle("is-gone", s.phase === "idle" && s.torn);
      tearKbd.hidden = s.phase !== "hanging";
      ctaWrap.classList.toggle("is-hidden", s.phase !== "idle");
      printBtn.disabled = s.phase !== "idle";
      printBtn.tabIndex = s.phase === "idle" ? 0 : -1;
      printBtn.textContent = s.torn ? "Print another" : "Print receipt";
      statusEl.textContent = s.phase === "printing"
        ? "Printing..."
        : s.phase === "hanging"
          ? "Pull down to tear"
          : "Ready";
    };

    const setPhase = next => { s.phase = next; syncUI(); };

    const draw = () => {
      const [ox, oy] = turn(s.width / 2, s.height / 2, s.angle);
      const left = s.slotX - s.width / 2;
      const tx = s.cx - ox - left;
      const ty = s.cy - oy - SLOT_Y;
      paper.style.transform = `translate3d(${tx.toFixed(2)}px,${ty.toFixed(2)}px,0) rotate(${s.angle.toFixed(4)}rad)`;
    };

    const hangAt = angle => {
      const [dx, dy] = turn(s.width / 2 - s.hingeX, s.height / 2 - s.hingeY, angle);
      return [s.hx + dx, s.hy + dy];
    };

    const placeAtSlot = pull => {
      s.hingeX = s.width / 2;
      s.hingeY = 0;
      s.hx = s.slotX;
      s.hy = SLOT_Y + pull;
      const [cx, cy] = hangAt(0);
      s.cx = cx; s.cy = cy; s.pcx = cx; s.pcy = cy; s.angle = 0;
    };

    const measure = () => {
      s.width = paper.offsetWidth || 264;
      s.height = paper.offsetHeight || 360;
      card.style.minHeight = Math.max(480, SLOT_Y + s.height + 44) + "px";
      s.slotX = card.clientWidth / 2;
    };

    const stepPrinting = dt => {
      if (s.pause > 0) s.pause -= dt;
      else if (s.feedTarget > 0) {
        s.feedTarget = Math.max(0, s.feedTarget - LINE);
        s.pause = LINE_PAUSE + Math.random() * LINE_JITTER;
      }
      s.hidden += (s.feedTarget - s.hidden) * Math.min(1, FEED_RATE * dt);
      if (Math.abs(s.hidden - s.feedTarget) < 0.05) s.hidden = s.feedTarget;
      placeAtSlot(-s.hidden);
      const buzz = s.pause > 0 ? 0 : Math.sin(performance.now() / 9) * 0.4;
      printer.style.transform = `translate3d(${buzz.toFixed(2)}px,0,0)`;
      if (s.hidden === 0 && s.feedTarget === 0) {
        printer.style.transform = "";
        setPhase("hanging");
        return 0;
      }
      return 1;
    };

    const stepPendulum = () => {
      const vx = (s.cx - s.pcx) * DAMPING;
      const vy = (s.cy - s.pcy) * DAMPING;
      s.pcx = s.cx; s.pcy = s.cy;
      s.cx += vx; s.cy += vy + GRAVITY * STEP * STEP;
      const rod = Math.hypot(s.width / 2 - s.hingeX, s.height / 2 - s.hingeY);
      const dx = s.cx - s.hx, dy = s.cy - s.hy;
      const dist = Math.hypot(dx, dy) || 1;
      s.cx = s.hx + (dx / dist) * rod;
      s.cy = s.hy + (dy / dist) * rod;
      const rest = Math.atan2(s.height / 2 - s.hingeY, s.width / 2 - s.hingeX);
      s.angle = Math.atan2(s.cy - s.hy, s.cx - s.hx) - rest;
      return Math.abs(vx) + Math.abs(vy);
    };

    const stepFalling = () => {
      let vx = (s.cx - s.pcx) * DAMPING;
      const vy = (s.cy - s.pcy) * DAMPING;
      vx += Math.sin(s.angle) * Math.max(vy, 0) * GLIDE * STEP * 10;
      s.pcx = s.cx; s.pcy = s.cy;
      s.cx += vx; s.cy += vy + GRAVITY * STEP * STEP;
      s.angle += s.spin * STEP;
      s.spin *= 0.995;
      const floor = (card.clientHeight || 480) + Math.hypot(s.width, s.height) / 2;
      return s.cy > floor ? 0 : 1;
    };

    const stepPhysics = elapsed => {
      let busy = 0;
      s.carry += elapsed;
      while (s.carry >= STEP) {
        s.carry -= STEP;
        if (s.phase === "falling") busy = stepFalling();
        else if (s.phase === "hanging" || s.phase === "held") busy = stepPendulum();
      }
      return busy;
    };

    const tick = now => {
      s.raf = 0;
      const elapsed = s.last ? Math.min((now - s.last) / 1000, 0.05) : STEP;
      s.last = now;
      const busy = s.phase === "printing" ? stepPrinting(elapsed) : stepPhysics(elapsed);
      draw();
      if (s.phase === "falling" && busy === 0) {
        setPhase("idle");
        s.last = 0;
        return;
      }
      const keep = s.phase === "printing" || s.phase === "falling" || s.pointerId >= 0 || busy > REST_EPSILON;
      if (keep && s.visible) s.raf = requestAnimationFrame(tick);
      else s.last = 0;
    };

    const wake = () => { if (!s.raf && s.visible) s.raf = requestAnimationFrame(tick); };

    const print = () => {
      measure();
      s.torn = false;
      if (s.reduceMotion) {
        placeAtSlot(0);
        draw();
        setPhase("hanging");
        return;
      }
      s.hidden = s.height;
      s.feedTarget = s.height;
      s.pause = 0.25;
      placeAtSlot(-s.hidden);
      draw();
      setPhase("printing");
      wake();
    };

    const tear = held => {
      s.torn = true;
      haptic(14);
      if (printer.animate) {
        printer.animate(
          [{ transform: "translate3d(0,1.5px,0)" }, { transform: "translate3d(0,0,0)" }],
          { duration: 220, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }
        );
      }
      if (s.reduceMotion) { setPhase("idle"); return; }
      setPhase(held ? "held" : "falling");
      wake();
    };

    const localPoint = e => {
      const r = card.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    const toSheet = (x, y) => {
      const [ox, oy] = turn(s.width / 2, s.height / 2, s.angle);
      return turn(x - (s.cx - ox), y - (s.cy - oy), -s.angle);
    };

    const dragAttached = (x, y) => {
      const pull = damp(Math.max(0, y - s.startY), MAX_PULL);
      s.hingeX = s.width / 2; s.hingeY = 0;
      s.hx = s.slotX; s.hy = SLOT_Y + pull;
      const reach = Math.max(s.grabY, 24);
      const angle = -Math.atan2(x - s.slotX - (s.grabX - s.width / 2), reach);
      const [cx, cy] = hangAt(angle * 0.7);
      s.pcx = s.cx; s.pcy = s.cy; s.cx = cx; s.cy = cy; s.angle = angle * 0.7;
    };

    const releaseVelocity = () => {
      const first = s.samples[0] || { t: 0, x: 0, y: 0 };
      const last = s.samples[s.samples.length - 1] || first;
      const dt = Math.max((last.t - first.t) / 1000, 0.016);
      return { vx: (last.x - first.x) / dt, vy: (last.y - first.y) / dt };
    };

    paper.addEventListener("pointerdown", e => {
      if (s.phase !== "hanging" || (e.pointerType === "mouse" && e.button !== 0)) return;
      const { x, y } = localPoint(e);
      paper.setPointerCapture(e.pointerId);
      s.pointerId = e.pointerId;
      s.startX = x; s.startY = y;
      const [gx, gy] = toSheet(x, y);
      s.grabX = gx; s.grabY = gy;
      s.samples = [{ t: e.timeStamp, x, y }];
      wake();
    });

    paper.addEventListener("pointermove", e => {
      if (s.pointerId !== e.pointerId) return;
      const { x, y } = localPoint(e);
      s.samples.push({ t: e.timeStamp, x, y });
      if (s.samples.length > 5) s.samples.shift();
      if (s.phase === "hanging") {
        if (y - s.startY > TEAR_DRAG) {
          s.hingeX = s.grabX; s.hingeY = s.grabY;
          s.hx = x; s.hy = y;
          tear(true);
        } else {
          dragAttached(x, y);
        }
      } else if (s.phase === "held") {
        s.hx = x; s.hy = y;
      }
      wake();
    });

    const onUp = e => {
      if (s.pointerId !== e.pointerId) return;
      s.pointerId = -1;
      const { vx, vy } = releaseVelocity();
      if (s.phase === "held") {
        const prevAngle = s.angle;
        stepPendulum();
        s.spin = (s.angle - prevAngle) / STEP + vx * 0.002;
        s.pcx = s.cx - vx * STEP * 0.6;
        s.pcy = s.cy - vy * STEP * 0.6;
        setPhase("falling");
      } else if (s.phase === "hanging" && vy > TEAR_SPEED) {
        s.pcx = s.cx - vx * STEP * 0.5;
        s.pcy = s.cy - vy * STEP * 0.5;
        s.spin = vx * 0.004;
        tear(false);
      } else if (s.phase === "hanging") {
        s.hy = SLOT_Y;
        s.pcx = s.cx; s.pcy = s.cy;
      }
      wake();
    };
    paper.addEventListener("pointerup", onUp);
    paper.addEventListener("pointercancel", onUp);
    paper.addEventListener("lostpointercapture", onUp);

    tearKbd.addEventListener("click", () => {
      if (s.phase === "hanging") { s.spin = 1.2; s.pcy = s.cy - 3; tear(false); }
    });
    printBtn.addEventListener("click", print);

    let printed = false;
    let onScreen = true;
    const syncVis = () => {
      s.visible = onScreen && !document.hidden;
      if (!s.visible) { cancelAnimationFrame(s.raf); s.raf = 0; s.last = 0; return; }
      if (autoPrint && !printed) { printed = true; print(); }
      wake();
    };
    const io = new IntersectionObserver(entries => {
      onScreen = entries[0].isIntersecting;
      syncVis();
    }, { threshold: 0.25 });
    io.observe(card);

    const onVis = () => syncVis();
    const onResize = () => {
      measure();
      if (s.phase === "hanging") { placeAtSlot(0); draw(); }
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("resize", onResize);

    measure();
    placeAtSlot(-s.height);
    draw();
    syncUI();

    return {
      print,
      destroy() {
        io.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        window.removeEventListener("resize", onResize);
        cancelAnimationFrame(s.raf);
      }
    };
  }

  /* ------------------------------------------------------------------
     Dedicated checkout page (checkout.html)
     ------------------------------------------------------------------ */
  function checkoutPage() {
    const root = $("[data-checkout-page]");
    if (!root) return;
    let payload = null;
    try { payload = JSON.parse(sessionStorage.getItem("pcn-checkout") || "null"); } catch (e) {}
    const buyParam = new URLSearchParams(location.search).get("buy");
    let items, fromCart;
    if (buyParam) {
      const bp = PRODUCTS.find(x => x.id === buyParam);
      items = bp ? [{ id: bp.id, size: getDefaultCartSize(bp), qty: 1 }] : [];
      fromCart = false;
    } else if (payload && Array.isArray(payload.items) && payload.items.length) {
      items = payload.items;
      fromCart = !!payload.fromCart;
    } else {
      items = Cart.items.map(x => ({ ...x }));
      fromCart = true;
    }
    let couponCode = (payload && payload.coupon) || "";

    const workspace = $("[data-co-workspace]", root);
    const emptyEl = $("[data-co-empty]", root);
    const receiptEl = $("[data-co-receipt]", root);
    const itemsEl = $("[data-cp-items]", root);
    const couponInput = $("[data-cp-coupon-input]", root);
    const couponMsg = $("[data-cp-coupon-msg]", root);
    const chipsWrap = $("[data-cp-coupon-chips]", root);
    const submitBtn = $("[data-co-submit]", root);
    const submitText = $("[data-co-submit-text]", root);
    const receiptPrinterHost = $("[data-receipt-printer]", receiptEl);
    let activePrinter = null;

    const showConfirmation = orderObj => {
      workspace.hidden = true;
      emptyEl.hidden = true;
      receiptEl.hidden = false;
      setStep(3);
      const cust = orderObj.customer || {};
      const custName = cust.name || (Account.user && Account.user.name) || "Customer";
      const custPhone = cust.phone || (Account.user && Account.user.phone) || "";
      const custAddr = cust.address || "274, WGC Road, Thoothukudi 628002";
      const deliveryMode = cust.deliveryMode || "Home Delivery and Setup";
      const paymentDetail = cust.payment || "Showroom Order";
      const subtotal = orderObj.subtotal != null ? orderObj.subtotal : orderObj.items.reduce((s, it) => {
        const p = PRODUCTS.find(x => x.id === it.id);
        const unit = it.price != null ? Number(it.price) : getUnitPrice(p, it.size);
        return s + unit * it.qty;
      }, 0);
      const discount = orderObj.discount || 0;
      const total = orderObj.total != null ? orderObj.total : Math.max(0, subtotal - discount);

      $("[data-rec-id]", receiptEl).textContent = `Order #${orderObj.orderId}`;
      $("[data-rec-name]", receiptEl).textContent = custName.split(" ")[0];
      $("[data-rec-items]", receiptEl).innerHTML = orderObj.items.map(it => {
        const p = PRODUCTS.find(x => x.id === it.id) || { name: it.name || it.id, brand: "", price: 0, image: "" };
        const unit = it.price != null ? Number(it.price) : getUnitPrice(p, it.size);
        const img = getItemImage(p, it.size);
        return `<div class="co-sum-item">
          <img src="${img}" alt="${p.name}">
          <div><h4>${p.name}</h4><div class="meta">${p.brand} . ${it.size} . Qty ${it.qty}</div></div>
          <div class="price">${fmtPrice(unit * it.qty)}</div>
        </div>`;
      }).join("");
      $("[data-rec-sub]", receiptEl).textContent = fmtPrice(subtotal);
      const recGstEl = $("[data-rec-gst]", receiptEl);
      if (recGstEl) recGstEl.textContent = fmtPrice(orderObj.gst != null ? orderObj.gst : calcGst(total));
      const recDiscRow = $("[data-rec-disc-row]", receiptEl);
      if (discount > 0) {
        recDiscRow.hidden = false;
        $("[data-rec-disc]", receiptEl).textContent = "-" + fmtPrice(discount);
      } else {
        recDiscRow.hidden = true;
      }
      $("[data-rec-total]", receiptEl).textContent = fmtPrice(total);
      $("[data-rec-meta]", receiptEl).innerHTML = `
        <div><dt>Status</dt><dd>${orderObj.status || "Confirmed"}</dd></div>
        <div><dt>Payment</dt><dd>${paymentDetail}</dd></div>
        <div><dt>Customer</dt><dd>${custName}${custPhone ? "<br>" + custPhone : ""}</dd></div>
        <div><dt>Delivery</dt><dd>${deliveryMode}<br>${custAddr}</dd></div>`;

      const lines = orderObj.items.map((it, k) => {
        const p = PRODUCTS.find(x => x.id === it.id) || { name: it.name || it.id, brand: "", price: 0 };
        const unit = it.price != null ? Number(it.price) : getUnitPrice(p, it.size);
        return `${k + 1}. ${p.name} (${p.brand}), Option: ${it.size}, Qty: ${it.qty} . ${fmtPrice(unit * it.qty)}`;
      });
      const waMsg = `Hello ${SITE.name}, my order #${orderObj.orderId} is confirmed.\n\nItems:\n${lines.join("\n")}${orderObj.coupon ? `\nCoupon: ${orderObj.coupon} (-${fmtPrice(discount)})` : ""}\nTotal: ${fmtPrice(total)}\nPayment: ${paymentDetail}\n\nCustomer:\n${custName}${custPhone ? " (" + custPhone + ")" : ""}\n${custAddr}`;
      $("[data-rec-wa]", receiptEl).setAttribute("href", waLink(waMsg));

      if (activePrinter) activePrinter.destroy();
      const dtStr = new Date(orderObj.at || Date.now()).toLocaleString("en-IN", {
        day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"
      });
      const printerItems = orderObj.items.map(it => {
        const p = PRODUCTS.find(x => x.id === it.id) || { name: it.name || it.id, price: 0 };
        const unit = it.price != null ? Number(it.price) : getUnitPrice(p, it.size);
        return { name: `${p.name} (${it.size})`, quantity: it.qty, price: unit };
      });
      requestAnimationFrame(() => {
        activePrinter = createReceiptPrinter(receiptPrinterHost, {
          merchant: SITE.name,
          order: `#${orderObj.orderId}`,
          date: dtStr,
          items: printerItems,
          subtotal,
          discount,
          coupon: orderObj.coupon || "",
          total,
          payment: paymentDetail,
          autoPrint: true
        });
      });
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    };

    const form = $("[data-co-page-form]", root);
    const sec1 = $('[data-co-section="1"]', form);
    const sec2 = $('[data-co-section="2"]', form);
    const deliveryStrip = $("[data-co-delivery-summary]", form);
    const deliveryStripText = $("[data-co-delivery-summary-text]", form);

    const setStep = step => {
      $$("[data-step-ind]").forEach(li => {
        const s = Number(li.dataset.stepInd);
        li.classList.toggle("is-active", s === step);
        li.classList.toggle("is-done", s < step);
      });
    };

    const validateStep1 = () => {
      const deliveryFields = $$('[data-co-section="1"] .field', form).filter(f => !f.hidden);
      const ok = deliveryFields.map(validateField).every(Boolean);
      if (!ok) {
        const first = $('[data-co-section="1"] .has-error input', form);
        if (first) first.focus();
      }
      return ok;
    };

    let pendingStep2 = false;

    const goToStep = step => {
      if (step === 2) {
        if (!Account.user) {
          pendingStep2 = true;
          toast("Please sign in to proceed to payment");
          openAuthModal("login");
          return;
        }
        if (!validateStep1()) return;
        const d = Object.fromEntries(new FormData(form).entries());
        const addr = d.deliveryMode.startsWith("Showroom Pickup")
          ? "Showroom Pickup (274, WGC Road)"
          : `${d.address}, ${d.city} ${d.pin}`;
        if (deliveryStripText) {
          deliveryStripText.textContent = `${d.name} (${d.phone}) . ${addr}`;
        }
        if (sec1) sec1.hidden = true;
        if (deliveryStrip) deliveryStrip.hidden = false;
        if (sec2) sec2.hidden = false;
        setStep(2);
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      } else if (step === 1) {
        if (sec1) sec1.hidden = false;
        if (deliveryStrip) deliveryStrip.hidden = true;
        if (sec2) sec2.hidden = true;
        setStep(1);
      }
    };

    const prefillBtn = $("[data-co-patron-btn]", root);
    const prefillLabel = $("[data-co-patron-label]", root);
    const authBanner = $("[data-co-auth-banner]", root);
    const prefillUser = () => {
      if (prefillBtn && prefillLabel) {
        prefillBtn.classList.toggle("is-signed", !!Account.user);
        prefillLabel.textContent = Account.user
          ? `Signed in as ${Account.user.name.split(" ")[0]}`
          : "Sign in to continue";
      }
      if (authBanner) authBanner.hidden = !!Account.user;
      if (!Account.user) {
        if (sec2 && !sec2.hidden) goToStep(1);
        return;
      }
      if (!form) return;
      if (pendingStep2) {
        pendingStep2 = false;
        if (validateStep1()) goToStep(2);
      }
    };

    const getPaymentMethod = () => {
      const checked = $("input[name=paymentMethod]:checked", form);
      return checked && !checked.disabled ? checked.value : "UPI";
    };

    const getNonCodItems = () =>
      items
        .map(it => {
          const p = PRODUCTS.find(x => x.id === it.id);
          return p && p.cod_enabled === true ? null : (p ? p.name : it.id);
        })
        .filter(Boolean);

    const isCartCodEligible = () => items.length > 0 && getNonCodItems().length === 0;

    const getCodUnavailableMsg = () => {
      const blocked = getNonCodItems();
      if (items.length <= 1 || blocked.length === 0) return "COD is not available for this product";
      if (blocked.length === items.length) return "COD is not available for these products";
      if (blocked.length === 1) return `COD is not available for ${blocked[0]}`;
      return `COD is not available for ${blocked[0]} and ${blocked.length - 1} more`;
    };

    const syncCodAvailability = () => {
      const codTab = $("[data-cod-option]", form);
      const codStatus = $("[data-cod-status]", form);
      const codPanel = $('[data-pay-panel="Pay on Delivery"]', form);
      const codRadio = codTab ? $("input[name=paymentMethod]", codTab) : null;
      const upiRadio = $('input[name=paymentMethod][value="UPI"]', form);
      const allowed = isCartCodEligible();

      if (codTab) {
        codTab.hidden = false;
        codTab.classList.toggle("is-disabled", !allowed);
        codTab.setAttribute("aria-disabled", String(!allowed));
      }
      if (codStatus) {
        codStatus.textContent = allowed ? "Cash or UPI on delivery" : getCodUnavailableMsg();
      }
      if (codPanel) codPanel.hidden = !allowed;
      if (codRadio) codRadio.disabled = !allowed;

      if (!allowed && codRadio && codRadio.checked && upiRadio) {
        codRadio.checked = false;
        upiRadio.checked = true;
        $$(".co-pay-tab", form).forEach(t => t.classList.toggle("is-active", $("input", t).checked));
        $$("[data-pay-panel]", form).forEach(p => p.classList.toggle("is-active", p.dataset.payPanel === "UPI"));
      }
      return allowed;
    };

    const syncTotals = () => {
      if (!items.length) {
        workspace.hidden = true;
        emptyEl.hidden = false;
        return { sum: 0, discount: 0, total: 0, coupon: "" };
      }
      workspace.hidden = false;
      emptyEl.hidden = true;
      syncCodAvailability();

      let sum = 0;
      let qtyTotal = 0;
      let hasQuote = false;
      itemsEl.innerHTML = items.map((it, k) => {
        const p = PRODUCTS.find(x => x.id === it.id) || { name: it.id, brand: "", price: 0, image: "" };
        const unit = getUnitPrice(p, it.size);
        const img = getItemImage(p, it.size);
        const line = unit * it.qty;
        if (unit <= 0) hasQuote = true;
        sum += line;
        qtyTotal += it.qty;
        return `<div class="co-sum-item">
          <img src="${img}" alt="${p.name}" decoding="async">
          <div>
            <h4>${p.name}</h4>
            <div class="meta">${p.brand} . ${it.size}</div>
            <div class="co-item-controls">
              <div class="co-qty-pill">
                <button type="button" data-cp-qty="${k}" data-d="-1" aria-label="Decrease quantity">&minus;</button>
                <span>${it.qty}</span>
                <button type="button" data-cp-qty="${k}" data-d="1" aria-label="Increase quantity">+</button>
              </div>
              <button class="co-remove-text" type="button" data-cp-remove="${k}">Remove</button>
            </div>
          </div>
          <div class="price">${line > 0 ? fmtPrice(line) : "Price on Request"}</div>
        </div>`;
      }).join("");

      const countPill = $("[data-cp-count]", root);
      if (countPill) countPill.textContent = `${qtyTotal} ${qtyTotal === 1 ? "item" : "items"}`;

      const res = calcCoupon(couponCode, sum);
      const disc = res.valid ? res.discount : 0;
      const total = Math.max(0, sum - disc);
      const subLabel = sum > 0 ? (hasQuote ? `${fmtPrice(sum)} + quote` : fmtPrice(sum)) : "Price on Request";
      const totLabel = total > 0 ? (hasQuote ? `${fmtPrice(total)} + quote` : fmtPrice(total)) : "Price on Request";
      $("[data-cp-sub]", root).textContent = subLabel;
      const gstEl = $("[data-cp-gst]", root);
      if (gstEl) gstEl.textContent = total > 0 ? fmtPrice(calcGst(total)) : "On quote";
      const discRow = $("[data-cp-disc-row]", root);
      if (res.valid) {
        discRow.hidden = false;
        $("[data-cp-disc]", root).textContent = "-" + fmtPrice(disc);
        couponMsg.textContent = res.msg;
      } else {
        discRow.hidden = true;
        couponMsg.textContent = couponCode ? res.msg : "";
      }
      $$("[data-cp-chip]", root).forEach(ch => ch.classList.toggle("is-applied", res.valid && ch.dataset.cpChip === res.code));
      $("[data-cp-total]", root).textContent = totLabel;

      const method = getPaymentMethod();
      submitText.textContent = total <= 0
        ? "Confirm Order Request"
        : (method === "Pay on Delivery"
          ? `Confirm Order . ${fmtPrice(total)}`
          : `Pay ${fmtPrice(total)} via ${method}`);

      try {
        sessionStorage.setItem("pcn-checkout", JSON.stringify({ items, fromCart, coupon: couponCode }));
      } catch (e) {}
      return { sum, discount: disc, total, coupon: res.valid ? res.code : "" };
    };

    const couponBox = $("[data-cp-coupon-box]", root);
    const renderCouponBox = () => {
      if (couponBox) couponBox.hidden = COUPONS.length === 0;
      if (chipsWrap) {
        chipsWrap.innerHTML = COUPONS.length
          ? COUPONS.map(c => `<button type="button" data-cp-chip="${esc(c.code)}" title="${esc(c.title || c.code)}">${esc(c.code)}</button>`).join("")
          : "";
      }
      if (!COUPONS.length && couponCode) {
        couponCode = "";
        if (couponInput) couponInput.value = "";
      }
    };
    renderCouponBox();
    window.addEventListener("pcn-coupons-change", () => {
      renderCouponBox();
      syncTotals();
    });
    if (couponInput && couponCode) couponInput.value = couponCode;

    document.addEventListener("click", e => {
      const jump = e.target.closest("[data-step-jump]");
      if (jump && receiptEl.hidden) {
        const targetStep = Number(jump.dataset.stepJump);
        if (targetStep === 1 || targetStep === 2) goToStep(targetStep);
      }
    });

    root.addEventListener("click", e => {
      if (e.target.closest("[data-co-next-step]")) { goToStep(2); return; }
      if (e.target.closest("[data-co-edit-delivery]")) { goToStep(1); return; }
      const q = e.target.closest("[data-cp-qty]");
      if (q) {
        const idx = Number(q.dataset.cpQty);
        if (items[idx]) {
          const d = Number(q.dataset.d);
          const p = PRODUCTS.find(x => x.id === items[idx].id);
          const maxStock = getStock(p);
          const nextQty = Math.max(1, items[idx].qty + d);
          if (d > 0 && nextQty > maxStock) { toast(`Only ${maxStock} available in showroom stock`); return; }
          items[idx].qty = nextQty;
          syncTotals();
        }
        return;
      }
      const r = e.target.closest("[data-cp-remove]");
      if (r) { items.splice(Number(r.dataset.cpRemove), 1); syncTotals(); return; }
      const chip = e.target.closest("[data-cp-chip]");
      if (chip) {
        couponCode = couponCode === chip.dataset.cpChip ? "" : chip.dataset.cpChip;
        if (couponInput) couponInput.value = couponCode;
        syncTotals();
        return;
      }
      if (e.target.closest("[data-cp-apply-coupon]")) {
        couponCode = (couponInput ? couponInput.value : "").trim().toUpperCase();
        syncTotals();
        return;
      }
      const suf = e.target.closest("[data-upi-suffix]");
      if (suf) {
        const upi = $("#pay-upi", form);
        if (upi) {
          const base = upi.value.trim().split("@")[0] || "customer";
          upi.value = base + suf.dataset.upiSuffix;
          upi.focus();
        }
      }
    });

    /* Delivery mode toggle */
    $$("input[name=deliveryMode]", form).forEach(r => r.addEventListener("change", () => {
      $$(".co-fulfil-card", form).forEach(c => c.classList.toggle("is-active", $("input", c).checked));
      const pickup = r.value.startsWith("Showroom Pickup");
      const addrRow = $("[data-addr-row]", form);
      if (addrRow) addrRow.hidden = pickup;
      $$("[data-addr-field]", form).forEach(f => {
        f.hidden = pickup;
        const inp = $("input", f);
        if (inp && f.querySelector("label").getAttribute("for") !== "cp-landmark") inp.required = !pickup;
      });
    }));

    /* Payment method tabs */
    $$("input[name=paymentMethod]", form).forEach(r => r.addEventListener("change", () => {
      const val = r.value;
      $$(".co-pay-tab", form).forEach(t => t.classList.toggle("is-active", $("input", t).checked));
      $$("[data-pay-panel]", form).forEach(p => p.classList.toggle("is-active", p.dataset.payPanel === val));
      syncTotals();
    }));
    const codOptionEl = $("[data-cod-option]", form);
    if (codOptionEl) {
      codOptionEl.addEventListener("click", e => {
        if (codOptionEl.classList.contains("is-disabled")) {
          e.preventDefault();
          toast(getCodUnavailableMsg());
        }
      });
    }

    /* Card formatting */
    const cardNum = $("[data-card-num]", form);
    if (cardNum) {
      cardNum.addEventListener("input", () => {
        const digits = cardNum.value.replace(/\D/g, "").slice(0, 16);
        cardNum.value = digits.replace(/(.{4})/g, "$1 ").trim();
      });
    }
    const cardExp = $("[data-card-exp]", form);
    if (cardExp) {
      cardExp.addEventListener("input", () => {
        const digits = cardExp.value.replace(/\D/g, "").slice(0, 4);
        cardExp.value = digits.length > 2 ? digits.slice(0, 2) + "/" + digits.slice(2) : digits;
      });
    }

    $$(".field", form).forEach(f => {
      const i = $("input, select, textarea", f);
      if (i) i.addEventListener("blur", () => { if (i.value) validateField(f); });
      if (i) i.addEventListener("input", () => { if (f.classList.contains("has-error")) validateField(f); });
    });

    const coErrEl = $("[data-co-error]", form);
    const setCoErr = msg => {
      if (!coErrEl) return;
      coErrEl.textContent = msg || "";
      coErrEl.hidden = !msg;
    };

    form.addEventListener("submit", async e => {
      e.preventDefault();
      setCoErr("");
      if (!Account.user) {
        pendingStep2 = true;
        setCoErr("Please sign in to complete your payment.");
        toast("Please sign in to make payment");
        openAuthModal("login");
        return;
      }
      if (!validateStep1()) { goToStep(1); return; }

      const method = getPaymentMethod();
      if (method === "Pay on Delivery" && !isCartCodEligible()) {
        syncCodAvailability();
        setCoErr("Pay on Delivery is not available for the selected products. Please choose UPI, Card, or Net Banking.");
        return;
      }
      let paymentDetail = method;
      if (method === "UPI") {
        const upiInp = $("#pay-upi", form);
        const v = upiInp.value.trim();
        const f = upiInp.closest(".field");
        if (!v || !/^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(v)) {
          f.classList.add("has-error");
          $(".error", f).textContent = "Please enter a valid UPI ID (for example name@okicici).";
          upiInp.focus();
          return;
        }
        f.classList.remove("has-error");
        paymentDetail = `UPI (${v})`;
      } else if (method === "Card") {
        const num = $("#pay-card-num", form), nm = $("#pay-card-name", form), exp = $("#pay-card-exp", form), cvv = $("#pay-card-cvv", form);
        const rawNum = num.value.replace(/\s+/g, "");
        const checkField = (inp, cond, msg) => {
          const f = inp.closest(".field");
          f.classList.toggle("has-error", !cond);
          $(".error", f).textContent = cond ? "" : msg;
          return cond;
        };
        const okC = [
          checkField(num, luhnValid(rawNum), "Enter a valid 16-digit card number."),
          checkField(nm, nm.value.trim().length >= 2, "Enter the name printed on card."),
          checkField(exp, expiryValid(exp.value.trim()), "Enter a valid, non-expired MM/YY."),
          checkField(cvv, /^\d{3,4}$/.test(cvv.value.trim()), "Enter a 3 or 4 digit CVV.")
        ].every(Boolean);
        if (!okC) { const first = $('[data-pay-panel="Card"] .has-error input', form); if (first) first.focus(); return; }
        paymentDetail = `Card ending in ${rawNum.slice(-4)}`;
      } else if (method === "Net Banking") {
        paymentDetail = `Net Banking (${$("#pay-bank", form).value})`;
      }

      const data = Object.fromEntries(new FormData(form).entries());
      const totals = syncTotals();
      submitBtn.disabled = true;
      submitText.textContent = method === "Pay on Delivery" ? "Confirming order..." : "Processing payment...";

      const fullAddress = data.deliveryMode.startsWith("Showroom Pickup")
        ? "Showroom Pickup at 274, WGC Road, Thoothukudi 628002"
        : `${data.address}${data.landmark ? ", " + data.landmark : ""}`;

      // 1. Primary production path: Authoritative server-side order & inventory decrement
      try {
        const res = await fetch("/api/orders", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items: items.map(x => ({ id: x.id, size: x.size || "Standard", qty: Number(x.qty) || 1 })),
            coupon: totals.coupon || "",
            customer: {
              name: data.name,
              phone: data.phone,
              email: data.email || "",
              address: fullAddress,
              city: data.city || "Thoothukudi",
              pin: data.pin || "628002",
              notes: data.deliveryMode || "Home Delivery and Setup",
              payment: paymentDetail
            }
          })
        });
        const ct = res.headers.get("content-type") || "";
        if (ct.includes("application/json")) {
          const payload = await res.json().catch(() => ({}));
          if (!res.ok) {
            submitBtn.disabled = false;
            syncTotals();
            if (res.status === 401) {
              Account.save(null);
              pendingStep2 = true;
              setCoErr("Please sign in to complete your payment.");
              toast("Please sign in to make payment");
              openAuthModal("login");
              return;
            }
            setCoErr(payload.error || "Unable to complete order. Please check your details.");
            return;
          }
          const orderObj = payload.order;
          orderObj.customer.deliveryMode = data.deliveryMode;
          // Sync local stock immediately
          (orderObj.items || []).forEach(it => {
            const p = PRODUCTS.find(x => x.id === it.id);
            if (p && typeof p.stock === "number") p.stock = Math.max(0, p.stock - it.qty);
          });
          try {
            const localOrders = JSON.parse(localStorage.getItem("pcn-orders") || "[]");
            localOrders.push(orderObj);
            localStorage.setItem("pcn-orders", JSON.stringify(localOrders.slice(-30)));
            sessionStorage.removeItem("pcn-checkout");
          } catch (_) {}
          if (fromCart) Cart.clear();
          showConfirmation(orderObj);
          return;
        }
      } catch (_) {}

      // 2. Offline / static preview fallback
      const orderId = "PCN-" + Math.floor(100000 + Math.random() * 900000);
      const orderObj = {
        orderId,
        status: "Confirmed",
        items: items.map(x => {
          const p = PRODUCTS.find(pr => pr.id === x.id) || {};
          return { ...x, name: p.name || x.id, price: getUnitPrice(p, x.size) };
        }),
        subtotal: totals.sum,
        discount: totals.discount,
        coupon: totals.coupon,
        gst: calcGst(totals.total),
        total: totals.total,
        customer: {
          name: data.name,
          phone: data.phone,
          email: data.email || "",
          deliveryMode: data.deliveryMode,
          address: data.deliveryMode.startsWith("Showroom Pickup")
            ? fullAddress
            : `${fullAddress}, ${data.city} ${data.pin}`,
          payment: paymentDetail
        },
        at: new Date().toISOString()
      };
      try {
        const orders = JSON.parse(localStorage.getItem("pcn-orders") || "[]");
        orders.push(orderObj);
        localStorage.setItem("pcn-orders", JSON.stringify(orders.slice(-30)));
        sessionStorage.removeItem("pcn-checkout");
      } catch (err) {}
      if (fromCart) Cart.clear();
      showConfirmation(orderObj);
    });

    const orderParam = new URLSearchParams(location.search).get("order");
    if (orderParam) {
      if (SSR && SSR.trackedOrder && SSR.trackedOrder.orderId === orderParam) {
        showConfirmation(SSR.trackedOrder);
        return;
      }
      const found = Account.orders().find(o => o.orderId === orderParam);
      if (found) {
        showConfirmation(found);
        return;
      }
      if (orderParam.startsWith("PCN-")) {
        fetch(`/api/orders/track/${encodeURIComponent(orderParam)}`, { credentials: "include" })
          .then(r => (r.ok ? r.json() : null))
          .then(d => { if (d && d.order) showConfirmation(d.order); })
          .catch(() => {});
      }
    }

    prefillUser();
    syncTotals();
    setStep(1);
    window.addEventListener("pcn-account-change", prefillUser);
    window.addEventListener("pcn-products-synced", syncTotals);
    window.addEventListener("storage", e => {
      if (e.key === Account.key) { Account.load(); prefillUser(); }
      if (e.key === "pcn-admin-products") {
        try {
          const saved = JSON.parse(localStorage.getItem("pcn-admin-products") || "null");
          if (Array.isArray(saved) && saved.length) {
            PRODUCTS.splice(0, PRODUCTS.length, ...keepPricedProducts(saved));
            syncTotals();
          }
        } catch (_) {}
      }
    });
  }

  /* ------------------------------------------------------------------
     Dedicated Profile Page (profile.html)
     ------------------------------------------------------------------ */
  function profilePage() {
    const root = $("[data-profile-page]");
    if (!root) return;
    renderProfile();
    const initialTab = (location.hash || "").replace(/^#/, "");
    if (initialTab) setProfileTab(initialTab);
    window.addEventListener("hashchange", () => {
      const tab = (location.hash || "").replace(/^#/, "") || "info";
      setProfileTab(tab);
    });
    window.addEventListener("pcn-account-change", () => {
      renderProfile();
    });
  }

  /* ------------------------------------------------------------------
     Init
     ------------------------------------------------------------------ */
  renderLayout();
  timelineLine();
  fillDynamic();
  featuredProducts();
  headerBehaviour();
  pageTransitions();
  enquiryEvents();
  quickViewEvents();
  homeSearch();
  collectionsPage();
  checkoutPage();
  profilePage();
  sleepFinder();
  testimonials();
  lightbox();
  forms();
  faq();
  galleryFilter();
  heroSlider();
  horizontalScroll();
  parallax();
  cursor();
  magnetic();
  intro(() => { revealHero(); reveals(); });

  /* Live Backend Sync: Products, Real JWT Session, and Member Orders */
  (async function syncBackendState() {
    if (SSR && SSR.ssr) return;
    // 1. Sync live catalogue & real inventory from Supabase
    try {
      const res = await fetch("/api/products");
      const ct = res.headers.get("content-type") || "";
      if (res.ok && ct.includes("application/json")) {
        const data = await res.json();
        if (Array.isArray(data.products) && data.products.length) {
          PRODUCTS.splice(0, PRODUCTS.length, ...keepPricedProducts(data.products));
          featuredProducts();
          if ($("[data-products]")) collectionsPage();
          if ($("[data-profile-page]")) renderProfile();
          Cart.render();
          Wishlist.render();
          window.dispatchEvent(new CustomEvent("pcn-products-synced"));
          reveals();
        }
      }
    } catch (_) {}

    // 2. Sync real JWT session & member orders from Supabase
    try {
      const meRes = await fetch("/api/auth/me", { credentials: "include" });
      const meCt = meRes.headers.get("content-type") || "";
      if (meCt.includes("application/json")) {
        if (meRes.ok) {
          const meData = await meRes.json();
          if (meData && meData.user) {
            Account.save({ ...meData.user, tier: "Member" });
            const ordRes = await fetch("/api/orders/mine", { credentials: "include" });
            if (ordRes.ok) {
              const ordData = await ordRes.json();
              if (Array.isArray(ordData.orders)) {
                Account.remoteOrders = ordData.orders;
                if ($("[data-profile-page]")) renderProfile();
              }
            }
          }
        } else if (meRes.status === 401 && Account.user) {
          // Server session expired or signed out: clear stale browser state
          Account.remoteOrders = null;
          Account.save(null);
          if ($("[data-profile-page]")) renderProfile();
        }
      }
    } catch (_) {}
  })();
})();
