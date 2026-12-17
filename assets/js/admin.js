/* ==========================================================================
   PCNF Admin Panel Logic (Hybrid Production API + Local Storefront Sync)
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_PRODUCTS = "pcn-admin-products";
  const STORAGE_COUPONS = "pcn-admin-coupons";
  const STORAGE_SESSION = "pcn-admin-session";
  const STORAGE_ORDERS = "pcn-orders";
  const STORAGE_USERS = "pcn-users";
  const ADMIN_EMAIL = "pchinnakannunadarfirm@gmail.com";
  const ADMIN_SALT = "pcnf-admin-v1:";
  const ADMIN_HASH = "28e5d3021ad1609dc1d483607a2d204d801d21a67269b3ad8df16e9904a6f81c";

  async function sha256Hex(str) {
    const bytes = new TextEncoder().encode(str);
    if (window.crypto && window.crypto.subtle) {
      const buf = await window.crypto.subtle.digest("SHA-256", bytes);
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    const K = [
      1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,
      3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,
      3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,
      2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,
      666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,
      2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,
      430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,
      1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298
    ];
    let H = [1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225];
    const l = bytes.length * 8;
    const padded = new Uint8Array((((bytes.length + 9) + 63) >> 6) << 6);
    padded.set(bytes);
    padded[bytes.length] = 0x80;
    const view = new DataView(padded.buffer);
    view.setUint32(padded.length - 4, l >>> 0, false);
    const rr = (n, x) => (x >>> n) | (x << (32 - n));
    const W = new Uint32Array(64);
    for (let o = 0; o < padded.length; o += 64) {
      for (let i = 0; i < 16; i++) W[i] = view.getUint32(o + i * 4, false);
      for (let i = 16; i < 64; i++) {
        const s0 = rr(7, W[i - 15]) ^ rr(18, W[i - 15]) ^ (W[i - 15] >>> 3);
        const s1 = rr(17, W[i - 2]) ^ rr(19, W[i - 2]) ^ (W[i - 2] >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = rr(6, e) ^ rr(11, e) ^ rr(25, e);
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
        const S0 = rr(2, a) ^ rr(13, a) ^ rr(22, a);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H = H.map((v, i) => (v + [a, b, c, d, e, f, g, h][i]) >>> 0);
    }
    return H.map((v) => v.toString(16).padStart(8, "0")).join("");
  }

  async function verifyStaticAdmin(email, password) {
    if (email !== ADMIN_EMAIL) return false;
    return (await sha256Hex(ADMIN_SALT + password)) === ADMIN_HASH;
  }

  const loginView = document.getElementById("loginView");
  const dashboardView = document.getElementById("dashboardView");
  const loginForm = document.getElementById("adminLoginForm");
  const loginError = document.getElementById("loginError");
  const loginSubmitBtn = document.getElementById("loginSubmitBtn");
  const adminLoginSubtitle = document.getElementById("adminLoginSubtitle");
  const otpForm = document.getElementById("adminOtpForm");
  const otpInput = document.getElementById("adminOtpInput");
  const otpNotice = document.getElementById("otpNotice");
  const otpError = document.getElementById("otpError");
  const otpVerifyBtn = document.getElementById("otpVerifyBtn");
  const otpResendBtn = document.getElementById("otpResendBtn");
  const otpBackBtn = document.getElementById("otpBackBtn");
  let otpCooldownTimer = null;
  const modeBadge = document.getElementById("modeBadge");
  const logoutBtn = document.getElementById("logoutBtn");

  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");
  const productGrid = document.getElementById("productGrid");
  const productCount = document.getElementById("productCount");
  const emptyState = document.getElementById("emptyState");

  const productModal = document.getElementById("productModal");
  const productForm = document.getElementById("productForm");
  const modalTitle = document.getElementById("modalTitle");
  const addProductBtn = document.getElementById("addProductBtn");
  const prodImageInput = document.getElementById("prodImage");
  const prodImagePreviewWrap = document.getElementById("prodImagePreviewWrap");
  const prodImagePreview = document.getElementById("prodImagePreview");
  const sizePresetGroups = document.getElementById("sizePresetGroups");
  const selectedSizesList = document.getElementById("selectedSizesList");
  const customSizeLabel = document.getElementById("customSizeLabel");
  const customSizeWidth = document.getElementById("customSizeWidth");
  const customSizeHeight = document.getElementById("customSizeHeight");
  const addCustomDimBtn = document.getElementById("addCustomDimBtn");
  const customSizeText = document.getElementById("customSizeText");
  const addCustomTextBtn = document.getElementById("addCustomTextBtn");
  const prodSizesHidden = document.getElementById("prodSizes");
  const prodCategorySelect = document.getElementById("prodCategory");
  const categorySpecsWrap = document.getElementById("categorySpecsWrap");
  const categorySpecsTitle = document.getElementById("categorySpecsTitle");
  const categorySpecsFields = document.getElementById("categorySpecsFields");
  const sizeSectionLabel = document.getElementById("sizeSectionLabel");
  const customDimBlock = document.getElementById("customDimBlock");
  const customTextLabel = document.getElementById("customTextLabel");

  const inventorySearch = document.getElementById("inventorySearch");
  const stockFilter = document.getElementById("stockFilter");
  const inventoryGrid = document.getElementById("inventoryGrid");
  const inventoryEmpty = document.getElementById("inventoryEmpty");
  const lowStockSearch = document.getElementById("lowStockSearch");
  const lowStockFilter = document.getElementById("lowStockFilter");
  const lowStockGrid = document.getElementById("lowStockGrid");
  const lowStockEmpty = document.getElementById("lowStockEmpty");
  const lowStockTabBadge = document.getElementById("lowStockTabBadge");
  const highSellingSearch = document.getElementById("highSellingSearch");
  const highSellingSort = document.getElementById("highSellingSort");
  const highSellingGrid = document.getElementById("highSellingGrid");
  const highSellingEmpty = document.getElementById("highSellingEmpty");
  const highSellingTabBadge = document.getElementById("highSellingTabBadge");
  const kpiLowStockCard = document.getElementById("kpiLowStockCard");

  const orderSearch = document.getElementById("orderSearch");
  const orderStatusFilter = document.getElementById("orderStatusFilter");
  const orderGrid = document.getElementById("orderGrid");
  const orderEmpty = document.getElementById("orderEmpty");

  const customerSearch = document.getElementById("customerSearch");
  const customerGrid = document.getElementById("customerGrid");
  const customerEmpty = document.getElementById("customerEmpty");
  const enquirySearch = document.getElementById("enquirySearch");
  const enquiryStatusFilter = document.getElementById("enquiryStatusFilter");
  const enquiryGrid = document.getElementById("enquiryGrid");
  const enquiryEmpty = document.getElementById("enquiryEmpty");

  const couponsTabBadge = document.getElementById("couponsTabBadge");
  const couponSearch = document.getElementById("couponSearch");
  const addCouponBtn = document.getElementById("addCouponBtn");
  const couponGrid = document.getElementById("couponGrid");
  const couponEmpty = document.getElementById("couponEmpty");
  const couponModal = document.getElementById("couponModal");
  const couponModalTitle = document.getElementById("couponModalTitle");
  const couponForm = document.getElementById("couponForm");
  const couponTypeEl = document.getElementById("couponType");
  const couponValueLabel = document.getElementById("couponValueLabel");
  const couponMaxWrap = document.getElementById("couponMaxWrap");

  const deleteModal = document.getElementById("deleteModal");
  const deleteProductName = document.getElementById("deleteProductName");
  const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");
  const toastEl = document.getElementById("adminToast");

  let useApi = false;
  let products = [];
  let coupons = [];
  let customers = [];
  let orders = [];
  let enquiries = [];
  let pendingDeleteId = null;
  let toastTimer = null;
  let selectedSizes = [];
  let editingExtraSpecs = {};

  function normSearchText(s) {
    return String(s == null ? "" : s).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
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

  function fuzzyScoreFields(query, rawFields) {
    const qNorm = normSearchText(query);
    if (!qNorm) return 1;
    const tokens = qNorm.split(" ").filter(Boolean);
    if (!tokens.length) return 1;
    const fields = rawFields.map((raw, idx) => {
      const norm = normSearchText(raw);
      return { norm, words: norm ? norm.split(" ") : [], compact: norm.replace(/\s+/g, ""), weight: idx === 0 ? 3 : 1.5 };
    });
    let total = 0;
    for (let t = 0; t < tokens.length; t++) {
      const tok = tokens[t];
      let tokBest = 0;
      for (let f = 0; f < fields.length; f++) {
        const { norm, words, compact, weight } = fields[f];
        if (!norm) continue;
        let sc = 0;
        for (let i = 0; i < words.length; i++) {
          const w = words[i];
          if (w === tok) { sc = 100; break; }
          if (w.startsWith(tok)) sc = Math.max(sc, 88);
          else if (tok.length >= 3 && w.includes(tok)) sc = Math.max(sc, 72);
        }
        if (sc < 88 && tok.length >= 3 && compact.includes(tok)) sc = Math.max(sc, 74);
        if (sc < 72 && tok.length >= 4) {
          const maxD = tok.length >= 7 ? 2 : 1;
          for (let i = 0; i < words.length; i++) {
            const w = words[i];
            if (w.length < 3) continue;
            const d = damerauDist(tok, w, maxD);
            if (d <= maxD) { sc = Math.max(sc, d === 1 ? 66 : 52); continue; }
            if (w.length > tok.length + maxD && (tok.length >= 5 || tok[0] === w[0])) {
              const dPref = Math.min(
                damerauDist(tok, w.slice(0, tok.length), 1),
                damerauDist(tok, w.slice(0, Math.min(w.length, tok.length + 1)), 1)
              );
              if (dPref <= 1) sc = Math.max(sc, 60);
            }
          }
        }
        if (sc > 0) tokBest = Math.max(tokBest, sc * weight);
      }
      if (tokBest === 0) return 0;
      total += tokBest;
    }
    if (fields[0] && fields[0].norm.includes(qNorm)) total += 100;
    return total;
  }

  const MATTRESS_BED_GROUPS = [
    { label: "Single", options: [{ text: "75x36", value: "Single (75x36)" }, { text: "72x30", value: "Single (72x30)" }] },
    { label: "Double", options: [{ text: "75x48", value: "Double (75x48)" }] },
    { label: "Queen", options: [{ text: "75x60", value: "Queen (75x60)" }, { text: "78x60", value: "Queen (78x60)" }] },
    { label: "King", options: [{ text: "75x72", value: "King (75x72)" }, { text: "78x72", value: "King (78x72)" }] }
  ];

  const CATEGORY_FORMS = {
    mattresses: {
      title: "Mattress Details",
      sizeLabel: "Available Mattress Sizes (click to toggle)",
      showDimBuilder: true,
      customPlaceholder: "e.g. 6 inch, 8 inch, Custom Round",
      sizeGroups: MATTRESS_BED_GROUPS,
      fields: [
        { key: "Comfort", label: "Firmness / Comfort", type: "select", options: ["", "Firm", "Orthopaedic Firm", "Medium Firm", "Medium", "Medium Soft", "Soft", "Plush"], mapsTo: "firmness" },
        { key: "Construction", label: "Mattress Type / Core", type: "select", options: ["", "Pocket Spring", "Bonnell Spring", "Natural Latex", "Memory Foam", "Orthopedic Foam", "Rubberised Coir"], mapsTo: "type" },
        { key: "Thickness", label: "Thickness Options", type: "text", placeholder: "e.g. 6, 8, and 10 inch" },
        { key: "Warranty", label: "Warranty Period", type: "text", placeholder: "e.g. 10 Years or Up to 8+2 Years" }
      ]
    },
    beds: {
      title: "Cot / Bed Details",
      sizeLabel: "Available Bed Sizes (click to toggle)",
      showDimBuilder: true,
      customPlaceholder: "e.g. Queen with Hydraulic Storage",
      sizeGroups: MATTRESS_BED_GROUPS,
      fields: [
        { key: "Storage", label: "Storage Type", type: "select", options: ["", "Box Storage", "Hydraulic / Pneumatic Lift", "Drawer Storage", "Motorized Lift Up Storage", "Half Drawer Half Manual", "No Storage"] },
        { key: "Frame", label: "Material / Frame", type: "select", options: ["", "Engineered Wood", "Solid Sheesham Wood", "Solid Rubberwood", "Metal + Wood", "Upholstered Frame"] },
        { key: "Finish", label: "Finish / Colour", type: "text", placeholder: "e.g. Dark Walnut & Ivory" },
        { key: "Headboard", label: "Headboard Style", type: "text", placeholder: "e.g. Quilted upholstery, LED shelf" }
      ]
    },
    "lockers-locks": {
      title: "Locker & Safe Specifications",
      sizeLabel: "Available Lock / Capacity Variants",
      showDimBuilder: false,
      customPlaceholder: "e.g. 40L (Digi+Bio), 100L (KL)",
      sizeGroups: [
        { label: "Lock Type", options: [{ text: "Key Lock (KL)", value: "Key Lock (KL)" }, { text: "Digital (Digi)", value: "Digital (Digi)" }, { text: "Digi + Key Lock", value: "Digi + KL" }, { text: "Digi + Biometric", value: "Digi + Bio" }, { text: "Digi + Bio + Face", value: "Digi + Bio + Face" }] },
        { label: "Capacity", options: [{ text: "15L", value: "15L" }, { text: "30L", value: "30L" }, { text: "40L", value: "40L" }, { text: "55L", value: "55L" }, { text: "100L", value: "100L" }, { text: "160L", value: "160L" }] }
      ],
      fields: [
        { key: "Strength", label: "Security / Strength Rating", type: "select", options: ["", "10X Standard Strength", "100X Moderate Strength", "200X High Strength", "300X Extreme Burglary Resistant", "60 Min Fire Resistant", "90 Min Fire Resistant", "120 Min Fire Resistant"] },
        { key: "Lock", label: "Locking Mechanism", type: "select", options: ["", "Key Lock", "Digital Keypad", "Digital + Key Lock", "Digital + Biometric", "Digital + Biometric + Key Lock", "Digital + Biometric + Face", "Combination Lock"] },
        { key: "Volume", label: "Capacity & Weight", type: "text", placeholder: "e.g. 40 L (20 kg)" },
        { key: "Size", label: "Outer Dimensions (H x W x D)", type: "text", placeholder: "e.g. 42 x 35 x 35 cm" }
      ]
    },
    sofas: {
      title: "Sofa & Seating Details",
      sizeLabel: "Available Seating Configurations",
      showDimBuilder: false,
      customPlaceholder: "e.g. L-Shaped 5 Seater with Chaise",
      sizeGroups: [
        { label: "Seating", options: [{ text: "1 Seater", value: "1 Seater" }, { text: "2 Seater", value: "2 Seater" }, { text: "3 Seater", value: "3 Seater" }, { text: "3 + 2 Set", value: "3 + 2 Set" }, { text: "3 + 1 + 1 Set", value: "3 + 1 + 1 Set" }] },
        { label: "Special", options: [{ text: "Sofa-Cum-Bed", value: "Sofa-Cum-Bed" }, { text: "1 Seater Recliner", value: "1 Seater Recliner" }, { text: "L-Shaped", value: "L-Shaped" }] }
      ],
      fields: [
        { key: "Upholstery", label: "Upholstery Material", type: "select", options: ["", "Fabric", "Synthetic Leather", "Pure Leather Touchpoints", "Boucle Fabric", "Suede Fabric", "Fabric + Synthetic Leather"] },
        { key: "Frame", label: "Frame Material", type: "select", options: ["", "Seasoned Solid Wood", "Pinewood & Plywood", "Engineered & Solid Wood", "Metal Recliner Frame"] },
        { key: "Mechanism", label: "Style / Mechanism", type: "select", options: ["", "Fixed Sofa", "Manual Recliner", "Power Recliner with USB", "Sofa-Cum-Bed with Storage"] },
        { key: "Shades", label: "Available Colours", type: "text", placeholder: "e.g. Beige, Charcoal, Tan, Blue" }
      ]
    },
    storage: {
      title: "Wardrobe & Almirah Specifications",
      sizeLabel: "Available Door / Wardrobe Configurations",
      showDimBuilder: true,
      customPlaceholder: "e.g. 3 Door with Mirror & OHU",
      sizeGroups: [
        { label: "Doors", options: [{ text: "2 Door", value: "2 Door" }, { text: "3 Door", value: "3 Door" }, { text: "4 Door", value: "4 Door" }, { text: "Sliding Door", value: "Sliding Door" }] },
        { label: "Variants", options: [{ text: "2 Door with Mirror", value: "2 Door with Mirror" }, { text: "3 Door Locker", value: "3 Door Locker" }, { text: "3 Door Locker + Drawer", value: "3 Door Locker + Drawer" }] }
      ],
      fields: [
        { key: "Material", label: "Body Material", type: "select", options: ["", "CRCA Steel", "Hardened CRCA Steel", "Engineered Wood", "Modular Steel + Glass"] },
        { key: "Security", label: "Locking & Locker", type: "select", options: ["", "Internal Locker Included", "3-Point Lock + Numeric Locker", "High-Security EXS Lock", "Central Lock", "Slam-Shut Lock"] },
        { key: "Mirror", label: "Mirror Option", type: "select", options: ["", "Included", "Optional Add-on", "Without Mirror"] },
        { key: "Size", label: "Dimensions (H x W x D cm)", type: "text", placeholder: "e.g. 195 x 135 x 51 cm" }
      ]
    },
    office: {
      title: "Dining, Study & Office Details",
      sizeLabel: "Available Configurations / Sizes",
      showDimBuilder: true,
      customPlaceholder: "e.g. 6 Seater Set, 120x60 cm Desk",
      sizeGroups: [
        { label: "Dining", options: [{ text: "4 Seater", value: "4 Seater" }, { text: "4 to 6 Seater", value: "4 to 6 Seater" }, { text: "6 Seater Set", value: "6 Seater Set" }, { text: "8 Seater Set", value: "8 Seater Set" }] },
        { label: "Chairs / Desks", options: [{ text: "Mid Back", value: "Mid Back" }, { text: "High Back", value: "High Back" }, { text: "Standard", value: "Standard" }] }
      ],
      fields: [
        { key: "Top", label: "Top / Primary Material", type: "select", options: ["", "Solid Sheesham Wood", "Tempered Glass", "Sintered Stone", "Artificial Marble", "Engineered Wood", "Mesh & Fabric", "Leatherette & Metal"] },
        { key: "Seating", label: "Type / Capacity", type: "text", placeholder: "e.g. 6 Seater, Up to 29 pairs, WFH Desk" },
        { key: "Finish", label: "Finish / Colour", type: "text", placeholder: "e.g. Walnut, Wenge, Black, White Gold" },
        { key: "Size", label: "Dimensions (cm)", type: "text", placeholder: "e.g. 180 x 89 x 76 cm" }
      ]
    },
    travel: {
      title: "Bags & Luggage Details",
      sizeLabel: "Available Luggage / Bag Sizes",
      showDimBuilder: false,
      customPlaceholder: "e.g. Set of 3 (Cabin + Medium + Large)",
      sizeGroups: [
        { label: "Trolleys", options: [{ text: "Cabin (55 cm)", value: "Cabin" }, { text: "Medium (68 cm)", value: "Medium" }, { text: "Large (79 cm)", value: "Large" }, { text: "Set of 3", value: "Set of 3" }] },
        { label: "Backpacks", options: [{ text: "Standard", value: "Standard" }, { text: "Large (Laptop)", value: "Large" }] }
      ],
      fields: [
        { key: "Shell", label: "Shell / Material", type: "select", options: ["", "Polycarbonate Hard Shell", "Polypropylene Hard Shell", "Durable Polyester Soft Shell", "Water-Resistant Nylon"] },
        { key: "Wheels", label: "Wheels / Carry Type", type: "select", options: ["", "4 Spinner Wheels", "8 Dual-Spinner Wheels", "Shoulder Backpack"] },
        { key: "Lock", label: "Lock Type", type: "select", options: ["", "TSA Combination Lock", "3-Digit Number Lock", "Standard Zipper"] },
        { key: "Warranty", label: "Brand Warranty", type: "text", placeholder: "e.g. 3 Years International Warranty" }
      ]
    },
    "home-essentials": {
      title: "Home Essentials & Sleep Accessories Details",
      sizeLabel: "Available Sizes / Profiles",
      showDimBuilder: true,
      customPlaceholder: "e.g. Pair (Set of 2), King (78x72)",
      sizeGroups: [
        { label: "Protectors", options: [{ text: "Single 72x36", value: "Single (72x36)" }, { text: "Queen 75x60", value: "Queen (75x60)" }, { text: "Queen 78x60", value: "Queen (78x60)" }, { text: "King 75x72", value: "King (75x72)" }, { text: "King 78x72", value: "King (78x72)" }] },
        { label: "Pillows", options: [{ text: "Standard (27x17)", value: "Standard (27x17)" }, { text: "Regular", value: "Regular" }, { text: "Slim", value: "Slim" }, { text: "Contour", value: "Contour" }] }
      ],
      fields: [
        { key: "Type", label: "Item Type", type: "select", options: ["", "Pillow", "Waterproof Mattress Protector", "Bedding / Comforter", "Living / Media Decor Unit"] },
        { key: "Fill", label: "Fill / Material", type: "text", placeholder: "e.g. Memory Foam, Nexa Foam, Cotton Blend" },
        { key: "Care", label: "Care / Feature", type: "text", placeholder: "e.g. Machine washable, Primary cover included" },
        { key: "Colours", label: "Available Colours", type: "text", placeholder: "e.g. Beige & Grey, White" }
      ]
    }
  };

  function renderCategoryFormControls(catId, existingSpecs = {}, product = null) {
    const cfg = CATEGORY_FORMS[catId] || CATEGORY_FORMS["home-essentials"];
    if (categorySpecsWrap && categorySpecsFields) {
      categorySpecsWrap.hidden = false;
      if (categorySpecsTitle) categorySpecsTitle.textContent = cfg.title;

      const usedKeys = new Set(cfg.fields.map((f) => f.key));
      editingExtraSpecs = {};
      Object.entries(existingSpecs || {}).forEach(([k, v]) => {
        if (!usedKeys.has(k) && v != null && String(v).trim()) {
          editingExtraSpecs[k] = String(v).trim();
        }
      });

      categorySpecsFields.innerHTML = cfg.fields
        .map((f) => {
          let curVal = existingSpecs && existingSpecs[f.key] != null ? String(existingSpecs[f.key]) : "";
          if (!curVal && product && f.mapsTo && product[f.mapsTo]) {
            const raw = String(product[f.mapsTo]).toLowerCase();
            curVal = (f.options || []).find((o) => o.toLowerCase().includes(raw)) || product[f.mapsTo];
          }
          if (f.type === "select") {
            const opts = (f.options || []).slice();
            if (curVal && !opts.includes(curVal)) opts.push(curVal);
            return `<div class="admin-field">
              <label for="catSpec_${esc(f.key)}">${esc(f.label)}</label>
              <select id="catSpec_${esc(f.key)}" data-cat-spec="${esc(f.key)}" data-maps-to="${esc(f.mapsTo || "")}">
                ${opts.map((o) => `<option value="${esc(o)}"${o === curVal ? " selected" : ""}>${o ? esc(o) : "Select..."}</option>`).join("")}
              </select>
            </div>`;
          }
          return `<div class="admin-field">
            <label for="catSpec_${esc(f.key)}">${esc(f.label)}</label>
            <input type="text" id="catSpec_${esc(f.key)}" data-cat-spec="${esc(f.key)}" data-maps-to="${esc(f.mapsTo || "")}" value="${esc(curVal)}" placeholder="${esc(f.placeholder || "")}">
          </div>`;
        })
        .join("");
    }

    if (sizeSectionLabel) sizeSectionLabel.textContent = cfg.sizeLabel;
    if (customDimBlock) customDimBlock.hidden = !cfg.showDimBuilder;
    if (customSizeText) customSizeText.placeholder = cfg.customPlaceholder || "e.g. Custom variant";
    if (customTextLabel) {
      customTextLabel.textContent = cfg.showDimBuilder ? "Other Variant / Custom Label" : "Add Custom Variant / Size";
    }
    if (sizePresetGroups) {
      sizePresetGroups.innerHTML = (cfg.sizeGroups || [])
        .map(
          (g) => `<div class="admin-size-group">
            <span class="admin-size-group-label">${esc(g.label)}</span>
            <div class="admin-size-pills">
              ${g.options.map((opt) => `<button type="button" class="admin-size-pill" data-size-preset="${esc(opt.value)}">${esc(opt.text)}</button>`).join("")}
            </div>
          </div>`
        )
        .join("");
    }
    renderSelectedSizes();
  }

  function collectCategoryDetails(catId) {
    const specs = { ...editingExtraSpecs };
    let firmness = null;
    let type = null;
    if (categorySpecsFields) {
      categorySpecsFields.querySelectorAll("[data-cat-spec]").forEach((el) => {
        const key = el.getAttribute("data-cat-spec");
        const mapsTo = el.getAttribute("data-maps-to");
        const val = (el.value || "").trim();
        if (val) {
          specs[key] = val;
          if (mapsTo === "firmness") {
            const low = val.toLowerCase();
            firmness = low.includes("soft") || low.includes("plush") ? "soft" : low.includes("firm") ? "firm" : "medium";
          } else if (mapsTo === "type") {
            type = val.toLowerCase().includes("spring") ? "spring" : "foam";
          }
        }
      });
    }
    if (catId !== "mattresses") {
      firmness = null;
      type = null;
    }
    return { specs, firmness, type };
  }

  function renderSelectedSizes() {
    if (prodSizesHidden) prodSizesHidden.value = selectedSizes.join(", ");
    if (sizePresetGroups) {
      sizePresetGroups.querySelectorAll("[data-size-preset]").forEach((btn) => {
        const val = btn.getAttribute("data-size-preset");
        const active = selectedSizes.includes(val);
        btn.classList.toggle("is-selected", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }
    if (!selectedSizesList) return;
    if (!selectedSizes.length) {
      selectedSizesList.innerHTML = '<span class="admin-selected-empty">No sizes selected yet (defaults to Standard).</span>';
      return;
    }
    selectedSizesList.innerHTML = selectedSizes
      .map(
        (s, idx) =>
          `<span class="admin-selected-size-chip">${esc(s)} <button type="button" data-remove-size="${idx}" aria-label="Remove ${esc(s)}">&times;</button></span>`
      )
      .join("");
  }

  function addSizeValue(val) {
    const clean = String(val || "").trim();
    if (!clean) return false;
    if (selectedSizes.some((x) => x.toLowerCase() === clean.toLowerCase())) {
      showToast(`Size "${clean}" is already added`);
      return false;
    }
    if (selectedSizes.length >= 30) {
      showToast("Maximum 30 sizes per product");
      return false;
    }
    selectedSizes.push(clean);
    renderSelectedSizes();
    return true;
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 3000);
  }

  async function api(url, options = {}) {
    const res = await fetch(url, {
      credentials: "include",
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      ...options
    });
    const text = await res.text();
    let data = {};
    try { data = text ? JSON.parse(text) : {}; } catch (_) {}
    if (!res.ok) {
      const err = new Error(data.error || `Request failed (${res.status})`);
      err.status = res.status;
      throw err;
    }
    return data;
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatPrice(value) {
    const num = Number(value) || 0;
    return "\u20B9" + num.toLocaleString("en-IN");
  }

  function formatProductPrice(value) {
    const num = Number(value) || 0;
    return num > 0 ? "\u20B9" + num.toLocaleString("en-IN") : "Price on Request";
  }

  function populateCategories() {
    const cats = Array.isArray(window.CATEGORIES) ? window.CATEGORIES : [];
    const prodCat = document.getElementById("prodCategory");
    cats.forEach((c) => {
      const opt1 = document.createElement("option");
      opt1.value = c.id;
      opt1.textContent = c.label;
      categoryFilter.appendChild(opt1);

      const opt2 = document.createElement("option");
      opt2.value = c.id;
      opt2.textContent = c.label;
      prodCat.appendChild(opt2);
    });
  }

  function getCategoryLabel(id) {
    const match = (window.CATEGORIES || []).find((c) => c.id === id);
    return match ? match.label : id;
  }

  function getStockStatus(qty) {
    if (qty <= 0) return { key: "out", label: "Out of Stock" };
    if (qty <= 5) return { key: "low", label: "Low Stock" };
    return { key: "in", label: "In Stock" };
  }

  function getOrderStatusKey(status) {
    const s = String(status || "").toLowerCase();
    if (s.includes("deliver") && !s.includes("out for") && !s.includes("pay on")) return "delivered";
    if (s.includes("cancel")) return "cancelled";
    if (s.includes("out for")) return "transit";
    if (s.includes("process")) return "processing";
    return "confirmed";
  }

  function loadLocalProducts() {
    const ver = window.CATALOG_VERSION || "2026-pdf-v1";
    try {
      const savedVer = localStorage.getItem("pcn-catalog-version");
      if (savedVer !== ver) {
        localStorage.removeItem(STORAGE_PRODUCTS);
        localStorage.setItem("pcn-catalog-version", ver);
      } else {
        const saved = JSON.parse(localStorage.getItem(STORAGE_PRODUCTS) || "null");
        if (Array.isArray(saved) && saved.length) {
          return saved.map((p) => ({ ...p, cod_enabled: Boolean(p.cod_enabled) }));
        }
      }
    } catch (_) {}
    return (window.PRODUCTS || []).map((p, idx) => ({
      ...p,
      stock: p.stock != null ? p.stock : (idx % 6 === 0 ? 4 : 12),
      cod_enabled: Boolean(p.cod_enabled)
    }));
  }

  function saveLocalProducts() {
    try {
      localStorage.setItem("pcn-catalog-version", window.CATALOG_VERSION || "2026-pdf-v1");
      localStorage.setItem(STORAGE_PRODUCTS, JSON.stringify(products));
    } catch (_) {}
  }

  function loadLocalCoupons() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_COUPONS) || "null");
      if (Array.isArray(saved)) return saved;
    } catch (_) {}
    return [];
  }

  function saveLocalCoupons() {
    try {
      localStorage.setItem(STORAGE_COUPONS, JSON.stringify(coupons));
    } catch (_) {}
  }

  function loadLocalOrders() {
    try {
      const list = JSON.parse(localStorage.getItem(STORAGE_ORDERS) || "[]");
      if (Array.isArray(list)) return list.slice().reverse();
    } catch (_) {}
    return [];
  }

  function loadLocalEnquiries() {
    try {
      const stored = JSON.parse(localStorage.getItem("pcn-submissions") || "[]");
      if (Array.isArray(stored)) {
        return stored.slice().reverse().map((s, idx) => ({
          id: idx + 1,
          type: s.type || "showroom",
          name: (s.data && s.data.name) || "Visitor",
          phone: (s.data && s.data.phone) || "-",
          email: (s.data && s.data.email) || "",
          product: (s.data && (s.data.interest || s.data.topic)) || "",
          visit_date: (s.data && s.data.date) || "",
          message: (s.data && (s.data.message || s.data.notes)) || "",
          status: "New",
          created_at: s.at || new Date().toISOString()
        }));
      }
    } catch (_) {}
    return [];
  }

  function saveLocalOrders() {
    try {
      localStorage.setItem(STORAGE_ORDERS, JSON.stringify(orders.slice().reverse()));
    } catch (_) {}
  }

  function loadLocalCustomers() {
    let list = [];
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_USERS) || "[]");
      if (Array.isArray(stored)) list = stored;
    } catch (_) {}
    const activeUser = (() => {
      try { return JSON.parse(localStorage.getItem("pcn-user") || "null"); } catch (_) { return null; }
    })();
    if (activeUser && !list.some((u) => u.email === activeUser.email && u.phone === activeUser.phone)) {
      list = [activeUser, ...list];
    }
    return list.map((c, idx) => ({
      id: c.id || idx + 1,
      name: c.name || "Customer",
      email: c.email || "-",
      phone: c.phone || "-",
      created_at: c.created_at || new Date().toISOString()
    }));
  }

  function normalizeProductImage(src) {
    const val = String(src || "");
    if (/^assets\/img\/(?:store|catalogue)\/.*\.jpg$/i.test(val)) {
      return val.replace(/\.jpg$/i, ".webp");
    }
    return val;
  }

  function getHighSellingData() {
    const map = new Map();
    const fallbackCatalog = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];

    orders.forEach((o, orderIdx) => {
      if (/cancel/i.test(String(o.status || ""))) return;
      const orderKey = String(o.orderId || o.id || `ord-${orderIdx}`);
      const orderTime = o.at || o.created_at || "";
      const items = Array.isArray(o.items) ? o.items : [];

      items.forEach((it) => {
        if (!it) return;
        const itId = String(it.id || "").trim();
        const itName = String(it.name || "").trim();
        const matched =
          (itId && (products.find((p) => p.id === itId) || fallbackCatalog.find((p) => p.id === itId))) ||
          (itName && (products.find((p) => (p.name || "").toLowerCase() === itName.toLowerCase()) ||
            fallbackCatalog.find((p) => (p.name || "").toLowerCase() === itName.toLowerCase()))) ||
          null;

        const key = (matched && matched.id) || itId || itName;
        if (!key) return;

        const qty = Math.max(1, Number(it.qty) || 1);
        const unitPrice = Number(it.price != null ? it.price : (matched ? matched.price : 0)) || 0;
        const catalogProduct = matched ? products.find((p) => p.id === matched.id) : null;

        let entry = map.get(key);
        if (!entry) {
          entry = {
            id: (matched && matched.id) || itId || key,
            name: (matched && matched.name) || itName || key,
            brand: (matched && matched.brand) || "Showroom",
            category: (matched && matched.category) || "",
            image: normalizeProductImage((matched && matched.image) || it.image || ""),
            stock: catalogProduct ? Number(catalogProduct.stock ?? 0) : (matched && matched.stock != null ? Number(matched.stock) : null),
            price: matched ? Number(matched.price || 0) : unitPrice,
            inCatalog: Boolean(catalogProduct),
            unitsSold: 0,
            revenue: 0,
            orderIds: new Set(),
            lastSoldAt: orderTime
          };
          map.set(key, entry);
        }

        entry.unitsSold += qty;
        entry.revenue += unitPrice * qty;
        entry.orderIds.add(orderKey);
        if (orderTime && (!entry.lastSoldAt || new Date(orderTime) > new Date(entry.lastSoldAt))) {
          entry.lastSoldAt = orderTime;
        }
      });
    });

    return Array.from(map.values()).map((entry) => ({
      ...entry,
      orderCount: entry.orderIds.size
    }));
  }

  function updateKPIs() {
    const lowCount = products.filter((p) => Number(p.stock ?? 0) <= 5).length;
    const highSellingCount = getHighSellingData().length;
    const rev = orders
      .filter((o) => !/cancel/i.test(String(o.status || "")))
      .reduce((sum, o) => sum + Number(o.total || 0), 0);
    const elR = document.getElementById("kpiRevenue");
    const elP = document.getElementById("kpiProducts");
    const elL = document.getElementById("kpiLowStock");
    const elO = document.getElementById("kpiOrders");
    const elC = document.getElementById("kpiCustomers");
    if (elR) elR.textContent = formatPrice(rev);
    if (elP) elP.textContent = products.length;
    if (elL) elL.textContent = lowCount;
    if (elO) elO.textContent = orders.length;
    if (elC) elC.textContent = customers.length;
    if (lowStockTabBadge) {
      lowStockTabBadge.textContent = lowCount;
      lowStockTabBadge.hidden = lowCount === 0;
    }
    if (highSellingTabBadge) {
      highSellingTabBadge.textContent = highSellingCount;
      highSellingTabBadge.hidden = highSellingCount === 0;
    }
    if (couponsTabBadge) {
      const activeCouponsCount = coupons.filter((c) => c.active !== false).length;
      couponsTabBadge.textContent = activeCouponsCount;
      couponsTabBadge.hidden = activeCouponsCount === 0;
    }
  }

  function renderTable() {
    const q = searchInput.value.trim();
    const cat = categoryFilter.value;

    let filtered = products.filter((p) => !cat || p.category === cat);
    if (q) {
      filtered = filtered
        .map((p) => ({
          p,
          score: fuzzyScoreFields(q, [p.name, p.brand, getCategoryLabel(p.category), p.id, (p.sizes || []).join(" "), p.summary])
        }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .map((x) => x.p);
    }

    productCount.textContent = `${filtered.length} product${filtered.length === 1 ? "" : "s"}`;
    emptyState.hidden = filtered.length > 0;

    productGrid.innerHTML = filtered
      .map(
        (p) => `
      <article class="admin-card">
        <div class="admin-card-media">
          <img src="${esc(normalizeProductImage(p.image))}" alt="${esc(p.name)}" loading="lazy" decoding="async" onerror="this.style.visibility='hidden'">
          ${p.badge ? `<span class="admin-card-badge">${esc(p.badge)}</span>` : ""}
          ${p.featured ? `<span class="admin-card-featured">Home</span>` : ""}
        </div>
        <div class="admin-card-body">
          <div class="admin-card-meta">${esc(p.brand)} . ${esc(getCategoryLabel(p.category))}</div>
          <h3 class="admin-card-title">${esc(p.name)}</h3>
          <div class="admin-card-id">${esc(p.id)}</div>
          <div class="admin-card-price">${formatProductPrice(p.price)}</div>
          ${Array.isArray(p.sizes) && p.sizes.length ? `<div class="admin-card-sizes">${p.sizes.slice(0, 4).map((s) => `<span class="admin-card-size-tag">${esc(s)}</span>`).join("")}${p.sizes.length > 4 ? `<span class="admin-card-size-tag">+${p.sizes.length - 4} more</span>` : ""}</div>` : ""}
          <label class="admin-cod-toggle">
            <input type="checkbox" data-cod-toggle="${esc(p.id)}"${p.cod_enabled ? " checked" : ""}>
            <span>Pay on Delivery (COD)</span>
          </label>
        </div>
        <div class="admin-card-footer">
          <button type="button" class="admin-action-btn" data-edit="${esc(p.id)}">Edit</button>
          <button type="button" class="admin-action-btn danger" data-delete="${esc(p.id)}">Delete</button>
        </div>
      </article>`
      )
      .join("");
    updateKPIs();
  }

  function renderInventory() {
    const q = inventorySearch.value.trim();
    const statusFilter = stockFilter.value;

    let filtered = products.filter((p) => {
      const qty = Number(p.stock ?? 0);
      const st = getStockStatus(qty).key;
      return !statusFilter || st === statusFilter;
    });
    if (q) {
      filtered = filtered
        .map((p) => ({
          p,
          score: fuzzyScoreFields(q, [p.name, p.brand, getCategoryLabel(p.category), p.id])
        }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .map((x) => x.p);
    }

    inventoryEmpty.hidden = filtered.length > 0;
    inventoryGrid.innerHTML = filtered
      .map((p) => {
        const qty = Number(p.stock ?? 0);
        const st = getStockStatus(qty);
        const img = /^assets\/img\/(?:store|catalogue)\/.*\.jpg$/i.test(p.image || "")
          ? p.image.replace(/\.jpg$/i, ".webp")
          : (p.image || "");
        return `
      <article class="admin-card">
        <div class="admin-card-media">
          <img src="${esc(img)}" alt="${esc(p.name)}" loading="lazy" decoding="async" onerror="this.style.visibility='hidden'">
        </div>
        <div class="admin-card-body">
          <div class="admin-card-meta">${esc(p.brand)} . ${esc(getCategoryLabel(p.category))}</div>
          <h3 class="admin-card-title">${esc(p.name)}</h3>
          <div class="admin-card-id">${esc(p.id)}</div>
          <div style="margin-top:8px;">
            <span class="admin-stock-pill ${st.key}">${st.label}</span>
          </div>
        </div>
        <div class="admin-card-footer">
          <div class="admin-stock-controls">
            <span style="font-size:12px;color:var(--muted);">Stock</span>
            <div class="admin-qty-btns">
              <button type="button" class="admin-action-btn" data-stock-dec="${esc(p.id)}" aria-label="Decrease stock">&minus;</button>
              <span class="admin-qty-val">${qty}</span>
              <button type="button" class="admin-action-btn" data-stock-inc="${esc(p.id)}" aria-label="Increase stock">+</button>
            </div>
          </div>
        </div>
      </article>`;
      })
      .join("");
    updateKPIs();
  }

  function renderLowStock() {
    if (!lowStockGrid) return;
    const q = (lowStockSearch ? lowStockSearch.value : "").trim();
    const mode = lowStockFilter ? lowStockFilter.value : "all";

    const filtered = products
      .filter((p) => {
        const qty = Number(p.stock ?? 0);
        if (qty > 5) return false;
        if (mode === "out" && qty !== 0) return false;
        if (mode === "low" && (qty < 1 || qty > 5)) return false;
        return !q || fuzzyScoreFields(q, [p.name, p.brand, getCategoryLabel(p.category), p.id]) > 0;
      })
      .sort((a, b) => Number(a.stock ?? 0) - Number(b.stock ?? 0));

    if (lowStockEmpty) lowStockEmpty.hidden = filtered.length > 0;
    lowStockGrid.innerHTML = filtered
      .map((p) => {
        const qty = Number(p.stock ?? 0);
        const st = getStockStatus(qty);
        const img = /^assets\/img\/(?:store|catalogue)\/.*\.jpg$/i.test(p.image || "")
          ? p.image.replace(/\.jpg$/i, ".webp")
          : (p.image || "");
        return `
      <article class="admin-card">
        <div class="admin-card-media">
          <img src="${esc(img)}" alt="${esc(p.name)}" loading="lazy" decoding="async" onerror="this.style.visibility='hidden'">
        </div>
        <div class="admin-card-body">
          <div class="admin-card-meta">${esc(p.brand)} . ${esc(getCategoryLabel(p.category))}</div>
          <h3 class="admin-card-title">${esc(p.name)}</h3>
          <div class="admin-card-id">${esc(p.id)}</div>
          <div style="margin-top:8px;">
            <span class="admin-stock-pill ${st.key}">${st.label}</span>
          </div>
        </div>
        <div class="admin-card-footer" style="flex-wrap:wrap;gap:8px;">
          <div class="admin-stock-controls" style="flex:1;">
            <span style="font-size:12px;color:var(--muted);">Stock</span>
            <div class="admin-qty-btns">
              <button type="button" class="admin-action-btn" data-stock-dec="${esc(p.id)}" aria-label="Decrease stock">&minus;</button>
              <span class="admin-qty-val">${qty}</span>
              <button type="button" class="admin-action-btn" data-stock-inc="${esc(p.id)}" aria-label="Increase stock">+</button>
            </div>
          </div>
          <button type="button" class="admin-action-btn" data-stock-restock="${esc(p.id)}" style="flex:none">+5 Restock</button>
        </div>
      </article>`;
      })
      .join("");
    updateKPIs();
  }

  function renderHighSelling() {
    if (!highSellingGrid) return;
    const q = (highSellingSearch ? highSellingSearch.value : "").trim().toLowerCase();
    const sortBy = highSellingSort ? highSellingSort.value : "units";

    const ranked = getHighSellingData()
      .sort((a, b) => {
        if (sortBy === "revenue") {
          return b.revenue - a.revenue || b.unitsSold - a.unitsSold;
        }
        if (sortBy === "orders") {
          return b.orderCount - a.orderCount || b.unitsSold - a.unitsSold || b.revenue - a.revenue;
        }
        return b.unitsSold - a.unitsSold || b.revenue - a.revenue;
      })
      .map((item, idx) => ({ ...item, rank: idx + 1 }));

    const filtered = ranked.filter((item) => {
      if (!q) return true;
      return fuzzyScoreFields(q, [item.name, item.brand, getCategoryLabel(item.category), item.id]) > 0;
    });

    if (highSellingEmpty) {
      highSellingEmpty.hidden = filtered.length > 0;
      highSellingEmpty.textContent = ranked.length
        ? "No high selling products match your search."
        : "No sales recorded yet. Products from customer orders will be ranked here automatically.";
    }

    highSellingGrid.innerHTML = filtered
      .map((item) => {
        const hasStock = item.stock != null;
        const st = hasStock ? getStockStatus(item.stock) : null;
        const rankLabel = item.rank === 1 ? "#1 Top Seller" : `#${item.rank}`;
        const metaText = item.category
          ? `${esc(item.brand)} . ${esc(getCategoryLabel(item.category))}`
          : esc(item.brand);

        return `
      <article class="admin-card">
        <div class="admin-card-media">
          <img src="${esc(item.image)}" alt="${esc(item.name)}" loading="lazy" decoding="async" onerror="this.style.visibility='hidden'">
          <span class="admin-card-rank${item.rank === 1 ? " is-top" : ""}">${esc(rankLabel)}</span>
          <span class="admin-card-featured">${esc(item.unitsSold)} sold</span>
        </div>
        <div class="admin-card-body">
          <div class="admin-card-meta">${metaText}</div>
          <h3 class="admin-card-title">${esc(item.name)}</h3>
          <div class="admin-card-id">${esc(item.id)}</div>
          ${st ? `<div style="margin-top:6px;"><span class="admin-stock-pill ${st.key}">${st.label} (${item.stock})</span></div>` : ""}
          <div class="admin-sales-stats">
            <div class="admin-customer-row"><span>Units Sold</span><strong>${esc(item.unitsSold)}</strong></div>
            <div class="admin-customer-row"><span>Orders</span><strong>${esc(item.orderCount)}</strong></div>
            <div class="admin-customer-row"><span>Sales Revenue</span><strong>${formatPrice(item.revenue)}</strong></div>
          </div>
        </div>
        ${item.inCatalog ? `
        <div class="admin-card-footer">
          <button type="button" class="admin-action-btn" data-edit="${esc(item.id)}">Edit</button>
          <button type="button" class="admin-action-btn" data-stock-restock="${esc(item.id)}">+5 Restock</button>
        </div>` : ""}
      </article>`;
      })
      .join("");
    updateKPIs();
  }

  function renderOrders() {
    const q = orderSearch.value.trim();
    const statusVal = orderStatusFilter.value.toLowerCase();

    const filtered = orders.filter((o) => {
      const cust = o.customer || {};
      const matchesQuery = !q || fuzzyScoreFields(q, [o.orderId, cust.name, cust.phone, cust.email]) > 0;
      const matchesStatus = !statusVal || String(o.status || "").toLowerCase().includes(statusVal);
      return matchesQuery && matchesStatus;
    });

    orderEmpty.hidden = filtered.length > 0;
    const statuses = ["Confirmed", "Packed", "Out for Delivery", "Delivered", "Cancelled"];

    orderGrid.innerHTML = filtered
      .map((o) => {
        const cust = o.customer || {};
        const stKey = getOrderStatusKey(o.status);
        const dateStr = o.at ? new Date(o.at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "-";
        const itemLines = (o.items || [])
          .map((it) => {
            const p = products.find((x) => x.id === it.id) || (window.PRODUCTS || []).find((x) => x.id === it.id);
            return `<div>${esc(it.qty)} x ${esc(p ? p.name : it.id)} (${esc(it.size || "Std")})</div>`;
          })
          .join("");
        const currentSimple = statuses.find((s) => String(o.status || "").toLowerCase().includes(s.toLowerCase())) || "Confirmed";
        const opts = statuses
          .map((s) => `<option value="${s}"${s === currentSimple ? " selected" : ""}>${s}</option>`)
          .join("");

        return `
      <article class="admin-card">
        <div class="admin-card-body">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="admin-card-meta">Order #${esc(o.orderId)}</span>
            <span class="admin-stock-pill ${stKey}">${esc(o.status || "Confirmed")}</span>
          </div>
          <h3 class="admin-card-title">${esc(cust.name || "Showroom Customer")}</h3>
          <div class="admin-customer-row"><span>Phone</span><strong>${esc(cust.phone || "-")}</strong></div>
          <div class="admin-customer-row"><span>Date</span><strong>${esc(dateStr)}</strong></div>
          <div class="admin-customer-row"><span>Payment</span><strong>${esc(cust.payment || "Showroom")}</strong></div>
          <div class="admin-order-items">${itemLines}</div>
          <div class="admin-card-price">${formatPrice(o.total)}</div>
        </div>
        <div class="admin-card-footer">
          <select class="admin-status-select" data-order-status="${esc(o.orderId)}" aria-label="Update status for order ${esc(o.orderId)}">${opts}</select>
          <a class="admin-action-btn" href="checkout.html?order=${encodeURIComponent(o.orderId)}" style="flex:none">Receipt</a>
        </div>
      </article>`;
      })
      .join("");
    updateKPIs();
  }

  function renderCustomers() {
    const q = customerSearch.value.trim();
    const filtered = customers.filter((c) => !q || fuzzyScoreFields(q, [c.name, c.email, c.phone, String(c.id || "")]) > 0);

    customerEmpty.hidden = filtered.length > 0;
    customerGrid.innerHTML = filtered
      .map(
        (c) => `
      <article class="admin-card">
        <div class="admin-card-body">
          <div class="admin-card-meta">Customer #${esc(c.id)}</div>
          <h3 class="admin-card-title">${esc(c.name)}</h3>
          <div class="admin-card-id">${esc(c.email)}</div>
          <div class="admin-customer-row"><span>Phone</span><strong>${esc(c.phone || "-")}</strong></div>
          <div class="admin-customer-row"><span>Joined</span><strong>${new Date(c.created_at).toLocaleDateString("en-IN")}</strong></div>
        </div>
      </article>`
      )
      .join("");
    updateKPIs();
  }

  function renderEnquiries() {
    if (!enquiryGrid) return;
    const q = (enquirySearch ? enquirySearch.value : "").trim();
    const stFilter = enquiryStatusFilter ? enquiryStatusFilter.value : "";
    const filtered = enquiries.filter((en) => {
      const okQ = !q || fuzzyScoreFields(q, [en.name, en.phone, en.product, en.message]) > 0;
      const okS = !stFilter || (en.status || "New") === stFilter;
      return okQ && okS;
    });

    if (enquiryEmpty) enquiryEmpty.hidden = filtered.length > 0;
    const statuses = ["New", "Contacted", "Closed"];
    enquiryGrid.innerHTML = filtered
      .map((en) => {
        const dt = en.created_at ? new Date(en.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "-";
        const opts = statuses.map((s) => `<option value="${s}"${(en.status || "New") === s ? " selected" : ""}>${s}</option>`).join("");
        return `
      <article class="admin-card">
        <div class="admin-card-body">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="admin-card-meta">${esc((en.type || "showroom").toUpperCase())} . ${esc(dt)}</span>
            <span class="admin-stock-pill ${en.status === "Closed" ? "is-in" : en.status === "Contacted" ? "is-low" : "is-out"}">${esc(en.status || "New")}</span>
          </div>
          <h3 class="admin-card-title">${esc(en.name)}</h3>
          <div class="admin-customer-row"><span>Phone</span><strong><a href="tel:${esc(en.phone)}">${esc(en.phone)}</a></strong></div>
          ${en.product ? `<div class="admin-customer-row"><span>Topic</span><strong>${esc(en.product)}</strong></div>` : ""}
          ${en.visit_date ? `<div class="admin-customer-row"><span>Visit</span><strong>${esc(en.visit_date)}</strong></div>` : ""}
          ${en.message ? `<p style="font-size:12.5px;color:#5a5248;margin-top:8px;line-height:1.45">${esc(en.message)}</p>` : ""}
        </div>
        <div class="admin-card-footer">
          <select class="admin-status-select" data-enquiry-status="${esc(en.id)}" aria-label="Update enquiry status">${opts}</select>
        </div>
      </article>`;
      })
      .join("");
  }

  function renderCoupons() {
    if (!couponGrid) return;
    const q = (couponSearch ? couponSearch.value : "").trim();
    const filtered = coupons.filter((c) => !q || fuzzyScoreFields(q, [c.code, c.title, c.desc]) > 0);

    if (couponEmpty) {
      couponEmpty.hidden = filtered.length > 0;
      couponEmpty.textContent = coupons.length
        ? "No coupons match your search."
        : 'No coupons added yet. Click "+ Add Coupon" to create an offer that appears at checkout.';
    }

    couponGrid.innerHTML = filtered
      .map((c) => {
        const isActive = c.active !== false;
        const ruleText =
          c.type === "percent"
            ? `${c.value}% Off${c.max ? ` (up to ${formatPrice(c.max)})` : ""}`
            : `Flat ${formatPrice(c.value)} Off`;
        const minText = Number(c.min || 0) > 0 ? `Min order ${formatPrice(c.min)}` : "No minimum order";
        return `
      <article class="admin-card">
        <div class="admin-card-body">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="admin-card-meta">${esc(c.type === "percent" ? "PERCENTAGE" : "FLAT DISCOUNT")}</span>
            <span class="admin-stock-pill ${isActive ? "in" : "out"}">${isActive ? "Active" : "Paused"}</span>
          </div>
          <h3 class="admin-card-title" style="letter-spacing:.04em">${esc(c.code)}</h3>
          ${c.title ? `<div class="admin-card-id">${esc(c.title)}</div>` : ""}
          <div class="admin-customer-row" style="margin-top:10px;"><span>Discount</span><strong>${esc(ruleText)}</strong></div>
          <div class="admin-customer-row"><span>Condition</span><strong>${esc(minText)}</strong></div>
          ${c.desc ? `<p style="font-size:12.5px;color:#5a5248;margin-top:8px;line-height:1.45">${esc(c.desc)}</p>` : ""}
          <label class="admin-cod-toggle" style="margin-top:10px;">
            <input type="checkbox" data-coupon-toggle="${esc(c.code)}"${isActive ? " checked" : ""}>
            <span>Show at Checkout</span>
          </label>
        </div>
        <div class="admin-card-footer">
          <button type="button" class="admin-action-btn" data-edit-coupon="${esc(c.code)}">Edit</button>
          <button type="button" class="admin-action-btn danger" data-delete-coupon="${esc(c.code)}">Delete</button>
        </div>
      </article>`;
      })
      .join("");
    updateKPIs();
  }

  function syncCouponTypeUI() {
    if (!couponTypeEl) return;
    const isPct = couponTypeEl.value === "percent";
    if (couponValueLabel) couponValueLabel.textContent = isPct ? "Discount Percentage (%) *" : "Discount Amount (Rs.) *";
    const valInput = document.getElementById("couponValue");
    if (valInput) {
      valInput.max = isPct ? "95" : "1000000";
      valInput.placeholder = isPct ? "10" : "500";
    }
    if (couponMaxWrap) couponMaxWrap.hidden = !isPct;
  }

  function openCouponModal(coupon = null) {
    if (!couponModal || !couponForm) return;
    couponForm.reset();
    document.getElementById("editCouponOriginalCode").value = coupon ? coupon.code : "";
    if (couponModalTitle) couponModalTitle.textContent = coupon ? `Edit Coupon (${coupon.code})` : "Add Coupon";
    const codeInput = document.getElementById("couponCode");
    if (coupon) {
      codeInput.value = coupon.code;
      codeInput.readOnly = true;
      document.getElementById("couponTitle").value = coupon.title || "";
      couponTypeEl.value = coupon.type === "percent" ? "percent" : "flat";
      document.getElementById("couponValue").value = coupon.value != null ? coupon.value : "";
      document.getElementById("couponMin").value = coupon.min != null ? coupon.min : 0;
      document.getElementById("couponMax").value = coupon.max != null ? coupon.max : "";
      document.getElementById("couponDesc").value = coupon.desc || "";
      document.getElementById("couponActive").checked = coupon.active !== false;
    } else {
      codeInput.readOnly = false;
      couponTypeEl.value = "flat";
      document.getElementById("couponMin").value = 0;
      document.getElementById("couponMax").value = "";
      document.getElementById("couponActive").checked = true;
    }
    syncCouponTypeUI();
    couponModal.hidden = false;
    setTimeout(() => (coupon ? document.getElementById("couponTitle") : codeInput).focus(), 30);
  }

  function closeCouponModal() {
    if (couponModal) couponModal.hidden = true;
  }

  async function loadDashboardData() {
    if (useApi) {
      const [prodRes, custRes, ordRes, enqRes, coupRes] = await Promise.all([
        api("/api/products"),
        api("/api/customers"),
        api("/api/orders").catch(() => ({ orders: [] })),
        api("/api/enquiries").catch(() => ({ enquiries: [] })),
        api("/api/coupons/all").catch(() => ({ coupons: loadLocalCoupons() }))
      ]);
      products = prodRes.products || [];
      customers = custRes.customers || [];
      orders = ordRes.orders || [];
      enquiries = enqRes.enquiries || [];
      coupons = Array.isArray(coupRes.coupons) ? coupRes.coupons : [];
      saveLocalCoupons();
      modeBadge.textContent = "Live DB";
      modeBadge.classList.remove("is-local");
      modeBadge.hidden = false;
    } else {
      products = loadLocalProducts();
      coupons = loadLocalCoupons();
      customers = loadLocalCustomers();
      orders = loadLocalOrders();
      enquiries = loadLocalEnquiries();
      modeBadge.textContent = "Storefront Sync";
      modeBadge.classList.add("is-local");
      modeBadge.hidden = false;
    }
    renderTable();
    renderInventory();
    renderLowStock();
    renderHighSelling();
    renderOrders();
    renderCoupons();
    renderCustomers();
    renderEnquiries();
  }

  function setLoggedIn(isLoggedIn) {
    dashboardView.hidden = !isLoggedIn;
    loginView.hidden = isLoggedIn;
  }

  function syncImagePreview(url) {
    if (url) {
      prodImagePreview.src = url;
      prodImagePreviewWrap.hidden = false;
    } else {
      prodImagePreviewWrap.hidden = true;
    }
  }

  function openProductModal(product = null) {
    productForm.reset();
    document.getElementById("editOriginalId").value = product ? product.id : "";
    modalTitle.textContent = product ? "Edit Product" : "Add Product";

    if (product) {
      document.getElementById("prodName").value = product.name || "";
      document.getElementById("prodId").value = product.id || "";
      document.getElementById("prodBrand").value = product.brand || "";
      document.getElementById("prodCategory").value = product.category || "";
      document.getElementById("prodPrice").value = product.price != null ? product.price : "";
      prodImageInput.value = product.image || "";
      document.getElementById("prodBadge").value = product.badge || "";
      const homeEl = document.getElementById("prodShowOnHome");
      if (homeEl) homeEl.checked = Boolean(product.featured != null && Number(product.featured) > 0);
      document.getElementById("prodStock").value = product.stock != null ? product.stock : 10;
      selectedSizes = Array.isArray(product.sizes) ? product.sizes.map((s) => String(s).trim()).filter(Boolean) : [];
      renderCategoryFormControls(product.category || (prodCategorySelect ? prodCategorySelect.value : "mattresses"), product.specs || {}, product);
      document.getElementById("prodSummary").value = product.summary || "";
      const codEl = document.getElementById("prodCodEnabled");
      if (codEl) codEl.checked = Boolean(product.cod_enabled);
      syncImagePreview(product.image || "");
    } else {
      selectedSizes = [];
      const defaultCat = prodCategorySelect ? prodCategorySelect.value : "mattresses";
      renderCategoryFormControls(defaultCat, {}, null);
      const homeEl = document.getElementById("prodShowOnHome");
      if (homeEl) homeEl.checked = false;
      const codEl = document.getElementById("prodCodEnabled");
      if (codEl) codEl.checked = false;
      syncImagePreview("");
    }
    if (customSizeWidth) customSizeWidth.value = "";
    if (customSizeHeight) customSizeHeight.value = "";
    if (customSizeText) customSizeText.value = "";

    productModal.hidden = false;
  }

  function closeProductModal() {
    productModal.hidden = true;
  }

  function openDeleteModal(id) {
    const product = products.find((p) => p.id === id);
    if (!product) return;
    pendingDeleteId = id;
    deleteProductName.textContent = product.name;
    deleteModal.hidden = false;
  }

  function closeDeleteModal() {
    pendingDeleteId = null;
    deleteModal.hidden = true;
  }

  function readFileAsCompressedDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Could not read image file"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => resolve(reader.result);
        img.onload = () => {
          const maxEdge = 800;
          const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  prodImageInput.addEventListener("input", () => syncImagePreview(prodImageInput.value.trim()));

  document.getElementById("prodImageFile").addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const saveBtn = document.getElementById("saveProductBtn");
    saveBtn.disabled = true;
    saveBtn.textContent = "Processing image...";

    try {
      if (useApi) {
        const formData = new FormData();
        formData.append("image", file);
        const res = await fetch("/api/products/upload", {
          method: "POST",
          credentials: "include",
          body: formData
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Upload failed");
        prodImageInput.value = data.url;
        syncImagePreview(data.url);
      } else {
        const dataUrl = await readFileAsCompressedDataUrl(file);
        prodImageInput.value = dataUrl;
        syncImagePreview(dataUrl);
      }
      showToast("Image ready");
    } catch (err) {
      showToast(err.message);
    } finally {
      saveBtn.disabled = false;
      saveBtn.textContent = "Save Product";
    }
  });

  document.getElementById("prodName").addEventListener("input", (e) => {
    if (document.getElementById("editOriginalId").value) return;
    const slug = e.target.value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    document.getElementById("prodId").value = slug;
  });

  const adminPwToggle = document.getElementById("adminPwToggle");
  if (adminPwToggle) {
    adminPwToggle.addEventListener("click", () => {
      const inp = document.getElementById("adminPassword");
      if (!inp) return;
      const show = inp.type === "password";
      inp.type = show ? "text" : "password";
      adminPwToggle.setAttribute("aria-pressed", show ? "true" : "false");
      adminPwToggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
    });
  }

  function startOtpCooldown(seconds) {
    if (!otpResendBtn) return;
    if (otpCooldownTimer) clearInterval(otpCooldownTimer);
    let remaining = Number(seconds) || 60;
    otpResendBtn.disabled = true;
    otpResendBtn.textContent = "Resend OTP (" + remaining + "s)";
    otpCooldownTimer = setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        clearInterval(otpCooldownTimer);
        otpCooldownTimer = null;
        otpResendBtn.disabled = false;
        otpResendBtn.textContent = "Resend OTP";
      } else {
        otpResendBtn.textContent = "Resend OTP (" + remaining + "s)";
      }
    }, 1000);
  }

  function showOtpStep(maskedEmail, message) {
    if (loginForm) loginForm.hidden = true;
    if (otpForm) otpForm.hidden = false;
    if (loginError) loginError.hidden = true;
    if (otpError) otpError.hidden = true;
    if (adminLoginSubtitle) {
      adminLoginSubtitle.textContent = "Step 2 of 2: Enter the 6-digit verification code sent to your admin email.";
    }
    if (otpNotice) {
      const fallback = maskedEmail
        ? "A 6-digit verification code has been sent to " + maskedEmail + ". It expires in 5 minutes."
        : "A 6-digit verification code has been sent to your admin email. It expires in 5 minutes.";
      otpNotice.textContent = message || fallback;
    }
    if (otpInput) {
      otpInput.value = "";
      otpInput.focus();
    }
    startOtpCooldown(60);
  }

  function showPasswordStep() {
    if (otpCooldownTimer) {
      clearInterval(otpCooldownTimer);
      otpCooldownTimer = null;
    }
    if (otpForm) otpForm.hidden = true;
    if (loginForm) loginForm.hidden = false;
    if (otpError) otpError.hidden = true;
    if (loginError) loginError.hidden = true;
    if (adminLoginSubtitle) {
      adminLoginSubtitle.textContent = "Sign in with your showroom admin credentials to manage products and pricing.";
    }
    if (otpInput) otpInput.value = "";
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("otp") || url.searchParams.has("email")) {
        url.searchParams.delete("otp");
        url.searchParams.delete("email");
        window.history.replaceState({}, "", url.pathname + url.search);
      }
    } catch (_) {}
  }

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    loginError.hidden = true;
    const email = document.getElementById("adminEmail").value.trim().toLowerCase();
    const password = document.getElementById("adminPassword").value;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      loginError.textContent = "Please enter a valid admin email address.";
      loginError.hidden = false;
      return;
    }
    if (!password || password.length < 8) {
      loginError.textContent = "Please enter your password (minimum 8 characters).";
      loginError.hidden = false;
      return;
    }

    if (!useApi) {
      loginError.textContent = "Admin email OTP verification requires the live server. Please open the Admin Panel on your live website or local Node server.";
      loginError.hidden = false;
      return;
    }

    const prevText = loginSubmitBtn ? loginSubmitBtn.textContent : "";
    if (loginSubmitBtn) {
      loginSubmitBtn.disabled = true;
      loginSubmitBtn.textContent = "Sending OTP...";
    }
    try {
      const res = await api("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
      });
      if (res && res.requiresOtp) {
        showOtpStep(res.maskedEmail || "", res.message || "");
        return;
      }
      if (!res || !res.user || res.user.role !== "admin") {
        loginError.textContent = "This account does not have admin privileges.";
        loginError.hidden = false;
        return;
      }
      setLoggedIn(true);
      await loadDashboardData();
    } catch (err) {
      loginError.textContent = err.message;
      loginError.hidden = false;
    } finally {
      if (loginSubmitBtn) {
        loginSubmitBtn.disabled = false;
        loginSubmitBtn.textContent = prevText || "Continue & Send OTP";
      }
    }
  });

  if (otpInput) {
    otpInput.addEventListener("input", () => {
      otpInput.value = otpInput.value.replace(/\D/g, "").slice(0, 6);
    });
  }

  if (otpForm) {
    otpForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (otpError) otpError.hidden = true;
      const code = otpInput ? otpInput.value.trim() : "";
      if (!/^\d{6}$/.test(code)) {
        if (otpError) {
          otpError.textContent = "Please enter the 6-digit verification code sent to your email.";
          otpError.hidden = false;
        }
        return;
      }

      const prevText = otpVerifyBtn ? otpVerifyBtn.textContent : "";
      if (otpVerifyBtn) {
        otpVerifyBtn.disabled = true;
        otpVerifyBtn.textContent = "Verifying...";
      }
      try {
        const res = await api("/api/auth/admin-verify-otp", {
          method: "POST",
          body: JSON.stringify({ code })
        });
        if (!res || !res.user || res.user.role !== "admin") {
          if (otpError) {
            otpError.textContent = "Admin verification failed. Please sign in again.";
            otpError.hidden = false;
          }
          return;
        }
        showPasswordStep();
        setLoggedIn(true);
        await loadDashboardData();
      } catch (err) {
        if (otpError) {
          otpError.textContent = err.message;
          otpError.hidden = false;
        }
      } finally {
        if (otpVerifyBtn) {
          otpVerifyBtn.disabled = false;
          otpVerifyBtn.textContent = prevText || "Verify & Sign In";
        }
      }
    });
  }

  if (otpResendBtn) {
    otpResendBtn.addEventListener("click", async () => {
      if (otpError) otpError.hidden = true;
      otpResendBtn.disabled = true;
      otpResendBtn.textContent = "Sending...";
      try {
        const res = await api("/api/auth/admin-resend-otp", { method: "POST" });
        if (otpNotice && res && res.message) {
          otpNotice.textContent = res.message + " It expires in 5 minutes.";
        }
        startOtpCooldown(60);
      } catch (err) {
        if (otpError) {
          otpError.textContent = err.message;
          otpError.hidden = false;
        }
        otpResendBtn.disabled = false;
        otpResendBtn.textContent = "Resend OTP";
      }
    });
  }

  if (otpBackBtn) {
    otpBackBtn.addEventListener("click", () => {
      showPasswordStep();
    });
  }

  logoutBtn.addEventListener("click", async () => {
    if (useApi) {
      await api("/api/auth/logout", { method: "POST" }).catch(() => {});
    }
    try { sessionStorage.removeItem(STORAGE_SESSION); } catch (_) {}
    window.location.href = "index.html";
  });

  searchInput.addEventListener("input", renderTable);
  categoryFilter.addEventListener("change", renderTable);
  addProductBtn.addEventListener("click", () => openProductModal());

  productGrid.addEventListener("click", (e) => {
    const editBtn = e.target.closest("[data-edit]");
    const delBtn = e.target.closest("[data-delete]");
    if (editBtn) {
      const item = products.find((p) => p.id === editBtn.getAttribute("data-edit"));
      if (item) openProductModal(item);
    } else if (delBtn) {
      openDeleteModal(delBtn.getAttribute("data-delete"));
    }
  });

  productGrid.addEventListener("change", async (e) => {
    const codCb = e.target.closest("[data-cod-toggle]");
    if (!codCb) return;
    const id = codCb.getAttribute("data-cod-toggle");
    const item = products.find((p) => p.id === id);
    if (!item) return;
    const nextVal = Boolean(codCb.checked);
    codCb.disabled = true;
    try {
      if (useApi) {
        const { product } = await api(`/api/products/${encodeURIComponent(id)}/cod`, {
          method: "PATCH",
          body: JSON.stringify({ cod_enabled: nextVal })
        });
        item.cod_enabled = Boolean(product && product.cod_enabled);
      } else {
        item.cod_enabled = nextVal;
        saveLocalProducts();
      }
      showToast(`${item.name}: Pay on Delivery ${item.cod_enabled ? "enabled" : "disabled"}`);
    } catch (err) {
      codCb.checked = !nextVal;
      showToast(err.message);
    } finally {
      codCb.disabled = false;
    }
  });

  if (prodCategorySelect) {
    prodCategorySelect.addEventListener("change", () => {
      const catId = prodCategorySelect.value;
      const currentSpecs = collectCategoryDetails(catId).specs;
      renderCategoryFormControls(catId, currentSpecs, null);
    });
  }

  if (sizePresetGroups) {
    sizePresetGroups.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-size-preset]");
      if (!btn) return;
      const val = btn.getAttribute("data-size-preset");
      const idx = selectedSizes.indexOf(val);
      if (idx === -1) {
        addSizeValue(val);
      } else {
        selectedSizes.splice(idx, 1);
        renderSelectedSizes();
      }
    });
  }

  if (selectedSizesList) {
    selectedSizesList.addEventListener("click", (e) => {
      const rm = e.target.closest("[data-remove-size]");
      if (!rm) return;
      const idx = Number(rm.getAttribute("data-remove-size"));
      if (idx >= 0 && idx < selectedSizes.length) {
        selectedSizes.splice(idx, 1);
        renderSelectedSizes();
      }
    });
  }

  if (addCustomDimBtn) {
    addCustomDimBtn.addEventListener("click", () => {
      const w = customSizeWidth ? customSizeWidth.value.trim() : "";
      const h = customSizeHeight ? customSizeHeight.value.trim() : "";
      if (!w || !h || Number(w) <= 0 || Number(h) <= 0) {
        showToast("Enter valid Width and Height values");
        return;
      }
      const lbl = customSizeLabel ? customSizeLabel.value.trim() : "Custom";
      const formatted = lbl ? `${lbl} (${w}x${h})` : `${w}x${h}`;
      if (addSizeValue(formatted)) {
        if (customSizeWidth) customSizeWidth.value = "";
        if (customSizeHeight) customSizeHeight.value = "";
      }
    });
  }

  if (addCustomTextBtn) {
    addCustomTextBtn.addEventListener("click", () => {
      const txt = customSizeText ? customSizeText.value.trim() : "";
      if (!txt) {
        showToast("Enter a size or variant name");
        return;
      }
      if (addSizeValue(txt) && customSizeText) {
        customSizeText.value = "";
      }
    });
  }

  function generateUniqueProductId(name, brand) {
    const base = `${brand || ""} ${name || ""}`
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || `product-${Date.now()}`;
    let candidate = base.slice(0, 100);
    let n = 2;
    while (products.some((p) => p.id === candidate)) {
      candidate = `${base.slice(0, 94)}-${n++}`;
    }
    return candidate;
  }

  productForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const originalId = document.getElementById("editOriginalId").value;
    const homeEl = document.getElementById("prodShowOnHome");
    const codEl = document.getElementById("prodCodEnabled");
    const existingProd = originalId ? products.find((p) => p.id === originalId) : null;
    let featuredVal = null;
    if (homeEl && homeEl.checked) {
      if (existingProd && existingProd.featured != null && Number(existingProd.featured) > 0) {
        featuredVal = Number(existingProd.featured);
      } else {
        const maxFeat = products.reduce((m, p) => Math.max(m, Number(p.featured || 0)), 0);
        featuredVal = Math.min(99, maxFeat + 1);
      }
    }
    const prodNameVal = document.getElementById("prodName").value.trim();
    const prodBrandVal = document.getElementById("prodBrand").value.trim();
    const imageVal = prodImageInput.value.trim();
    if (!imageVal) {
      showToast("Please upload a product image");
      const fileInp = document.getElementById("prodImageFile");
      if (fileInp) fileInp.focus();
      return;
    }
    const resolvedId = originalId || generateUniqueProductId(prodNameVal, prodBrandVal);
    const catId = document.getElementById("prodCategory").value;
    const catDetails = collectCategoryDetails(catId);

    const payload = {
      id: resolvedId,
      name: prodNameVal,
      brand: prodBrandVal,
      category: catId,
      price: Number(document.getElementById("prodPrice").value) || 0,
      image: imageVal,
      badge: document.getElementById("prodBadge").value.trim() || null,
      featured: featuredVal,
      stock: Number(document.getElementById("prodStock").value) || 0,
      sizes: selectedSizes.slice(),
      summary: document.getElementById("prodSummary").value.trim(),
      specs: catDetails.specs,
      firmness: catDetails.firmness,
      type: catDetails.type,
      cod_enabled: Boolean(codEl && codEl.checked)
    };

    try {
      if (useApi) {
        if (originalId) {
          const { product } = await api(`/api/products/${encodeURIComponent(originalId)}`, {
            method: "PUT",
            body: JSON.stringify(payload)
          });
          const idx = products.findIndex((p) => p.id === originalId);
          if (idx !== -1) products[idx] = product;
        } else {
          const { product } = await api("/api/products", {
            method: "POST",
            body: JSON.stringify(payload)
          });
          products.unshift(product);
        }
      } else {
        if (originalId) {
          const idx = products.findIndex((p) => p.id === originalId);
          if (idx !== -1) products[idx] = { ...products[idx], ...payload };
        } else {
          if (products.some((p) => p.id === payload.id)) {
            throw new Error("A product with this ID already exists");
          }
          products.unshift(payload);
        }
        saveLocalProducts();
      }
      renderTable();
      renderInventory();
      renderLowStock();
      renderHighSelling();
      closeProductModal();
      showToast(originalId ? "Product updated" : "Product added to storefront");
    } catch (err) {
      showToast(err.message);
    }
  });

  confirmDeleteBtn.addEventListener("click", async () => {
    if (!pendingDeleteId) return;
    try {
      if (useApi) {
        await api(`/api/products/${encodeURIComponent(pendingDeleteId)}`, { method: "DELETE" });
      }
      products = products.filter((p) => p.id !== pendingDeleteId);
      if (!useApi) saveLocalProducts();
      renderTable();
      renderInventory();
      renderLowStock();
      renderHighSelling();
      closeDeleteModal();
      showToast("Product deleted");
    } catch (err) {
      showToast(err.message);
    }
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeProductModal);
  });
  document.querySelectorAll("[data-close-delete]").forEach((el) => {
    el.addEventListener("click", closeDeleteModal);
  });

  function switchAdminTab(target) {
    document.querySelectorAll(".admin-tab").forEach((t) => t.classList.toggle("is-active", t.getAttribute("data-tab") === target));
    document.getElementById("tabProducts").hidden = target !== "products";
    document.getElementById("tabInventory").hidden = target !== "inventory";
    const lsTab = document.getElementById("tabLowStock");
    if (lsTab) lsTab.hidden = target !== "lowstock";
    const hsTab = document.getElementById("tabHighSelling");
    if (hsTab) hsTab.hidden = target !== "highselling";
    document.getElementById("tabOrders").hidden = target !== "orders";
    const coupTab = document.getElementById("tabCoupons");
    if (coupTab) coupTab.hidden = target !== "coupons";
    document.getElementById("tabCustomers").hidden = target !== "customers";
    const enqTab = document.getElementById("tabEnquiries");
    if (enqTab) enqTab.hidden = target !== "enquiries";
  }

  document.querySelectorAll(".admin-tab").forEach((tab) => {
    tab.addEventListener("click", () => switchAdminTab(tab.getAttribute("data-tab")));
  });
  if (kpiLowStockCard) {
    kpiLowStockCard.addEventListener("click", () => switchAdminTab("lowstock"));
  }

  inventorySearch.addEventListener("input", renderInventory);
  stockFilter.addEventListener("change", renderInventory);
  if (lowStockSearch) lowStockSearch.addEventListener("input", renderLowStock);
  if (lowStockFilter) lowStockFilter.addEventListener("change", renderLowStock);
  if (highSellingSearch) highSellingSearch.addEventListener("input", renderHighSelling);
  if (highSellingSort) highSellingSort.addEventListener("change", renderHighSelling);
  orderSearch.addEventListener("input", renderOrders);
  orderStatusFilter.addEventListener("change", renderOrders);
  customerSearch.addEventListener("input", renderCustomers);
  if (enquirySearch) enquirySearch.addEventListener("input", renderEnquiries);
  if (enquiryStatusFilter) enquiryStatusFilter.addEventListener("change", renderEnquiries);
  if (couponSearch) couponSearch.addEventListener("input", renderCoupons);
  if (addCouponBtn) addCouponBtn.addEventListener("click", () => openCouponModal(null));
  if (couponTypeEl) couponTypeEl.addEventListener("change", syncCouponTypeUI);
  document.querySelectorAll("[data-close-coupon-modal]").forEach((el) => {
    el.addEventListener("click", closeCouponModal);
  });

  if (couponForm) {
    couponForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const origCode = document.getElementById("editCouponOriginalCode").value.trim().toUpperCase();
      const code = document.getElementById("couponCode").value.trim().toUpperCase().replace(/\s+/g, "");
      const type = couponTypeEl.value === "percent" ? "percent" : "flat";
      const value = Number(document.getElementById("couponValue").value);
      const min = Math.max(0, Number(document.getElementById("couponMin").value) || 0);
      const rawMax = document.getElementById("couponMax").value.trim();
      const max = type === "percent" && rawMax !== "" && Number(rawMax) > 0 ? Number(rawMax) : null;
      const titleInput = document.getElementById("couponTitle").value.trim();
      const desc = document.getElementById("couponDesc").value.trim();
      const active = document.getElementById("couponActive").checked;

      if (!/^[A-Z0-9_-]{3,32}$/.test(code)) {
        showToast("Coupon code must be 3 to 32 letters or numbers");
        return;
      }
      if (!Number.isFinite(value) || value < 1) {
        showToast("Enter a valid discount value");
        return;
      }
      if (type === "percent" && value > 95) {
        showToast("Percentage discount cannot exceed 95%");
        return;
      }

      const payload = {
        code,
        title: titleInput || (type === "percent" ? `${value}% Off` : `Flat Rs. ${value.toLocaleString("en-IN")} Off`),
        desc,
        type,
        value: Math.round(value),
        min: Math.round(min),
        max: max != null ? Math.round(max) : null,
        active
      };

      try {
        if (useApi) {
          if (origCode) {
            const { coupon } = await api(`/api/coupons/${encodeURIComponent(origCode)}`, {
              method: "PUT",
              body: JSON.stringify(payload)
            });
            coupons = coupons.map((c) => (c.code === origCode ? coupon : c));
          } else {
            const { coupon } = await api("/api/coupons", {
              method: "POST",
              body: JSON.stringify(payload)
            });
            coupons.unshift(coupon);
          }
          saveLocalCoupons();
        } else {
          if (origCode) {
            coupons = coupons.map((c) => (c.code === origCode ? payload : c));
          } else {
            if (coupons.some((c) => c.code === code)) {
              throw new Error("A coupon with this code already exists");
            }
            coupons.unshift(payload);
          }
          saveLocalCoupons();
        }
        renderCoupons();
        closeCouponModal();
        showToast(origCode ? `Coupon ${code} updated` : `Coupon ${code} added to checkout`);
      } catch (err) {
        showToast(err.message);
      }
    });
  }

  if (couponGrid) {
    couponGrid.addEventListener("click", async (e) => {
      const editBtn = e.target.closest("[data-edit-coupon]");
      if (editBtn) {
        const code = editBtn.getAttribute("data-edit-coupon");
        const found = coupons.find((c) => c.code === code);
        if (found) openCouponModal(found);
        return;
      }
      const delBtn = e.target.closest("[data-delete-coupon]");
      if (delBtn) {
        const code = delBtn.getAttribute("data-delete-coupon");
        if (!window.confirm(`Delete coupon ${code}? Customers will no longer be able to use it.`)) return;
        try {
          if (useApi) {
            await api(`/api/coupons/${encodeURIComponent(code)}`, { method: "DELETE" });
          }
          coupons = coupons.filter((c) => c.code !== code);
          saveLocalCoupons();
          renderCoupons();
          showToast(`Coupon ${code} deleted`);
        } catch (err) {
          showToast(err.message);
        }
      }
    });

    couponGrid.addEventListener("change", async (e) => {
      const chk = e.target.closest("[data-coupon-toggle]");
      if (!chk) return;
      const code = chk.getAttribute("data-coupon-toggle");
      const item = coupons.find((c) => c.code === code);
      if (!item) return;
      const nextActive = Boolean(chk.checked);
      const prev = item.active;
      try {
        item.active = nextActive;
        if (useApi) {
          const { coupon } = await api(`/api/coupons/${encodeURIComponent(code)}`, {
            method: "PUT",
            body: JSON.stringify({ ...item, active: nextActive })
          });
          Object.assign(item, coupon);
        }
        saveLocalCoupons();
        renderCoupons();
        showToast(nextActive ? `Coupon ${code} is now live at checkout` : `Coupon ${code} paused`);
      } catch (err) {
        item.active = prev;
        chk.checked = prev !== false;
        showToast(err.message);
      }
    });
  }

  async function handleStockButtonClick(e) {
    const incBtn = e.target.closest("[data-stock-inc]");
    const decBtn = e.target.closest("[data-stock-dec]");
    const restockBtn = e.target.closest("[data-stock-restock]");
    const id = incBtn
      ? incBtn.getAttribute("data-stock-inc")
      : decBtn
        ? decBtn.getAttribute("data-stock-dec")
        : restockBtn
          ? restockBtn.getAttribute("data-stock-restock")
          : null;
    if (!id) return;

    const item = products.find((p) => p.id === id);
    if (!item) return;
    const cur = Number(item.stock ?? 0);
    const nextStock = restockBtn ? cur + 5 : incBtn ? cur + 1 : Math.max(0, cur - 1);

    try {
      if (useApi) {
        const { product } = await api(`/api/products/${encodeURIComponent(id)}/stock`, {
          method: "PATCH",
          body: JSON.stringify({ stock: nextStock })
        });
        item.stock = product.stock;
      } else {
        item.stock = nextStock;
        saveLocalProducts();
      }
      renderInventory();
      renderLowStock();
      renderHighSelling();
      if (restockBtn) showToast(`${item.name} restocked to ${item.stock}`);
    } catch (err) {
      showToast(err.message);
    }
  }

  inventoryGrid.addEventListener("click", handleStockButtonClick);
  if (lowStockGrid) lowStockGrid.addEventListener("click", handleStockButtonClick);
  if (highSellingGrid) {
    highSellingGrid.addEventListener("click", (e) => {
      const editBtn = e.target.closest("[data-edit]");
      if (editBtn) {
        const item = products.find((p) => p.id === editBtn.getAttribute("data-edit"));
        if (item) openProductModal(item);
        return;
      }
      handleStockButtonClick(e);
    });
  }

  orderGrid.addEventListener("change", async (e) => {
    const sel = e.target.closest("[data-order-status]");
    if (!sel) return;
    const oid = sel.getAttribute("data-order-status");
    const order = orders.find((o) => String(o.orderId) === String(oid));
    if (!order) return;
    const prev = order.status;
    try {
      if (useApi) {
        const res = await api(`/api/orders/${encodeURIComponent(order.id || oid)}/status`, {
          method: "PATCH",
          body: JSON.stringify({ status: sel.value })
        });
        if (res && res.order) Object.assign(order, res.order);
        // Refresh stock in case cancellation restored inventory
        const prodRes = await api("/api/products").catch(() => null);
        if (prodRes && prodRes.products) {
          products = prodRes.products;
          renderInventory();
          renderLowStock();
        }
      } else {
        order.status = sel.value;
        saveLocalOrders();
      }
      renderOrders();
      renderHighSelling();
      showToast(`Order #${oid} marked ${sel.value}`);
    } catch (err) {
      order.status = prev;
      renderOrders();
      renderHighSelling();
      showToast(err.message);
    }
  });

  if (enquiryGrid) {
    enquiryGrid.addEventListener("change", async (e) => {
      const sel = e.target.closest("[data-enquiry-status]");
      if (!sel) return;
      const eid = sel.getAttribute("data-enquiry-status");
      const item = enquiries.find((x) => String(x.id) === String(eid));
      if (!item) return;
      try {
        if (useApi) {
          await api(`/api/enquiries/${encodeURIComponent(eid)}`, {
            method: "PATCH",
            body: JSON.stringify({ status: sel.value })
          });
        }
        item.status = sel.value;
        renderEnquiries();
        showToast(`Enquiry marked ${sel.value}`);
      } catch (err) {
        showToast(err.message);
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!productModal.hidden) closeProductModal();
      if (couponModal && !couponModal.hidden) closeCouponModal();
      if (!deleteModal.hidden) closeDeleteModal();
    }
  });

  (async () => {
    populateCategories();
    try {
      const res = await fetch("/api/auth/me", { credentials: "include" });
      const ct = res.headers.get("content-type") || "";
      if (ct.includes("application/json")) {
        useApi = true;
        if (res.ok) {
          const data = await res.json();
          if (data.user && data.user.role === "admin") {
            setLoggedIn(true);
            await loadDashboardData();
            return;
          }
          if (data.user && data.user.role === "customer") {
            window.location.href = "index.html";
            return;
          }
        }
        setLoggedIn(false);
        try {
          const params = new URLSearchParams(window.location.search);
          if (params.get("otp") === "1") {
            showOtpStep(params.get("email") || "", "");
          }
        } catch (_) {}
        return;
      }
    } catch (_) {}

    // Offline / static file mode: block dashboard access because Admin Email OTP 2FA requires the live server
    useApi = false;
    try { sessionStorage.removeItem(STORAGE_SESSION); } catch (_) {}
    setLoggedIn(false);
  })();
})();
