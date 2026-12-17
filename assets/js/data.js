/* ==========================================================================
   Site configuration and 2026 official PDF catalogue data
   Source: assets/Product Catalogue (Sleepwell, Peps, Cirrus, Kurlon,
   Godrej Security Solutions Home Lockers, Godrej Interio)
   ========================================================================== */

window.CATALOG_VERSION = "2026-pdf-full-v2";

window.SITE = {
  name: "P Chinnakannu Nadar Firm",
  short: "P Chinnakannu Nadar",
  founded: 1947,
  tagline: "Sleepwell Gallery and Godrej Interio",
  phones: ["+91 82488 93174", "+91 82204 45548"],
  phoneLinks: ["+918248893174", "+918220445548"],
  whatsapp: "918248893174",
  address: {
    line1: "274, WGC Road, Shanmugapuram",
    city: "Thoothukudi",
    state: "Tamil Nadu",
    pin: "628002"
  },
  mapQuery: "P Chinnakannu Nadar Firm, 274 WGC Road, Thoothukudi 628002",
  mapsLink: "https://www.google.com/maps/place/P+Chinnakannu+Nadar+Firm/@8.8047366,78.1486088,17z/data=!3m1!4b1!4m6!3m5!1s0x3b03ef00c1da442d:0x214ff27aba68f41f!8m2!3d8.8047366!4d78.1486088!16s%2Fg%2F11j302l_jl",
  mapEmbedCoords: "8.8047366,78.1486088",
  instagram: "https://www.instagram.com/chinnakannunadarfirm_1947/",
  instagramHandle: "@chinnakannunadarfirm_1947",
  /* 0 = Sunday ... 6 = Saturday. Times in 24h. null = closed */
  hours: [
    { day: "Sunday", open: "10:00", close: "14:00" },
    { day: "Monday", open: "10:00", close: "21:30" },
    { day: "Tuesday", open: "10:00", close: "21:30" },
    { day: "Wednesday", open: "10:00", close: "21:30" },
    { day: "Thursday", open: "10:00", close: "21:30" },
    { day: "Friday", open: "10:00", close: "21:30" },
    { day: "Saturday", open: "10:00", close: "21:30" }
  ],
  rating: 4.3,
  reviewCount: 70
};

window.CATEGORIES = [
  { id: "lockers-locks", label: "Lockers & Locks", brand: "Godrej" },
  { id: "travel", label: "Bags and Luggage", brand: "American Tourister" },
  { id: "mattresses", label: "Mattresses", brand: "Sleepwell, Peps, Cirrus, Kurlon, Godrej Interio" },
  { id: "beds", label: "Cot / Beds", brand: "Godrej Interio" },
  { id: "storage", label: "Wardrobes & Storage", brand: "Godrej Interio" },
  { id: "sofas", label: "Sofas & Seating", brand: "Godrej Interio" },
  { id: "office", label: "Home & Office Furnitures", brand: "Godrej Interio" },
  { id: "home-essentials", label: "Home Essentials / Decors", brand: "Sleepwell & Godrej Interio" }
];

const STD_MATTRESS_SIZES = [
  "Single (75x36)",
  "Single (72x30)",
  "Double (75x48)",
  "Queen (75x60)",
  "Queen (78x60)",
  "King (75x72)",
  "King (78x72)"
];

const QUEEN_KING_SIZES = [
  "Queen (75x60)",
  "Queen (78x60)",
  "King (75x72)",
  "King (78x72)"
];

window.PRODUCTS = [
  {
    "id": "sleepwell-pro-latex-plus-royale",
    "name": "Pro Latex Plus Royale",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-sw-pro-latex.webp",
    "badge": "Flagship",
    "featured": 1,
    "price": 45089,
    "stock": 6,
    "cod_enabled": false,
    "firmness": "medium",
    "type": "foam",
    "summary": "Sleepwell flagship natural latex mattress engineered for responsive pressure relief, plush cool-touch comfort, and 12-year brand warranty.",
    "specs": {
      "Comfort": "Plush Medium",
      "Construction": "Natural Latex Plus multi-layer core",
      "Thickness": "6, 8, and 10 inch",
      "Warranty": "12 Years (Sleepwell)",
      "MRP Range": "South Zone 2026"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "sleepwell-pro-spinetech-luxury",
    "name": "Pro Spinetech Luxury",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-sw-spinetech-lux.webp",
    "badge": "Ortho Flagship",
    "price": 37283,
    "stock": 8,
    "cod_enabled": false,
    "firmness": "firm",
    "type": "foam",
    "summary": "Recommended by the Indian Academy of Orthopaedic Surgeons (IAOS), combining purest natural latex with deep orthopedic spine support.",
    "specs": {
      "Comfort": "Orthopaedic Firm",
      "Construction": "Natural Latex with Resitec foam",
      "Thickness": "8, 9, and 10 inch",
      "Certification": "IAOS Recommended"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "sleepwell-pro-spinetech-premium",
    "name": "Pro Spinetech Premium",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-sw-spinetech-prem.webp",
    "badge": "Bestseller",
    "price": 28297,
    "stock": 10,
    "cod_enabled": false,
    "firmness": "firm",
    "type": "foam",
    "summary": "Orthopaedic latex mattress designed for natural spine alignment, breathable coolness, and long-term pressure point relief.",
    "specs": {
      "Comfort": "Firm Ortho",
      "Construction": "Natural Latex with profiled foam",
      "Thickness": "7, 8, and 9 inch",
      "Certification": "IAOS Recommended"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "sleepwell-springfresh-pocket",
    "name": "Springfresh Pocket Spring",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-sw-springfresh.webp",
    "badge": "Zero Motion",
    "price": 22359,
    "stock": 9,
    "cod_enabled": false,
    "firmness": "medium",
    "type": "spring",
    "summary": "Hotel-style individually wrapped pocket spring mattress that isolates partner movement while delivering responsive bounce and airflow.",
    "specs": {
      "Comfort": "Medium Plush",
      "Construction": "Pocket Spring with soft quilt",
      "Thickness": "7 and 8 inch",
      "Ideal for": "Couples and zero disturbance"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "sleepwell-nexa-plus-luxury",
    "name": "Nexa Plus Luxury SE",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-sw-nexa-plus.webp",
    "badge": "Smart Foam",
    "price": 23720,
    "stock": 10,
    "cod_enabled": false,
    "firmness": "soft",
    "type": "foam",
    "summary": "Engineered with Sleepwell Nexa responsive foam for effortless body contouring, rapid airflow, and deep uninterrupted sleep.",
    "specs": {
      "Comfort": "Medium Soft",
      "Construction": "Nexa responsive foam layers",
      "Thickness": "6, 7, and 8 inch",
      "Feature": "Cool breathable quilt"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "sleepwell-durafirm-luxury",
    "name": "Durafirm Luxury",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-sw-durafirm.webp",
    "price": 17587,
    "stock": 12,
    "cod_enabled": false,
    "firmness": "firm",
    "type": "foam",
    "summary": "Firm everyday back support engineered to resist sagging and maintain healthy spinal posture night after night.",
    "specs": {
      "Comfort": "Firm Support",
      "Construction": "High-density rebonded and Resitec foam",
      "Thickness": "6, 7, and 8 inch",
      "Ideal for": "Back sleepers"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "sleepwell-fitrest-plus-luxury",
    "name": "FitRest Plus Luxury",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-sw-fitrest.webp",
    "price": 16715,
    "stock": 10,
    "cod_enabled": false,
    "firmness": "medium",
    "type": "foam",
    "summary": "Built for active lifestyles with ergonomic muscle recovery support, profiled airflow channels, and soft knitted upholstery.",
    "specs": {
      "Comfort": "Medium Firm",
      "Construction": "Acuprofile ergonomic support foam",
      "Thickness": "6, 7, and 8 inch",
      "Ideal for": "Active recovery"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "sleepwell-utsav-comfort-ortho",
    "name": "Utsav Comfort Ortho SE",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-sw-utsav-ortho.webp",
    "badge": "Value",
    "price": 8657,
    "stock": 14,
    "cod_enabled": false,
    "firmness": "firm",
    "type": "foam",
    "summary": "Dependable family orthopedic mattress offering balanced firm support and Neem Fresche anti-microbial protection at a sensible MRP.",
    "specs": {
      "Comfort": "Firm",
      "Construction": "High-density orthopedic foam",
      "Thickness": "4, 5, and 6 inch",
      "Hygiene": "Neem Fresche technology"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "peps-comfort-spring",
    "name": "Peps Comfort Spring",
    "brand": "Peps",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-peps-comfort.webp",
    "badge": "Bestseller",
    "price": 8529,
    "stock": 12,
    "cod_enabled": false,
    "firmness": "medium",
    "type": "spring",
    "summary": "Grade II Bonnell inner spring mattress with Spiral Lock, Super Edge Plus reinforcement, and wrinkle-resistant knitted fabric.",
    "specs": {
      "Comfort": "Flexi-Firm",
      "Construction": "Bonnell inner spring with HR PU foam",
      "Thickness": "6, 8, and 10 inch",
      "Warranty": "Up to 5+2 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "peps-springkoil-crowntop",
    "name": "Peps Spring Koil Crown Top",
    "brand": "Peps",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-peps-crowntop.webp",
    "price": 11593,
    "stock": 10,
    "cod_enabled": false,
    "firmness": "medium",
    "type": "spring",
    "summary": "Plush crown-top Bonnell inner spring mattress featuring HR foam pillow-top cushioning, hex quilt design, and anti-skid base.",
    "specs": {
      "Comfort": "Medium Plush",
      "Construction": "Bonnell spring with HR foam crown top",
      "Thickness": "6, 8, and 10 inch",
      "Warranty": "Up to 5+2 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "peps-restonic-ardene-plush",
    "name": "Peps Restonic Ardene Plush",
    "brand": "Peps",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-peps-ardene.webp",
    "badge": "Memory Foam",
    "price": 16149,
    "stock": 8,
    "cod_enabled": false,
    "firmness": "soft",
    "type": "spring",
    "summary": "Restonic pocketed spring mattress paired with plush memory foam top in Normal, Pillow Top, and Euro Top configurations.",
    "specs": {
      "Comfort": "Plush Medium",
      "Construction": "Pocketed spring with memory foam",
      "Thickness": "6, 8, and 10 inch",
      "Warranty": "Up to 8+2 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "peps-organica-eco",
    "name": "Peps Organica Eco-Mattress",
    "brand": "Peps",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-peps-organica.webp",
    "badge": "Eco Luxury",
    "featured": 2,
    "price": 30593,
    "stock": 7,
    "cod_enabled": false,
    "firmness": "medium",
    "type": "spring",
    "summary": "Chemical-free 100% bio-cotton ticking over natural latex quilt and Grade 2 pocketed springs for zero partner disturbance.",
    "specs": {
      "Comfort": "Balanced Luxury",
      "Construction": "Bio-cotton, natural latex, pocketed spring",
      "Thickness": "6, 8, and 10 inch",
      "Warranty": "Up to 8+2 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "peps-crystal-luxury",
    "name": "Peps Crystal Luxury",
    "brand": "Peps",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-peps-crystal.webp",
    "price": 28167,
    "stock": 6,
    "cod_enabled": false,
    "firmness": "medium",
    "type": "spring",
    "summary": "Luxury pocketed spring mattress with refined multi-layer comfort quilting and foam-encased edge stability.",
    "specs": {
      "Comfort": "Luxury Medium",
      "Construction": "Pocketed spring with comfort layers",
      "Thickness": "6, 8, and 10 inch",
      "Warranty": "Up to 8+2 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "peps-vivah-couples",
    "name": "Peps Vivah Couples Luxury",
    "brand": "Peps",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-peps-vivah.webp",
    "badge": "Signature",
    "price": 45112,
    "stock": 5,
    "cod_enabled": false,
    "firmness": "soft",
    "type": "spring",
    "summary": "Opulent couples mattress crafted in 8, 10, and 12 inch profiles for deep plush luxury and zero motion transfer.",
    "specs": {
      "Comfort": "Ultra Plush",
      "Construction": "Luxury pocketed spring architecture",
      "Thickness": "8, 10, and 12 inch",
      "Warranty": "Up to 8+2 Years"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "cirrus-bond-plus-memory-pt",
    "name": "Cirrus Bond Plus Memory PT",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-cirrus-bond-plus.webp",
    "badge": "Patented",
    "price": 13078,
    "stock": 10,
    "cod_enabled": false,
    "firmness": "firm",
    "type": "foam",
    "summary": "Patented 100% rubberised coir mattress topped with memory foam pillow-top quilt and rebonded foam for sag-resistant support.",
    "specs": {
      "Comfort": "Firm with Memory PT",
      "Construction": "Coir block, rebonded foam, memory quilt",
      "Thickness": "5 and 6 inch",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "cirrus-eco-plush-et",
    "name": "Cirrus Eco Plush Euro Top",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-cirrus-eco-plush.webp",
    "price": 11438,
    "stock": 10,
    "cod_enabled": false,
    "firmness": "firm",
    "type": "foam",
    "summary": "Hypoallergenic rubberised coir mattress with plush Euro-top PU foam cushioning and breathable knitted cover.",
    "specs": {
      "Comfort": "Medium Firm",
      "Construction": "Coir block, rebonded foam, Euro top",
      "Thickness": "6 inch",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "cirrus-inspree-mf",
    "name": "Cirrus Inspree Memory Foam",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-cirrus-inspree-mf.webp",
    "price": 9954,
    "stock": 12,
    "cod_enabled": false,
    "firmness": "soft",
    "type": "foam",
    "summary": "Premium memory foam mattress from House of Peps available in Normal and Euro Top profiles across 5, 6, and 8 inch heights.",
    "specs": {
      "Comfort": "Plush Contouring",
      "Construction": "Memory foam with HR support core",
      "Thickness": "5, 6, and 8 inch",
      "Warranty": "Up to 5+2 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "cirrus-inspree-latex",
    "name": "Cirrus Inspree Latex",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-cirrus-inspree-latex.webp",
    "price": 13270,
    "stock": 10,
    "cod_enabled": false,
    "firmness": "medium",
    "type": "foam",
    "summary": "Natural latex comfort layer over resilient foam base for buoyant support, cool airflow, and lasting shape retention.",
    "specs": {
      "Comfort": "Medium Buoyant",
      "Construction": "Latex top with high-resilience core",
      "Thickness": "5, 6, and 8 inch",
      "Warranty": "Up to 5+2 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "kurlon-orthomagic-elite",
    "name": "Kurlon OrthoMagic Elite",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-kurlon-orthomagic.webp",
    "badge": "Natural Latex",
    "price": 24900,
    "stock": 8,
    "cod_enabled": false,
    "firmness": "soft",
    "type": "foam",
    "summary": "Natural latex construction with breathable cotton-linen fabric and Smart Grid Coir support for restorative pressure relief.",
    "specs": {
      "Comfort": "Soft Feel",
      "Construction": "Natural Latex with Smart Grid Coir",
      "Fabric": "Cotton-linen breathable",
      "Warranty": "12 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "kurlon-spinekare-elite",
    "name": "Kurlon SpineKare Elite",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-kurlon-spinekare.webp",
    "price": 21500,
    "stock": 10,
    "cod_enabled": false,
    "firmness": "medium",
    "type": "foam",
    "summary": "Adaptive Body Zone HR foam with 100% pure cotton pillow-top finish for effortless spinal alignment and anti-skid base.",
    "specs": {
      "Comfort": "Balanced Soft",
      "Construction": "Body Zone HR Foam with pillow top",
      "Fabric": "100% Pure Cotton",
      "Warranty": "12 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "kurlon-springrest-pocket",
    "name": "Kurlon SpringRest Pocket Premium",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-kurlon-springrest.webp",
    "price": 26400,
    "stock": 8,
    "cod_enabled": false,
    "firmness": "medium",
    "type": "spring",
    "summary": "Zero-disturbance pocket springs combined with memory foam, organic latex, and Body Zone HR foam under a plush top quilt.",
    "specs": {
      "Comfort": "Medium Firm",
      "Construction": "Pocket spring, memory foam, organic latex",
      "Feature": "Zero partner disturbance",
      "Warranty": "12 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "kurlon-duorest-premium",
    "name": "Kurlon DuoRest Premium",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-kurlon-duorest.webp",
    "price": 16800,
    "stock": 12,
    "cod_enabled": false,
    "firmness": "firm",
    "type": "foam",
    "summary": "Cloud-soft quilted memory foam paired with HR and rebonded foam for anti-sagging posture support.",
    "specs": {
      "Comfort": "Medium Firm",
      "Construction": "Memory foam, HR foam, rebonded core",
      "Feature": "Anti-sagging posture support",
      "Warranty": "12 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "interio-sleep-grande",
    "name": "Sleep Grande 7-Zone",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-interio-sleepgrande.webp",
    "price": 34900,
    "stock": 7,
    "cod_enabled": false,
    "firmness": "medium",
    "type": "spring",
    "summary": "Symmetrical seven-zone pocket spring mattress engineered to support head, shoulder, lumbar, hip, knee, and leg zones.",
    "specs": {
      "Comfort": "Ergonomic Medium",
      "Construction": "7-Zone symmetrical pocket springs",
      "Feature": "Head-to-toe zoned support",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "interio-reborn-latex",
    "name": "Reborn 100% Natural Latex",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-interio-reborn.webp",
    "price": 31500,
    "stock": 7,
    "cod_enabled": false,
    "firmness": "medium",
    "type": "foam",
    "summary": "100% natural latex core wrapped in breathable inner cotton and self-quilted high-GSM fabric for hypoallergenic sleep.",
    "specs": {
      "Comfort": "Natural Medium",
      "Construction": "100% Natural Latex (15 cm)",
      "Feature": "Hypoallergenic and antimicrobial",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "interio-orthomatic-deluxe",
    "name": "Orthomatic Deluxe",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-interio-orthomatic.webp",
    "price": 18900,
    "stock": 11,
    "cod_enabled": false,
    "firmness": "firm",
    "type": "foam",
    "summary": "Research-backed dual-side orthopedic mattress built with high-density bonded foam for firm spinal alignment.",
    "specs": {
      "Comfort": "Orthopaedic Firm",
      "Construction": "High-density bonded foam (12.5 cm)",
      "Usage": "Usable on both sides",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "godrej-matrix-3620-digi",
    "name": "Matrix 3620 (Digi+KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-matrix-3620.webp",
    "badge": "300X Strength",
    "featured": 3,
    "price": 223349,
    "stock": 3,
    "cod_enabled": false,
    "summary": "Heavy-duty 300X burglary-resistant home safe with dual Digital + Key Lock, 215L capacity, and 365 kg reinforced steel build.",
    "specs": {
      "Strength": "300X Extreme Burglary Resistant",
      "Lock": "Digital + Key Lock",
      "Size": "104.8(h) x 63.8(w) x 61.1(d) cm",
      "Volume": "215 L (365 kg)"
    },
    "sizes": [
      "215L (Digi+KL)",
      "215L (KL)"
    ]
  },
  {
    "id": "godrej-matrix-1814-kl",
    "name": "Matrix 1814 (KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-matrix-1814.webp",
    "price": 87599,
    "stock": 5,
    "cod_enabled": false,
    "summary": "Compact 300X extreme burglary-resistant safe delivering 59L storage and 160 kg solid protection with high-security key lock.",
    "specs": {
      "Strength": "300X Extreme Burglary Resistant",
      "Lock": "Key Lock",
      "Size": "58.8(h) x 48.6(w) x 51(d) cm",
      "Volume": "59 L (160 kg)"
    },
    "sizes": [
      "59L (KL)",
      "59L (Digi)"
    ]
  },
  {
    "id": "godrej-nx-advanced-160l",
    "name": "NX Advanced V2 160L (Digi+Bio+KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-nx-adv-160l.webp",
    "badge": "200X Strength",
    "price": 130299,
    "stock": 4,
    "cod_enabled": false,
    "summary": "200X high-strength smart safe with triple Digital + Biometric + Key Lock security and 160L capacity for homes and offices.",
    "specs": {
      "Strength": "200X High Strength",
      "Lock": "Digital + Biometric + Key Lock",
      "Size": "80(h) x 50(w) x 50(d) cm",
      "Volume": "160 L (114 kg)"
    },
    "sizes": [
      "160L",
      "210L",
      "370L",
      "560L"
    ]
  },
  {
    "id": "godrej-rhino-regal-kl",
    "name": "Rhino Regal (KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-rhino-regal.webp",
    "badge": "100X Strength",
    "price": 67649,
    "stock": 6,
    "cod_enabled": false,
    "summary": "100X burglary-resistant 100L steel safe in refined regal tones with heavy-duty key locking mechanism.",
    "specs": {
      "Strength": "100X Moderate Strength",
      "Lock": "Key Lock",
      "Size": "61(h) x 46(w) x 40.7(d) cm",
      "Volume": "100 L (50 kg)"
    },
    "sizes": [
      "100L (KL)"
    ]
  },
  {
    "id": "godrej-rhino-v1-kl",
    "name": "Rhino V1 (KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-rhino-v1.webp",
    "price": 32599,
    "stock": 8,
    "cod_enabled": false,
    "summary": "Trusted 100X strength 55L home safe with signature yellow steel door and high-security Godrej key lock.",
    "specs": {
      "Strength": "100X Burglary Resistant",
      "Lock": "Key Lock",
      "Size": "42.4(h) x 46(w) x 40.7(d) cm",
      "Volume": "55 L (35 kg)"
    },
    "sizes": [
      "55L (KL)",
      "55L (Digi)"
    ]
  },
  {
    "id": "godrej-nx-pro-ncrypt",
    "name": "NX Pro Ncrypt (Digi+Bio+Face)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-nx-pro-ncrypt.webp",
    "badge": "New Smart Safe",
    "price": 47499,
    "stock": 6,
    "cod_enabled": false,
    "summary": "Next-gen smart wardrobe safe featuring Face Recognition, Biometric, and Digital PIN access with 40L interior capacity.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock": "Digital + Biometric + Face",
      "Size": "28(h) x 49.5(w) x 37.2(d) cm",
      "Volume": "40 L (19.8 kg)"
    },
    "sizes": [
      "40L (Digi+Bio+Face)"
    ]
  },
  {
    "id": "godrej-nx-pro-30l-digi",
    "name": "NX Pro 30L (Digi)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-nx-pro-30l.webp",
    "badge": "Bestseller",
    "price": 23449,
    "stock": 10,
    "cod_enabled": false,
    "summary": "Popular 30L digital home locker compatible with I-buzz alarm, ideal for wardrobes in Ivory and Ebony finishes.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock": "Digital Keypad",
      "Size": "32(h) x 40(w) x 32(d) cm",
      "Volume": "30 L (13 kg)"
    },
    "sizes": [
      "30L Ivory",
      "30L Ebony"
    ]
  },
  {
    "id": "godrej-nx-pro-15l-digi",
    "name": "NX Pro 15L (Digi)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-nx-pro-15l.webp",
    "price": 13899,
    "stock": 12,
    "cod_enabled": false,
    "summary": "Compact 15L digital locker built for jewellery, passports, and everyday valuables inside home cupboards.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock": "Digital Keypad",
      "Size": "25(h) x 35(w) x 25(d) cm",
      "Volume": "15 L (9 kg)"
    },
    "sizes": [
      "15L Ebony",
      "15L Ivory"
    ]
  },
  {
    "id": "godrej-centiguard-560",
    "name": "Centiguard 560 Fire Resistant",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-centiguard-560.webp",
    "badge": "120 Min Fire",
    "price": 88549,
    "stock": 4,
    "cod_enabled": false,
    "summary": "ECBS-certified 120-minute fire-resistant safe protecting critical property deeds, cash, and documents in 89L volume.",
    "specs": {
      "Protection": "120 Min Fire Resistant (ECBS)",
      "Lock": "Digital / Key Lock",
      "Size": "75.4(h) x 58(w) x 58.7(d) cm",
      "Volume": "89 L (145 kg)"
    },
    "sizes": [
      "89L (Digi)",
      "89L (KL)"
    ]
  },
  {
    "id": "godrej-safire-40l",
    "name": "Safire 40L Fire Resistant",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-safire-40l.webp",
    "price": 51149,
    "stock": 6,
    "cod_enabled": false,
    "summary": "60-minute fire-resistant 40L home document safe available in Digital and Key Lock variants.",
    "specs": {
      "Protection": "60 Min Fire Resistant",
      "Lock": "Digital / Key Lock",
      "Size": "56(h) x 42.2(w) x 49.1(d) cm",
      "Volume": "40 L (61 kg)"
    },
    "sizes": [
      "40L (Digi)",
      "40L (KL)"
    ]
  },
  {
    "id": "godrej-dreambox-digi",
    "name": "Dreambox (Digi)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-dreambox.webp",
    "badge": "Gift Ready",
    "price": 4999,
    "stock": 14,
    "cod_enabled": false,
    "summary": "Compact 4.5L personal digital safe in stylish pastel colourways, ideal for bedside storage and thoughtful gifting.",
    "specs": {
      "Lock": "Digital Lock",
      "Size": "17(h) x 23(w) x 17(d) cm",
      "Weight": "2.5 kg",
      "Volume": "4.5 L"
    },
    "sizes": [
      "4.5L (Digi)",
      "4.5L (KL)"
    ]
  },
  {
    "id": "interio-aero-2-bed",
    "name": "Aero 2.0 Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-interio-aero2.webp",
    "badge": "Signature",
    "featured": 4,
    "price": 52900,
    "stock": 6,
    "cod_enabled": false,
    "summary": "Cream PU and Valigny Oak designer bed with quilted upholstery headboard, engineered to pair seamlessly with Waldorf wardrobes.",
    "specs": {
      "Finish": "Cream PU & Valigny Oak",
      "Headboard": "Quilted upholstery",
      "Series": "Aero 2.0 Bed Set",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "interio-ray-bed",
    "name": "Ray Motorized Storage Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-interio-ray.webp",
    "badge": "Motorized Lift",
    "price": 64500,
    "stock": 5,
    "cod_enabled": false,
    "summary": "Contemporary bed featuring warm ambient LED strip lighting in the headboard and effortless motorized lift-up under-bed storage.",
    "specs": {
      "Storage": "Motorized Lift Up Storage",
      "Headboard": "Integrated warm LED strip",
      "Finishes": "Cashmere / Swiss White & Sonoma Oak",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "interio-allura-bed",
    "name": "Allura Box Storage Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-interio-allura.webp",
    "price": 44900,
    "stock": 8,
    "cod_enabled": false,
    "summary": "Standout curved headboard with contrasting Nova Magnolia white accent over Dark Walnut body and spacious box storage.",
    "specs": {
      "Storage": "Box Storage",
      "Finish": "Nova Magnolia & Dark Walnut",
      "Style": "Curved contrasting headboard",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "interio-ergonest-bed",
    "name": "Ergonest Smart Incline Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-interio-ergonest.webp",
    "badge": "Smart Bed",
    "price": 78500,
    "stock": 4,
    "cod_enabled": false,
    "summary": "Smart king bed with independent mattress incline (3 to 80 degrees), child lock safety, and magnetic lumbar and head cushions.",
    "specs": {
      "Feature": "Independent 3-80 deg mattress incline",
      "Safety": "Child lock function",
      "Cushions": "Magnetic lumbar & head support",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "interio-zyra-float-bed",
    "name": "Zyra Float Series Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-interio-zyra.webp",
    "badge": "Float Series",
    "price": 54000,
    "stock": 6,
    "cod_enabled": false,
    "summary": "Fully upholstered wrap-around headboard with angled reading cushions, slim ledge, and signature 4-inch floating floor clearance.",
    "specs": {
      "Series": "Float Series (4-inch clearance)",
      "Headboard": "Padded wrap-around with angled cushions",
      "Storage": "Lift-up under-bed storage",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "interio-elemy-upmods-bed",
    "name": "Upmods NX Elemy Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-interio-elemy.webp",
    "badge": "Modular",
    "price": 41500,
    "stock": 9,
    "cod_enabled": false,
    "summary": "Modular Upmods NX bed with grooved contrasting upholstered headboard and 5 selectable under-bed storage configurations.",
    "specs": {
      "Series": "Upmods NX",
      "Finish": "Warm wood tones & New Beige",
      "Storage": "5 configurable storage options",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "interio-majesta-plus-sofa",
    "name": "Majesta Plus Leather Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-interio-majesta.webp",
    "badge": "Pure Leather",
    "featured": 5,
    "price": 84500,
    "stock": 4,
    "cod_enabled": false,
    "summary": "Statement Chesterfield-back sofa upholstered in pure top-grain leather at touchpoints on a seasoned solid wood frame.",
    "specs": {
      "Upholstery": "Pure leather at touchpoints",
      "Style": "Chesterfield tufted backrest",
      "Frame": "Seasoned solid wood",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "1 Seater",
      "2 Seater",
      "3 Seater",
      "3 + 2 Set"
    ]
  },
  {
    "id": "interio-bayflow-sofa",
    "name": "Bayflow Tufted Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-interio-bayflow.webp",
    "price": 48900,
    "stock": 7,
    "cod_enabled": false,
    "summary": "Contemporary tufted bench-seating sofa available in dual-tone fabric and synthetic leather shades.",
    "specs": {
      "Upholstery": "Fabric / Synthetic Leather",
      "Shades": "New Beige, Toffee, Peanut, Brown",
      "Seating": "Tufted bench cushions",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "1 Seater",
      "2 Seater",
      "3 Seater"
    ]
  },
  {
    "id": "interio-stilla-sofa",
    "name": "Stilla Boucle Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-interio-stilla.webp",
    "badge": "New",
    "price": 56500,
    "stock": 6,
    "cod_enabled": false,
    "summary": "Nest-like high-back lounging sofa upholstered in dual-tone recycled boucle fabric with refined synthetic leather accents.",
    "specs": {
      "Upholstery": "Dual-tone Boucle & Syn-Leather",
      "Comfort": "High backrest deep lounging",
      "Configurations": "1, 2, and 3 Seater",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "1 Seater",
      "2 Seater",
      "3 Seater"
    ]
  },
  {
    "id": "interio-ventura-sofa",
    "name": "Ventura Solid Wood Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-interio-ventura.webp",
    "price": 52000,
    "stock": 7,
    "cod_enabled": false,
    "summary": "Solid wood framed living room sofa with padded armrests, plush high-back cushions, and easy-care upholstery.",
    "specs": {
      "Frame": "Solid Wood",
      "Backrest": "High ergonomic support",
      "Upholstery": "Synthetic Leather",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "1 Seater",
      "2 Seater",
      "3 Seater"
    ]
  },
  {
    "id": "interio-transpose-sofabed",
    "name": "Transpose Sofa-Cum-Bed",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-interio-transpose.webp",
    "badge": "Space Saver",
    "price": 43900,
    "stock": 8,
    "cod_enabled": false,
    "summary": "Multi-functional grey fabric sofa that effortlessly converts into a bed with built-in storage for modern urban homes.",
    "specs": {
      "Function": "Sofa-cum-bed with storage",
      "Upholstery": "Grey Fabric",
      "Feature": "Easy fold-out mechanism",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "3 Seater Sofa Bed"
    ]
  },
  {
    "id": "interio-tunein-recliner",
    "name": "Tune-In Power Recliner",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-interio-tunein.webp",
    "badge": "USB + Power",
    "price": 46500,
    "stock": 6,
    "cod_enabled": false,
    "summary": "Single-seater one-touch power recliner with adjustable lumbar and headrest support plus integrated USB-A and USB-C charging.",
    "specs": {
      "Mechanism": "One-touch power recline",
      "Ports": "Integrated USB-A & USB-C",
      "Upholstery": "Dual-tone Fabric + Syn-Leather",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "1 Seater Recliner"
    ]
  },
  {
    "id": "interio-auraline-enov",
    "name": "Auraline Enov Modular Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-interio-auraline.webp",
    "badge": "LED + Numeric Lock",
    "featured": 6,
    "price": 54900,
    "stock": 6,
    "cod_enabled": false,
    "summary": "Premium modular CRCA steel wardrobe with 3-point locking, numeric locker, interior LED lights, dual bottom drawers, and footwear drawer.",
    "specs": {
      "Material": "Rust-resistant CRCA steel",
      "Security": "3-point lock + numeric locker",
      "Lighting": "Integrated LED lighting",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ]
  },
  {
    "id": "interio-centurion-almirah",
    "name": "Centurion Steel Almirah",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-interio-centurion.webp",
    "badge": "EXS Lock",
    "price": 42500,
    "stock": 7,
    "cod_enabled": false,
    "summary": "Heavy-duty CRCA steel almirah featuring high-security non-duplicable EXS lock, pull-out hanger, and velvet-lined jewellery vault.",
    "specs": {
      "Material": "CRCA Steel",
      "Lock": "High-security EXS lock",
      "Interior": "Velvet secret jewellery compartment",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "2 Door",
      "2 Door with Mirror"
    ]
  },
  {
    "id": "interio-slide-n-store",
    "name": "Slide N Store Sliding Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-interio-slidenstore.webp",
    "price": 46900,
    "stock": 6,
    "cod_enabled": false,
    "summary": "Space-saving sliding-door steel wardrobe with flush integrated handles, internal shelves, and smooth drawer storage.",
    "specs": {
      "Doors": "Sliding doors (135 cm width)",
      "Safety": "Flush non-protruding steel handles",
      "Height": "195 cm / 240 cm",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "195 cm Height",
      "240 cm Height"
    ]
  },
  {
    "id": "interio-storwel-m2",
    "name": "Storwel M2 Steel Almirah",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-interio-storwel.webp",
    "badge": "Iconic",
    "price": 29500,
    "stock": 10,
    "cod_enabled": false,
    "summary": "Hardened CRCA steel almirah engineered to bear heavy loads with an internal key-locked locker in classic single-tone finishes.",
    "specs": {
      "Material": "Hardened CRCA steel",
      "Size": "198(h) x 91.6(w) x 48.6(d) cm",
      "Security": "Internal locker with separate key",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "Standard 2 Door"
    ]
  },
  {
    "id": "interio-kreation-x3",
    "name": "Kreation X3 Modular Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-interio-kreation.webp",
    "price": 44500,
    "stock": 7,
    "cod_enabled": false,
    "summary": "Configurable modular wardrobe collection offering opaque and glass doors, overhead units, drawers, lockers, and hanging zones.",
    "specs": {
      "System": "Modular Kreation X3",
      "Heights": "195 cm, 198 cm, 258 cm",
      "AddOns": "OHU, drawers, lockers, hanging rods",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "2 Door",
      "3 Door",
      "4 Door"
    ]
  },
  {
    "id": "interio-slimline-3d-locker",
    "name": "Slimline 3 Door Locker",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-interio-slimline3d.webp",
    "badge": "Bestseller",
    "price": 36900,
    "stock": 9,
    "cod_enabled": false,
    "summary": "Sleek 3-door steel wardrobe combining spacious categorized shelving, secure internal locker, and optional full-length mirror.",
    "specs": {
      "Size": "195(h) x 134.9(w) x 50.7(d) cm",
      "Security": "Internal locker included",
      "Mirror": "Optional integrated mirror",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "3 Door Locker",
      "3 Door Locker + Drawer"
    ]
  },
  {
    "id": "interio-salt-pepper-dining",
    "name": "Salt & Pepper Extendable Dining",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-interio-saltpepper.webp",
    "badge": "4 to 6 Seater",
    "price": 48500,
    "stock": 5,
    "cod_enabled": false,
    "summary": "Glossy black tempered glass dining table with off-white edges that expands effortlessly from a 4-seater to a 6-seater.",
    "specs": {
      "Top": "Black tempered glass",
      "Mechanism": "One-step fold-out extension",
      "Seating": "4 Seater to 6 Seater",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "4 to 6 Seater"
    ]
  },
  {
    "id": "interio-kyle-v2-dining",
    "name": "Kyle V2 Sintered-Stone Dining",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-interio-kylev2.webp",
    "price": 56900,
    "stock": 5,
    "cod_enabled": false,
    "summary": "Modern 6-seater dining table featuring a scratch-, heat-, stain-, and UV-resistant black sintered-stone top on tapered metal legs.",
    "specs": {
      "Top": "Black sintered stone on MDF",
      "Base": "Powder-coated metal",
      "Size": "180 x 89 x 76 cm",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "6 Seater Table",
      "6 Seater Set"
    ]
  },
  {
    "id": "interio-pebble-marble-dining",
    "name": "Pebble Marble Top Dining",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-interio-pebble.webp",
    "price": 64500,
    "stock": 4,
    "cod_enabled": false,
    "summary": "Spacious 8-seater dining table with refined white-gold artificial marble top, rounded safety corners, and angular metal base.",
    "specs": {
      "Top": "White-gold artificial marble",
      "Size": "200 x 100 x 75.5 cm",
      "Seating": "8 Seater",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "8 Seater Table",
      "8 Seater Set"
    ]
  },
  {
    "id": "interio-plenteous-sheesham-dining",
    "name": "Plenteous Sheesham Dining",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-interio-plenteous.webp",
    "price": 52500,
    "stock": 5,
    "cod_enabled": false,
    "summary": "Warm dark-brown solid Sheesham wood 6-seater dining table with natural visible grains and sturdy crisscross metal base.",
    "specs": {
      "Top": "Solid Sheesham wood",
      "Base": "Crisscross powder-coated metal",
      "Seating": "6 Seater",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "6 Seater Set"
    ]
  },
  {
    "id": "interio-s29-shoe-cabinet",
    "name": "S29 2.0 Shoe Cabinet",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-interio-s29shoe.webp",
    "price": 18900,
    "stock": 9,
    "cod_enabled": false,
    "summary": "High-capacity entryway shoe cabinet storing up to 29 pairs of footwear on tilted shelves with an optional cushioned bench unit.",
    "specs": {
      "Capacity": "Up to 29 pairs",
      "Shelves": "5 fixed tilted shelves",
      "Finish": "Warm Wood & Fab Grey",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "Main Cabinet",
      "Cabinet + Bench"
    ]
  },
  {
    "id": "interio-eq-study-table",
    "name": "EQ Study Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-interio-eqstudy.webp",
    "price": 14500,
    "stock": 11,
    "cod_enabled": false,
    "summary": "Compact contemporary study and WFH desk with angular metal legs and durable Cinnamon & Taupe White tabletop.",
    "specs": {
      "Finish": "Cinnamon & Taupe White",
      "Height": "75 cm",
      "Use": "Study room, bedroom, WFH",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "Standard"
    ]
  },
  {
    "id": "interio-virtue-work-chair",
    "name": "Virtue Ergonomic Work Chair",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-interio-virtue.webp",
    "badge": "WFH Favorite",
    "price": 9450,
    "stock": 14,
    "cod_enabled": false,
    "summary": "Ergonomic WFH and office chair with contoured lumbar support, cushioned seat, gas lift, and smooth swivel wheel base.",
    "specs": {
      "Upholstery": "Leatherette and Fabric",
      "Support": "Ergonomic lumbar support",
      "Height": "94.5 - 105.5 cm",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "Mid Back",
      "High Back"
    ]
  },
  {
    "id": "interio-companion-c13-desk",
    "name": "Companion C13 Workstation",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-interio-companion13.webp",
    "price": 17900,
    "stock": 8,
    "cod_enabled": false,
    "summary": "Compact Wenge computer workstation with full side storage cabinet, upper organiser shelf, and undershelf.",
    "specs": {
      "Finish": "Wenge engineered wood",
      "Size": "101.5(w) x 60(d) x 86(h) cm",
      "Storage": "Side cabinet + undershelf",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "Standard"
    ]
  },
  {
    "id": "sleepwell-luxeshield-protector",
    "name": "Sleepwell LuxeShield Protector",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-mattress-latex.webp",
    "price": 1869,
    "stock": 18,
    "cod_enabled": false,
    "summary": "Waterproof breathable Sleepwell LuxeShield mattress protector in Beige and Grey, protecting against spills and allergens.",
    "specs": {
      "Type": "LuxeShield Waterproof Protector",
      "Colours": "Beige & Grey",
      "Care": "Machine washable",
      "MRP Range": "Nov 2026 Official MRP"
    },
    "sizes": [
      "Single (72x36)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ]
  },
  {
    "id": "sleepwell-pro-nexa-pillow",
    "name": "Sleepwell Pro Nexa Pillow",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-pillow-studio.webp",
    "price": 3549,
    "stock": 16,
    "cod_enabled": false,
    "summary": "Responsive Sleepwell Pro Nexa foam pillow (58 x 38 x 12.5 cm) supplied with primary cover for cool cervical comfort.",
    "specs": {
      "Model": "Pro Nexa (27 x 17 in)",
      "Dimensions": "58 x 38 x 12.5 cm",
      "Cover": "Primary cover included",
      "MRP Range": "Nov 2026 Official MRP"
    },
    "sizes": [
      "Standard (27x17)"
    ]
  },
  {
    "id": "sleepwell-pro-impressions-pillow",
    "name": "Sleepwell Pro Impressions Pillow",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-pillow-studio.webp",
    "price": 3219,
    "stock": 16,
    "cod_enabled": false,
    "summary": "Slow-recovery memory foam pillow (58 x 38 x 12.5 cm) that cradles head and neck pressure points across every season.",
    "specs": {
      "Model": "Pro Impressions (27 x 17 in)",
      "Dimensions": "58 x 38 x 12.5 cm",
      "Fill": "Impressions Memory Foam",
      "MRP Range": "Nov 2026 Official MRP"
    },
    "sizes": [
      "Standard (27x17)"
    ]
  },
  {
    "id": "interio-neckfine-visco-pillow",
    "name": "Neckfine Visco+ Pillow",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-interio-neckfine.webp",
    "price": 2890,
    "stock": 14,
    "cod_enabled": false,
    "summary": "Pinholed visco-elastic memory foam pillow engineered for optimal neck alignment and cool airflow in Regular and Slim profiles.",
    "specs": {
      "Fill": "Pinholed Visco Memory Foam",
      "Feature": "Breathable airflow channels",
      "Profiles": "Regular, Regular XL, Slim",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "Regular",
      "Regular XL",
      "Slim"
    ]
  },
  {
    "name": "Matrix 3016 (Digi+KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-matrix-3016-digi-kl.webp",
    "price": 167499,
    "stock": 5,
    "summary": "Godrej Matrix 3016 (Digi+KL) (112 L, 255 kg) with 300X Extreme Strength protection and Digital + Key Lock, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "300X Extreme Strength",
      "Lock Type": "Digital + Key Lock",
      "Volume": "112 L",
      "Weight": "255 kg",
      "Dimensions": "89.5(h) x 53.6(w) x 51(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "112 L (Digital)"
    ],
    "id": "godrej-matrix-3016-digi-kl",
    "cod_enabled": false
  },
  {
    "name": "Matrix 2414 (Digi+KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-matrix-2414-digi-kl.webp",
    "price": 144749,
    "stock": 5,
    "summary": "Godrej Matrix 2414 (Digi+KL) (78 L, 190 kg) with 300X Extreme Strength protection and Digital + Key Lock, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "300X Extreme Strength",
      "Lock Type": "Digital + Key Lock",
      "Volume": "78 L",
      "Weight": "190 kg",
      "Dimensions": "74(h) x 48.6(w) x 51(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "78 L (Digital)"
    ],
    "id": "godrej-matrix-2414-digi-kl",
    "cod_enabled": false
  },
  {
    "name": "Matrix 1814 (Digi)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-matrix-1814.webp",
    "price": 104299,
    "stock": 5,
    "summary": "Godrej Matrix 1814 (Digi) (59 L, 160 kg) with 300X Extreme Strength protection and Digital Lock, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "300X Extreme Strength",
      "Lock Type": "Digital Lock",
      "Volume": "59 L",
      "Weight": "160 kg",
      "Dimensions": "58.8(h) x 48.6(w) x 51(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "59 L (Digital)"
    ],
    "id": "godrej-matrix-1814-digi",
    "cod_enabled": false
  },
  {
    "name": "Matrix 3620 (KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-matrix-3620-kl.webp",
    "price": 199749,
    "stock": 5,
    "summary": "Godrej Matrix 3620 (KL) (215 L, 365 kg) with 300X Extreme Strength protection and Key Lock, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "300X Extreme Strength",
      "Lock Type": "Key Lock",
      "Volume": "215 L",
      "Weight": "365 kg",
      "Dimensions": "104.8(h) x 63.8(w) x 61.1(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "215 L (Key)"
    ],
    "id": "godrej-matrix-3620-kl",
    "cod_enabled": false
  },
  {
    "name": "Matrix 3016 (KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-matrix-3016-kl.webp",
    "price": 124949,
    "stock": 5,
    "summary": "Godrej Matrix 3016 (KL) (112 L, 255 kg) with 300X Extreme Strength protection and Key Lock, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "300X Extreme Strength",
      "Lock Type": "Key Lock",
      "Volume": "112 L",
      "Weight": "255 kg",
      "Dimensions": "89.5(h) x 53.6(w) x 51(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "112 L (Key)"
    ],
    "id": "godrej-matrix-3016-kl",
    "cod_enabled": false
  },
  {
    "name": "Matrix 2414 (KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-matrix-1814.webp",
    "price": 105299,
    "stock": 5,
    "summary": "Godrej Matrix 2414 (KL) (78 L, 190 kg) with 300X Extreme Strength protection and Key Lock, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "300X Extreme Strength",
      "Lock Type": "Key Lock",
      "Volume": "78 L",
      "Weight": "190 kg",
      "Dimensions": "74(h) x 48.6(w) x 51(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "78 L (Key)"
    ],
    "id": "godrej-matrix-2414-kl",
    "cod_enabled": false
  },
  {
    "name": "NX Advanced V2 560L (Digi+Bio+KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-nx-advanced-v2-560l-digi-bio-kl.webp",
    "price": 261199,
    "stock": 5,
    "summary": "Godrej NX Advanced V2 560L (Digi+Bio+KL) (560 L, 275 kg) with 200X High Strength protection and Digital + Biometric + Key Lock, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "200X High Strength",
      "Lock Type": "Digital + Biometric + Key Lock",
      "Volume": "560 L",
      "Weight": "275 kg",
      "Dimensions": "158(h) x 70(w) x 60(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "560 L (Digital)"
    ],
    "id": "godrej-nx-advanced-v2-560l-digi-bio-kl",
    "cod_enabled": false
  },
  {
    "name": "NX Advanced V2 370L (Digi+Bio+KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-nx-advanced-v2-370l-digi-bio-kl.webp",
    "price": 213949,
    "stock": 5,
    "summary": "Godrej NX Advanced V2 370L (Digi+Bio+KL) (370 L, 205 kg) with 200X High Strength protection and Digital + Biometric + Key Lock, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "200X High Strength",
      "Lock Type": "Digital + Biometric + Key Lock",
      "Volume": "370 L",
      "Weight": "205 kg",
      "Dimensions": "125(h) x 60(w) x 60(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "370 L (Digital)"
    ],
    "id": "godrej-nx-advanced-v2-370l-digi-bio-kl",
    "cod_enabled": false
  },
  {
    "name": "NX Advanced V2 210L (Digi+Bio+KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-nx-advanced-v2-210l-digi-bio-kl.webp",
    "price": 165549,
    "stock": 5,
    "summary": "Godrej NX Advanced V2 210L (Digi+Bio+KL) (210 L, 145 kg) with 200X High Strength protection and Digital + Biometric + Key Lock, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "200X High Strength",
      "Lock Type": "Digital + Biometric + Key Lock",
      "Volume": "210 L",
      "Weight": "145 kg",
      "Dimensions": "106(h) x 50(w) x 50(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "210 L (Digital)"
    ],
    "id": "godrej-nx-advanced-v2-210l-digi-bio-kl",
    "cod_enabled": false
  },
  {
    "name": "Rhino Advanced (Digi)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-rhino-advanced-digi.webp",
    "price": 59849,
    "stock": 5,
    "summary": "Godrej Rhino Advanced (Digi) (79 L, 52 kg) with 100X Moderate Strength protection and Digital Lock, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "100X Moderate Strength",
      "Lock Type": "Digital Lock",
      "Volume": "79 L",
      "Weight": "52 kg",
      "Dimensions": "61(h) x 46(w) x 41.5(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "79 L (Digital)"
    ],
    "id": "godrej-rhino-advanced-digi",
    "cod_enabled": false
  },
  {
    "name": "Rhino Advanced (KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-rhino-v1.webp",
    "price": 48749,
    "stock": 10,
    "summary": "Godrej Rhino Advanced (KL) (79 L, 51 kg) with 100X Moderate Strength protection and Key Lock, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "100X Moderate Strength",
      "Lock Type": "Key Lock",
      "Volume": "79 L",
      "Weight": "51 kg",
      "Dimensions": "61(h) x 46(w) x 40.7(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "79 L (Key)"
    ],
    "id": "godrej-rhino-advanced-kl",
    "cod_enabled": false
  },
  {
    "name": "Rhino (Digi)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-rhino-digi.webp",
    "price": 40149,
    "stock": 10,
    "summary": "Godrej Rhino (Digi) (55 L, 35 kg) with 100X Moderate Strength protection and Digital Lock, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "100X Moderate Strength",
      "Lock Type": "Digital Lock",
      "Volume": "55 L",
      "Weight": "35 kg",
      "Dimensions": "42.4(h) x 46(w) x 41.5(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "55 L (Digital)"
    ],
    "id": "godrej-rhino-digi",
    "cod_enabled": false
  },
  {
    "name": "Citadel 45 - V2 (KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-citadel-45-v2-kl.webp",
    "price": 44649,
    "stock": 10,
    "summary": "Godrej Citadel 45 - V2 (KL) (42 L, 56 kg) with 100X Moderate Strength protection and Key Lock, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "100X Moderate Strength",
      "Lock Type": "Key Lock",
      "Volume": "42 L",
      "Weight": "56 kg",
      "Dimensions": "47(h) x 49(w) x 45(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "42 L (Key)"
    ],
    "id": "godrej-citadel-45-v2-kl",
    "cod_enabled": false
  },
  {
    "name": "NX Pro Luxe 48L (Digi+Bio)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-nx-pro-luxe-48l-digi-bio.webp",
    "price": 51599,
    "stock": 5,
    "summary": "Godrej NX Pro Luxe 48L (Digi+Bio) (48 L, 29.5 kg) with 10X Standard Strength protection and Digital + Biometric, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock Type": "Digital + Biometric",
      "Volume": "48 L",
      "Weight": "29.5 kg",
      "Dimensions": "53(h) x 40(w) x 35(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "48 L (Digital)"
    ],
    "id": "godrej-nx-pro-luxe-48l-digi-bio",
    "cod_enabled": false
  },
  {
    "name": "NX Pro Luxe 30L (Digi+Bio)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-nx-pro-luxe-30l-digi-bio.webp",
    "price": 40549,
    "stock": 10,
    "summary": "Godrej NX Pro Luxe 30L (Digi+Bio) (30 L, 20.9 kg) with 10X Standard Strength protection and Digital + Biometric, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock Type": "Digital + Biometric",
      "Volume": "30 L",
      "Weight": "20.9 kg",
      "Dimensions": "33(h) x 40(w) x 35(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "30 L (Digital)"
    ],
    "id": "godrej-nx-pro-luxe-30l-digi-bio",
    "cod_enabled": false
  },
  {
    "name": "NX Pro Slide (Digi+Bio)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-nx-pro-slide-digi-bio.webp",
    "price": 26299,
    "stock": 10,
    "summary": "Godrej NX Pro Slide (Digi+Bio) (13 L, 13.4 kg) with 10X Standard Strength protection and Digital + Biometric, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock Type": "Digital + Biometric",
      "Volume": "13 L",
      "Weight": "13.4 kg",
      "Dimensions": "19.5(h) x 35.5(w) x 40(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "13 L (Digital)"
    ],
    "id": "godrej-nx-pro-slide-digi-bio",
    "cod_enabled": false
  },
  {
    "name": "NX Pro Seal (KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-nx-pro-seal-kl.webp",
    "price": 18299,
    "stock": 10,
    "summary": "Godrej NX Pro Seal (KL) (25 L, 15.69 kg) with 10X Standard Strength protection and Key Lock, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock Type": "Key Lock",
      "Volume": "25 L",
      "Weight": "15.69 kg",
      "Dimensions": "25(h) x 35(w) x 40(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "25 L (Key)"
    ],
    "id": "godrej-nx-pro-seal-kl",
    "cod_enabled": false
  },
  {
    "name": "NX Pro Plus 70L (Digi+Bio)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-nx-pro-plus-70l-digi-bio.webp",
    "price": 50949,
    "stock": 5,
    "summary": "Godrej NX Pro Plus 70L (Digi+Bio) (70 L, 27.1 kg) with 10X Standard Strength protection and Digital + Biometric, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock Type": "Digital + Biometric",
      "Volume": "70 L",
      "Weight": "27.1 kg",
      "Dimensions": "55.8(h) x 37(w) x 44.5(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "70 L (Digital)"
    ],
    "id": "godrej-nx-pro-plus-70l-digi-bio",
    "cod_enabled": false
  },
  {
    "name": "NX Pro Plus 45L (Digi+Bio)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-nx-pro-plus-45l-digi-bio.webp",
    "price": 39449,
    "stock": 10,
    "summary": "Godrej NX Pro Plus 45L (Digi+Bio) (45 L, 20.9 kg) with 10X Standard Strength protection and Digital + Biometric, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock Type": "Digital + Biometric",
      "Volume": "45 L",
      "Weight": "20.9 kg",
      "Dimensions": "50(h) x 35.5(w) x 33(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "45 L (Digital)"
    ],
    "id": "godrej-nx-pro-plus-45l-digi-bio",
    "cod_enabled": false
  },
  {
    "name": "NX Pro Plus 30L (Digi+Bio)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-nx-pro-plus-30l-digi-bio.webp",
    "price": 30399,
    "stock": 10,
    "summary": "Godrej NX Pro Plus 30L (Digi+Bio) (30 L, 15.8 kg) with 10X Standard Strength protection and Digital + Biometric, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock Type": "Digital + Biometric",
      "Volume": "30 L",
      "Weight": "15.8 kg",
      "Dimensions": "32(h) x 40(w) x 32(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "30 L (Digital)"
    ],
    "id": "godrej-nx-pro-plus-30l-digi-bio",
    "cod_enabled": false
  },
  {
    "name": "NX Pro Plus 15L (Digi+Bio)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-nx-pro-plus-15l-digi-bio.webp",
    "price": 21249,
    "stock": 10,
    "summary": "Godrej NX Pro Plus 15L (Digi+Bio) (15 L, 8.7 kg) with 10X Standard Strength protection and Digital + Biometric, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock Type": "Digital + Biometric",
      "Volume": "15 L",
      "Weight": "8.7 kg",
      "Dimensions": "25(h) x 35(w) x 25(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "15 L (Digital)"
    ],
    "id": "godrej-nx-pro-plus-15l-digi-bio",
    "cod_enabled": false
  },
  {
    "name": "NX Pro 40L (Digi)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-nx-pro-30l.webp",
    "price": 25999,
    "stock": 10,
    "summary": "Godrej NX Pro 40L (Digi) (40 L, 16 kg) with 10X Standard Strength protection and Digital Lock (Ebony & Ivory), backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock Type": "Digital Lock (Ebony & Ivory)",
      "Volume": "40 L",
      "Weight": "16 kg",
      "Dimensions": "42(h) x 35(w) x 35(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "40 L (Digital)"
    ],
    "id": "godrej-nx-pro-40l-digi",
    "cod_enabled": false
  },
  {
    "name": "NX Pro 25L (Digi)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-nx-pro-15l.webp",
    "price": 20049,
    "stock": 10,
    "summary": "Godrej NX Pro 25L (Digi) (25 L, 11 kg) with 10X Standard Strength protection and Digital Lock (Ebony & Ivory), backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock Type": "Digital Lock (Ebony & Ivory)",
      "Volume": "25 L",
      "Weight": "11 kg",
      "Dimensions": "20(h) x 42(w) x 37(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "25 L (Digital)"
    ],
    "id": "godrej-nx-pro-25l-digi",
    "cod_enabled": false
  },
  {
    "name": "NX Pro 8L (Digi)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-nx-pro-15l.webp",
    "price": 11249,
    "stock": 10,
    "summary": "Godrej NX Pro 8L (Digi) (8 L, 5 kg) with 10X Standard Strength protection and Digital Lock (Ebony & Ivory), backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock Type": "Digital Lock (Ebony & Ivory)",
      "Volume": "8 L",
      "Weight": "5 kg",
      "Dimensions": "20(h) x 30(w) x 20(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "8 L (Digital)"
    ],
    "id": "godrej-nx-pro-8l-digi",
    "cod_enabled": false
  },
  {
    "name": "NX Pro 33L (KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-nx-pro-33l-kl.webp",
    "price": 19799,
    "stock": 10,
    "summary": "Godrej NX Pro 33L (KL) (33 L, 14.5 kg) with 10X Standard Strength protection and Key Lock (Ebony & Ivory), backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock Type": "Key Lock (Ebony & Ivory)",
      "Volume": "33 L",
      "Weight": "14.5 kg",
      "Dimensions": "25(h) x 45.5(w) x 37.5(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "33 L (Key)"
    ],
    "id": "godrej-nx-pro-33l-kl",
    "cod_enabled": false
  },
  {
    "name": "NX Pro 15L (KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-nx-pro-15l-kl.webp",
    "price": 10049,
    "stock": 10,
    "summary": "Godrej NX Pro 15L (KL) (15 L, 9 kg) with 10X Standard Strength protection and Key Lock (Ebony & Ivory), backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock Type": "Key Lock (Ebony & Ivory)",
      "Volume": "15 L",
      "Weight": "9 kg",
      "Dimensions": "25(h) x 35(w) x 25(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "15 L (Key)"
    ],
    "id": "godrej-nx-pro-15l-kl",
    "cod_enabled": false
  },
  {
    "name": "E-Swipe (Digi)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-e-swipe-digi.webp",
    "price": 24899,
    "stock": 10,
    "summary": "Godrej E-Swipe (Digi) (35 L, 15.5 kg) with 10X Standard Strength protection and Digital + Swipe Card, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock Type": "Digital + Swipe Card",
      "Volume": "35 L",
      "Weight": "15.5 kg",
      "Dimensions": "25(h) x 45.5(w) x 37.5(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "35 L (Digital)"
    ],
    "id": "godrej-e-swipe-digi",
    "cod_enabled": false
  },
  {
    "name": "Premium Coffer (KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-premium-coffer-kl.webp",
    "price": 16049,
    "stock": 10,
    "summary": "Godrej Premium Coffer (KL) (22 L, 12.5 kg) with 10X Standard Strength protection and Key Lock, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock Type": "Key Lock",
      "Volume": "22 L",
      "Weight": "12.5 kg",
      "Dimensions": "25.4(h) x 36.2(w) x 34(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "22 L (Key)"
    ],
    "id": "godrej-premium-coffer-kl",
    "cod_enabled": false
  },
  {
    "name": "Cashbox (KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-cashbox-kl.webp",
    "price": 13249,
    "stock": 10,
    "summary": "Godrej Cashbox (KL) (6.3 L, 13.7 kg) with 10X Standard Strength protection and Key Lock Cashbox, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock Type": "Key Lock Cashbox",
      "Volume": "6.3 L",
      "Weight": "13.7 kg",
      "Dimensions": "15.1(h) x 35.6(w) x 25.4(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "6.3 L (Key)"
    ],
    "id": "godrej-cashbox-kl",
    "cod_enabled": false
  },
  {
    "name": "Privy (Digi)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-privy-digi.webp",
    "price": 23649,
    "stock": 10,
    "summary": "Godrej Privy (Digi) (25 L, 13 kg) with 10X Standard Strength protection and Digital Lock, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock Type": "Digital Lock",
      "Volume": "25 L",
      "Weight": "13 kg",
      "Dimensions": "18(h) x 40(w) x 35(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "25 L (Digital)"
    ],
    "id": "godrej-privy-digi",
    "cod_enabled": false
  },
  {
    "name": "NX Key Storage Locker",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-nx-key-storage-locker.webp",
    "price": 17949,
    "stock": 10,
    "summary": "Godrej NX Key Storage Locker (6.4 L, 7.3 kg) with 10X Standard Strength protection and Key Cabinet, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock Type": "Key Cabinet",
      "Volume": "6.4 L",
      "Weight": "7.3 kg",
      "Dimensions": "36(h) x 30(w) x 10(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "6.4 L (Key)"
    ],
    "id": "godrej-nx-key-storage-locker",
    "cod_enabled": false
  },
  {
    "name": "Centiguard 1060 Fire Resistant",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-centiguard-1060-fire-resistant.webp",
    "price": 104149,
    "stock": 5,
    "summary": "Godrej Centiguard 1060 Fire Resistant (169 L, 236 kg) with 90 Min Fire Resistant (ECB-S) protection and KL Rs. 1,04,149 / Digi Rs. 1,21,499, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "90 Min Fire Resistant (ECB-S)",
      "Lock Type": "KL Rs. 1,04,149 / Digi Rs. 1,21,499",
      "Volume": "169 L",
      "Weight": "236 kg",
      "Dimensions": "125.4(h) x 58(w) x 58.7(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "169 L (KL)"
    ],
    "id": "godrej-centiguard-1060-fire-resistant",
    "cod_enabled": false
  },
  {
    "name": "Centiguard 445 Fire Resistant (KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-centiguard-445-fire-resistant-kl.webp",
    "price": 55799,
    "stock": 5,
    "summary": "Godrej Centiguard 445 Fire Resistant (KL) (49 L, 118 kg) with 120 Min Fire Resistant (ECB-S) protection and Key Lock, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "120 Min Fire Resistant (ECB-S)",
      "Lock Type": "Key Lock",
      "Volume": "49 L",
      "Weight": "118 kg",
      "Dimensions": "63.9(h) x 49.5(w) x 53.7(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "49 L (Key)"
    ],
    "id": "godrej-centiguard-445-fire-resistant-kl",
    "cod_enabled": false
  },
  {
    "name": "Myst Big Book Safe (Combination Lock)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-myst-big-book-safe-combination-lock.webp",
    "price": 1749,
    "stock": 10,
    "summary": "Godrej Myst Big Book Safe (Combination Lock) (1.4 L, 0.78 kg) with Personal Gift Safe protection and Combination Lock (5 Book Covers), backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "Personal Gift Safe",
      "Lock Type": "Combination Lock (5 Book Covers)",
      "Volume": "1.4 L",
      "Weight": "0.78 kg",
      "Dimensions": "24.3(h) x 15.9(w) x 5.5(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "1.4 L (Combination)"
    ],
    "id": "godrej-myst-big-book-safe-combination-lock",
    "cod_enabled": false
  },
  {
    "name": "Myst Small Book Safe (Combination Lock)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-myst-small-book-safe-combination-lock.webp",
    "price": 1449,
    "stock": 10,
    "summary": "Godrej Myst Small Book Safe (Combination Lock) (0.7 L, 0.5 kg) with Personal Gift Safe protection and Combination Lock (5 Book Covers), backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "Personal Gift Safe",
      "Lock Type": "Combination Lock (5 Book Covers)",
      "Volume": "0.7 L",
      "Weight": "0.5 kg",
      "Dimensions": "18(h) x 11.8(w) x 5.5(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "0.7 L (Combination)"
    ],
    "id": "godrej-myst-small-book-safe-combination-lock",
    "cod_enabled": false
  },
  {
    "name": "Dreambox (KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-dreambox-kl.webp",
    "price": 3999,
    "stock": 10,
    "summary": "Godrej Dreambox (KL) (4.5 L, 2.4 kg) with Personal Gift Safe protection and Key Lock, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "Personal Gift Safe",
      "Lock Type": "Key Lock",
      "Volume": "4.5 L",
      "Weight": "2.4 kg",
      "Dimensions": "17(h) x 23(w) x 17(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "4.5 L (Key)"
    ],
    "id": "godrej-dreambox-kl",
    "cod_enabled": false
  },
  {
    "name": "Verge Drawer Safe (Bio / Digi)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-verge-drawer-safe-bio-digi.webp",
    "price": 13549,
    "stock": 10,
    "summary": "Godrej Verge Drawer Safe (Bio / Digi) (2 L, 4.5 kg) with Personal Drawer Safe protection and Digi Rs. 13,549 / Bio Rs. 14,049, backed by official Godrej Security Solutions warranty.",
    "specs": {
      "Strength": "Personal Drawer Safe",
      "Lock Type": "Digi Rs. 13,549 / Bio Rs. 14,049",
      "Volume": "2 L",
      "Weight": "4.5 kg",
      "Dimensions": "8.4(h) x 34(w) x 25.8(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "2 L (Digi)"
    ],
    "id": "godrej-verge-drawer-safe-bio-digi",
    "cod_enabled": false
  },
  {
    "name": "Pro Spinetech Classic SE",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-sw-pro-spinetech-classic-se.webp",
    "price": 46235,
    "stock": 8,
    "firmness": "firm",
    "type": "foam",
    "summary": "Official 2026 Sleepwell Pro Spinetech Classic SE featuring Profiled Orthopedic Latex construction for restorative sleep, available in all standard and custom cot sizes.",
    "specs": {
      "Construction": "Profiled Orthopedic Latex",
      "Comfort": "Firm",
      "Thickness": "15.0 cm (6), 17.5 cm (7), 20.0 cm (8)",
      "Warranty": "10 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "sleepwell-pro-spinetech-classic-se",
    "cod_enabled": false
  },
  {
    "name": "Springfresh Pocket Spring Classic",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-sw-springfresh-pocket-spring-classic.webp",
    "price": 37546,
    "stock": 8,
    "firmness": "medium",
    "type": "spring",
    "summary": "Official 2026 Sleepwell Springfresh Pocket Spring Classic featuring Pocket Spring + Soft Quiltec construction for restorative sleep, available in all standard and custom cot sizes.",
    "specs": {
      "Construction": "Pocket Spring + Soft Quiltec",
      "Comfort": "Medium",
      "Thickness": "15.0 cm (6), 20.0 cm (8)",
      "Warranty": "7 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "sleepwell-springfresh-pocket-spring-classic",
    "cod_enabled": false
  },
  {
    "name": "Nexa Plus Premium",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-sw-nexa-plus-premium.webp",
    "price": 34146,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Official 2026 Sleepwell Nexa Plus Premium featuring Pro Nexa Responsive Foam construction for restorative sleep, available in all standard and custom cot sizes.",
    "specs": {
      "Construction": "Pro Nexa Responsive Foam",
      "Comfort": "Medium",
      "Thickness": "15.0 cm (6), 17.5 cm (7), 20.0 cm (8)",
      "Warranty": "7 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "sleepwell-nexa-plus-premium",
    "cod_enabled": false
  },
  {
    "name": "Durafirm Latex",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-sw-durafirm-latex.webp",
    "price": 30299,
    "stock": 8,
    "firmness": "firm",
    "type": "coir",
    "summary": "Official 2026 Sleepwell Durafirm Latex featuring Natural Latex + Firm Support construction for restorative sleep, available in all standard and custom cot sizes.",
    "specs": {
      "Construction": "Natural Latex + Firm Support",
      "Comfort": "Firm",
      "Thickness": "12.5 cm (5), 15.0 cm (6), 17.5 cm (7)",
      "Warranty": "10 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "sleepwell-durafirm-latex",
    "cod_enabled": false
  },
  {
    "name": "Durafirm Premium SE",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-sw-durafirm-premium-se.webp",
    "price": 27033,
    "stock": 8,
    "firmness": "firm",
    "type": "coir",
    "summary": "Official 2026 Sleepwell Durafirm Premium SE featuring Firm Orthopedic Support construction for restorative sleep, available in all standard and custom cot sizes.",
    "specs": {
      "Construction": "Firm Orthopedic Support",
      "Comfort": "Firm",
      "Thickness": "12.5 cm (5), 15.0 cm (6), 17.5 cm (7)",
      "Warranty": "7 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "sleepwell-durafirm-premium-se",
    "cod_enabled": false
  },
  {
    "name": "Durafirm Classic SE",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-sw-durafirm-classic-se.webp",
    "price": 22015,
    "stock": 8,
    "firmness": "firm",
    "type": "coir",
    "summary": "Official 2026 Sleepwell Durafirm Classic SE featuring Firm Everyday Back Support construction for restorative sleep, available in all standard and custom cot sizes.",
    "specs": {
      "Construction": "Firm Everyday Back Support",
      "Comfort": "Firm",
      "Thickness": "12.5 cm (5), 15.0 cm (6), 17.5 cm (7)",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "sleepwell-durafirm-classic-se",
    "cod_enabled": false
  },
  {
    "name": "Durafirm Premium (C) SE",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-sw-durafirm-premium-c-se.webp",
    "price": 27033,
    "stock": 8,
    "firmness": "firm",
    "type": "coir",
    "summary": "Official 2026 Sleepwell Durafirm Premium (C) SE featuring Rubberised Coir + Ortho Foam construction for restorative sleep, available in all standard and custom cot sizes.",
    "specs": {
      "Construction": "Rubberised Coir + Ortho Foam",
      "Comfort": "Firm",
      "Thickness": "12.5 cm (5), 15.0 cm (6), 17.5 cm (7)",
      "Warranty": "7 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "sleepwell-durafirm-premium-c-se",
    "cod_enabled": false
  },
  {
    "name": "Durafirm Classic (C) SE",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-sw-durafirm-classic-c-se.webp",
    "price": 22015,
    "stock": 8,
    "firmness": "firm",
    "type": "coir",
    "summary": "Official 2026 Sleepwell Durafirm Classic (C) SE featuring Rubberised Coir Firm Mattress construction for restorative sleep, available in all standard and custom cot sizes.",
    "specs": {
      "Construction": "Rubberised Coir Firm Mattress",
      "Comfort": "Firm",
      "Thickness": "12.5 cm (5), 15.0 cm (6), 17.5 cm (7)",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "sleepwell-durafirm-classic-c-se",
    "cod_enabled": false
  },
  {
    "name": "FitRest Plus Premium SE",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-sw-fitrest-plus-premium-se.webp",
    "price": 25799,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Official 2026 Sleepwell FitRest Plus Premium SE featuring Ergonomic Active Recovery Foam construction for restorative sleep, available in all standard and custom cot sizes.",
    "specs": {
      "Construction": "Ergonomic Active Recovery Foam",
      "Comfort": "Medium",
      "Thickness": "12.5 cm (5), 15.0 cm (6), 17.5 cm (7)",
      "Warranty": "7 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "sleepwell-fitrest-plus-premium-se",
    "cod_enabled": false
  },
  {
    "name": "Utsav Comfort Premium S",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-sw-utsav-comfort-premium-s.webp",
    "price": 22886,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Official 2026 Sleepwell Utsav Comfort Premium S featuring Quiltec Comfort Everyday Foam construction for restorative sleep, available in all standard and custom cot sizes.",
    "specs": {
      "Construction": "Quiltec Comfort Everyday Foam",
      "Comfort": "Medium",
      "Thickness": "12.5 cm (5), 15.0 cm (6), 17.5 cm (7)",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "sleepwell-utsav-comfort-premium-s",
    "cod_enabled": false
  },
  {
    "name": "Utsav Comfort Classic SE",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-sw-utsav-comfort-classic-se.webp",
    "price": 14276,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Official 2026 Sleepwell Utsav Comfort Classic SE featuring Balanced Comfort PU Foam construction for restorative sleep, available in all standard and custom cot sizes.",
    "specs": {
      "Construction": "Balanced Comfort PU Foam",
      "Comfort": "Medium",
      "Thickness": "11.5 cm (4.5), 14.0 cm (5.5), 16.5 cm (6.5)",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "sleepwell-utsav-comfort-classic-se",
    "cod_enabled": false
  },
  {
    "name": "Utsav Comfort Regular SE",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-sw-utsav-comfort-regular-se.webp",
    "price": 13446,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Official 2026 Sleepwell Utsav Comfort Regular SE featuring Everyday Value Foam Mattress construction for restorative sleep, available in all standard and custom cot sizes.",
    "specs": {
      "Construction": "Everyday Value Foam Mattress",
      "Comfort": "Medium",
      "Thickness": "10.0 cm (4), 12.5 cm (5), 15.0 cm (6)",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "sleepwell-utsav-comfort-regular-se",
    "cod_enabled": false
  },
  {
    "name": "Champ Classic SE",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-sw-champ-classic-se.webp",
    "price": 13820,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Official 2026 Sleepwell Champ Classic SE featuring Durable Family Comfort Foam construction for restorative sleep, available in all standard and custom cot sizes.",
    "specs": {
      "Construction": "Durable Family Comfort Foam",
      "Comfort": "Medium",
      "Thickness": "12.5 cm (5), 15.0 cm (6), 17.5 cm (7)",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "sleepwell-champ-classic-se",
    "cod_enabled": false
  },
  {
    "name": "Champ Classic Ortho SE",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-sw-champ-classic-ortho-se.webp",
    "price": 10754,
    "stock": 8,
    "firmness": "firm",
    "type": "foam",
    "summary": "Official 2026 Sleepwell Champ Classic Ortho SE featuring Budget Firm Ortho Mattress construction for restorative sleep, available in all standard and custom cot sizes.",
    "specs": {
      "Construction": "Budget Firm Ortho Mattress",
      "Comfort": "Firm",
      "Thickness": "10.0 cm (4), 12.5 cm (5), 15.0 cm (6)",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "sleepwell-champ-classic-ortho-se",
    "cod_enabled": false
  },
  {
    "name": "Champ Regular SE",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-sw-champ-regular-se.webp",
    "price": 10330,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Official 2026 Sleepwell Champ Regular SE featuring Lightweight Value Mattress construction for restorative sleep, available in all standard and custom cot sizes.",
    "specs": {
      "Construction": "Lightweight Value Mattress",
      "Comfort": "Medium",
      "Thickness": "10.0 cm (4), 12.5 cm (5), 15.0 cm (6)",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "sleepwell-champ-regular-se",
    "cod_enabled": false
  },
  {
    "name": "Champ Lite SE",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-sw-champ-lite-se.webp",
    "price": 8187,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Official 2026 Sleepwell Champ Lite SE featuring Entry-Level Sleepwell Foam construction for restorative sleep, available in all standard and custom cot sizes.",
    "specs": {
      "Construction": "Entry-Level Sleepwell Foam",
      "Comfort": "Medium",
      "Thickness": "10.0 cm (4)",
      "Warranty": "3 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "sleepwell-champ-lite-se",
    "cod_enabled": false
  },
  {
    "name": "Sleepwell LuxeShield Mattress Protector",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-pillow-studio.webp",
    "price": 1869,
    "stock": 14,
    "summary": "Waterproof breathable terry mattress protector in Beige & Grey across Single to King sizes.",
    "specs": {
      "Brand": "Sleepwell Home Comfort",
      "Availability": "In-showroom & online"
    },
    "sizes": [
      "Single (72x36)",
      "Queen (75x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "sleepwell-sleepwell-luxeshield-mattress-protector",
    "cod_enabled": false
  },
  {
    "name": "Sleepwell Shield Mattress Protector",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-pillow-studio.webp",
    "price": 1099,
    "stock": 14,
    "summary": "Essential waterproof mattress protector guarding against spills, dust, and allergens in Beige & Grey.",
    "specs": {
      "Brand": "Sleepwell Home Comfort",
      "Availability": "In-showroom & online"
    },
    "sizes": [
      "Single (72x36)",
      "Queen (75x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "sleepwell-sleepwell-shield-mattress-protector",
    "cod_enabled": false
  },
  {
    "name": "Sleepwell Pro Naturalle Pillow",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-pillow-studio.webp",
    "price": 5249,
    "stock": 14,
    "summary": "Flagship luxury 100% natural latex Sleepwell pillow (60 x 38 x 12.5 cm) for plush cool-touch neck support.",
    "specs": {
      "Brand": "Sleepwell Home Comfort",
      "Availability": "In-showroom & online"
    },
    "sizes": [
      "Standard (27x17 in)"
    ],
    "id": "sleepwell-sleepwell-pro-naturalle-pillow",
    "cod_enabled": false
  },
  {
    "name": "Sleepwell Pro Latex Pillow",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-pillow-studio.webp",
    "price": 2549,
    "stock": 14,
    "summary": "Natural latex bouncy comfort pillow (58 x 38 x 12.5 cm) with breathable pin-core airflow.",
    "specs": {
      "Brand": "Sleepwell Home Comfort",
      "Availability": "In-showroom & online"
    },
    "sizes": [
      "Standard (27x17 in)"
    ],
    "id": "sleepwell-sleepwell-pro-latex-pillow",
    "cod_enabled": false
  },
  {
    "name": "Sleepwell FitRest Pillow",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-pillow-studio.webp",
    "price": 1349,
    "stock": 14,
    "summary": "Enhanced comfort ergonomic pillow (63.5 x 38 x 9 cm) designed for active daily recovery.",
    "specs": {
      "Brand": "Sleepwell Home Comfort",
      "Availability": "In-showroom & online"
    },
    "sizes": [
      "Standard (27x17 in)"
    ],
    "id": "sleepwell-sleepwell-fitrest-pillow",
    "cod_enabled": false
  },
  {
    "name": "Sleepwell Easy Rest Pillow",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-pillow-studio.webp",
    "price": 1139,
    "stock": 14,
    "summary": "Soft supportive everyday Sleepwell pillow (63.5 x 38 x 9 cm) with breathable knitted cover.",
    "specs": {
      "Brand": "Sleepwell Home Comfort",
      "Availability": "In-showroom & online"
    },
    "sizes": [
      "Standard (27x17 in)"
    ],
    "id": "sleepwell-sleepwell-easy-rest-pillow",
    "cod_enabled": false
  },
  {
    "name": "Sleepwell Utsav Premium Pillow",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-pillow-studio.webp",
    "price": 969,
    "stock": 14,
    "summary": "Essential comfort plush fibre pillow (42 x 65 cm) for lightweight airy cushioning.",
    "specs": {
      "Brand": "Sleepwell Home Comfort",
      "Availability": "In-showroom & online"
    },
    "sizes": [
      "Standard (27x17 in)"
    ],
    "id": "sleepwell-sleepwell-utsav-premium-pillow",
    "cod_enabled": false
  },
  {
    "name": "Sleepwell Utsav Pillow",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-pillow-studio.webp",
    "price": 759,
    "stock": 14,
    "summary": "Soft everyday Sleepwell fibre pillow (43 x 69 cm) for reliable daily sleep comfort.",
    "specs": {
      "Brand": "Sleepwell Home Comfort",
      "Availability": "In-showroom & online"
    },
    "sizes": [
      "Standard (27x17 in)"
    ],
    "id": "sleepwell-sleepwell-utsav-pillow",
    "cod_enabled": false
  },
  {
    "name": "Sleepwell Umang XL Pillow (Set of 2)",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-pillow-studio.webp",
    "price": 1179,
    "stock": 14,
    "summary": "Value pack of two extra-large soft conjugated fibre pillows (43 x 69 cm).",
    "specs": {
      "Brand": "Sleepwell Home Comfort",
      "Availability": "In-showroom & online"
    },
    "sizes": [
      "Set of 2 (27x17 in)"
    ],
    "id": "sleepwell-sleepwell-umang-xl-pillow-set-of-2",
    "cod_enabled": false
  },
  {
    "name": "Sleepwell Umang L Pillow (Set of 2)",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-pillow-studio.webp",
    "price": 929,
    "stock": 14,
    "summary": "Value pack of two compact everyday fibre pillows (41 x 61 cm).",
    "specs": {
      "Brand": "Sleepwell Home Comfort",
      "Availability": "In-showroom & online"
    },
    "sizes": [
      "Set of 2 (16x24 in)"
    ],
    "id": "sleepwell-sleepwell-umang-l-pillow-set-of-2",
    "cod_enabled": false
  },
  {
    "name": "Sleepwell Ortho Pro Nexa Pillow",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-pillow-studio.webp",
    "price": 3779,
    "stock": 14,
    "summary": "Contoured cervical ortho pillow with Pro Nexa foam (60 x 36 x 11/9 cm) for neck pain relief.",
    "specs": {
      "Brand": "Sleepwell Home Comfort",
      "Availability": "In-showroom & online"
    },
    "sizes": [
      "Ortho Contour (27x17 in)"
    ],
    "id": "sleepwell-sleepwell-ortho-pro-nexa-pillow",
    "cod_enabled": false
  },
  {
    "name": "Sleepwell Ortho Pro Latex Pillow",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-pillow-studio.webp",
    "price": 3069,
    "stock": 14,
    "summary": "Contoured natural latex orthopedic pillow (60 x 36 x 11/9 cm) for cervical spine alignment.",
    "specs": {
      "Brand": "Sleepwell Home Comfort",
      "Availability": "In-showroom & online"
    },
    "sizes": [
      "Ortho Contour (27x17 in)"
    ],
    "id": "sleepwell-sleepwell-ortho-pro-latex-pillow",
    "cod_enabled": false
  },
  {
    "name": "Sleepwell Ortho Easy Rest Pillow",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-pillow-studio.webp",
    "price": 1249,
    "stock": 14,
    "summary": "Contoured orthopedic support pillow (61 x 35.5 x 9/7.5 cm) for firm neck alignment.",
    "specs": {
      "Brand": "Sleepwell Home Comfort",
      "Availability": "In-showroom & online"
    },
    "sizes": [
      "Ortho Contour (27x17 in)"
    ],
    "id": "sleepwell-sleepwell-ortho-easy-rest-pillow",
    "cod_enabled": false
  },
  {
    "name": "Peps Supreme Spring",
    "brand": "Peps",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-peps-peps-supreme-spring.webp",
    "price": 21100,
    "stock": 7,
    "firmness": "medium",
    "type": "spring",
    "summary": "Peps Supreme inner spring mattress with reinforced edge support and soft breathable fabric.",
    "specs": {
      "Construction": "Inner / Pocket Spring",
      "Comfort": "Medium",
      "Thickness": "6, 8, and 10 inch",
      "Warranty": "Up to 5+2 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "peps-peps-supreme-spring",
    "cod_enabled": false
  },
  {
    "name": "Peps Restonic Sanibel Plush Memory Foam",
    "brand": "Peps",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-peps-peps-restonic-sanibel-plush-memory-foam.webp",
    "price": 29303,
    "stock": 7,
    "firmness": "medium",
    "type": "spring",
    "summary": "Restonic Bonnell spring mattress layered with plush memory foam for deep pressure relief.",
    "specs": {
      "Construction": "Inner / Pocket Spring",
      "Comfort": "Medium",
      "Thickness": "6, 8, and 10 inch (Normal/Pillow/Euro Top)",
      "Warranty": "Up to 8+2 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "peps-peps-restonic-sanibel-plush-memory-foam",
    "cod_enabled": false
  },
  {
    "name": "Peps Restonic Ardene Plush Memory Foam",
    "brand": "Peps",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-peps-peps-restonic-ardene-plush-memory-foam.webp",
    "price": 33644,
    "stock": 7,
    "firmness": "medium",
    "type": "spring",
    "summary": "Individually pocketed Restonic spring mattress with memory foam top for zero partner disturbance.",
    "specs": {
      "Construction": "Inner / Pocket Spring",
      "Comfort": "Medium",
      "Thickness": "6, 8, and 10 inch (Normal/Pillow/Euro Top)",
      "Warranty": "Up to 8+2 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "peps-peps-restonic-ardene-plush-memory-foam",
    "cod_enabled": false
  },
  {
    "name": "Peps Spine Guard",
    "brand": "Peps",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-peps-peps-spine-guard.webp",
    "price": 49018,
    "stock": 7,
    "firmness": "firm",
    "type": "spring",
    "summary": "Orthopedic inner spring mattress combined with memory foam for targeted spinal alignment.",
    "specs": {
      "Construction": "Inner / Pocket Spring",
      "Comfort": "Firm",
      "Thickness": "6 and 8 inch",
      "Warranty": "Up to 8+2 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "peps-peps-spine-guard",
    "cod_enabled": false
  },
  {
    "name": "Peps Zenimo Denim Mattress",
    "brand": "Peps",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-peps-peps-zenimo-denim-mattress.webp",
    "price": 38998,
    "stock": 7,
    "firmness": "medium",
    "type": "spring",
    "summary": "Distinctive luxury denim-finished spring mattress combining modern aesthetics with plush comfort.",
    "specs": {
      "Construction": "Inner / Pocket Spring",
      "Comfort": "Medium",
      "Thickness": "6 and 8 inch (Normal/Pillow Top)",
      "Warranty": "Up to 8+2 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "peps-peps-zenimo-denim-mattress",
    "cod_enabled": false
  },
  {
    "name": "Peps Grand Palais Luxury Spring",
    "brand": "Peps",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-peps-peps-grand-palais-luxury-spring.webp",
    "price": 89963,
    "stock": 7,
    "firmness": "soft",
    "type": "spring",
    "summary": "Restonic ultra-luxury hotel-grade spring mattress with opulent pillow-top cushioning.",
    "specs": {
      "Construction": "Inner / Pocket Spring",
      "Comfort": "Soft",
      "Thickness": "8, 10, and 12 inch",
      "Warranty": "Up to 8+2 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "peps-peps-grand-palais-luxury-spring",
    "cod_enabled": false
  },
  {
    "name": "Peps Vivah Luxury Mattress",
    "brand": "Peps",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-peps-peps-vivah-luxury-mattress.webp",
    "price": 93984,
    "stock": 7,
    "firmness": "medium",
    "type": "spring",
    "summary": "Luxury couple's spring mattress crafted for undisturbed sleep and grand bedroom elegance.",
    "specs": {
      "Construction": "Inner / Pocket Spring",
      "Comfort": "Medium",
      "Thickness": "8, 10, and 12 inch",
      "Warranty": "Up to 8+2 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "peps-peps-vivah-luxury-mattress",
    "cod_enabled": false
  },
  {
    "name": "Peps Double Decker Ultraluxe",
    "brand": "Peps",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-peps-peps-double-decker-ultraluxe.webp",
    "price": 132874,
    "stock": 7,
    "firmness": "soft",
    "type": "spring",
    "summary": "Flagship Double Decker ultraluxe sleep system with dual-tier pocketed spring engineering.",
    "specs": {
      "Construction": "Inner / Pocket Spring",
      "Comfort": "Soft",
      "Thickness": "10, 12, and 16 inch",
      "Warranty": "Up to 8+2 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "peps-peps-double-decker-ultraluxe",
    "cod_enabled": false
  },
  {
    "name": "Peps Natural Latex Pillow",
    "brand": "Peps",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-peps-peps-natural-latex-pillow.webp",
    "price": 1869,
    "stock": 10,
    "summary": "100% natural latex pillow with cotton jersey knitted cover (20x11x3.14 in).",
    "specs": {
      "Brand": "Peps Dream Decor",
      "Type": "Official 2026 South Zone MRP"
    },
    "sizes": [
      "Standard"
    ],
    "id": "peps-peps-natural-latex-pillow",
    "cod_enabled": false
  },
  {
    "name": "Peps Stargaze Fibre Pillow",
    "brand": "Peps",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-peps-peps-stargaze-fibre-pillow.webp",
    "price": 699,
    "stock": 10,
    "summary": "Conjugate 15D fibre filled pillow with Swiss cotton shell (16x26 in).",
    "specs": {
      "Brand": "Peps Dream Decor",
      "Type": "Official 2026 South Zone MRP"
    },
    "sizes": [
      "16x26 in"
    ],
    "id": "peps-peps-stargaze-fibre-pillow",
    "cod_enabled": false
  },
  {
    "name": "Peps Stargaze Plus Pillow",
    "brand": "Peps",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-peps-peps-stargaze-plus-pillow.webp",
    "price": 799,
    "stock": 10,
    "summary": "Conjugate 15D fibre filled pillow with piped Swiss cotton shell (17x27 in).",
    "specs": {
      "Brand": "Peps Dream Decor",
      "Type": "Official 2026 South Zone MRP"
    },
    "sizes": [
      "17x27 in"
    ],
    "id": "peps-peps-stargaze-plus-pillow",
    "cod_enabled": false
  },
  {
    "name": "Peps Tender Plush Pillow",
    "brand": "Peps",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-peps-peps-tender-plush-pillow.webp",
    "price": 1099,
    "stock": 10,
    "summary": "7D conjugated fibre pillow with 300 TC gusseted cotton shell (17x27 in).",
    "specs": {
      "Brand": "Peps Dream Decor",
      "Type": "Official 2026 South Zone MRP"
    },
    "sizes": [
      "17x27 in"
    ],
    "id": "peps-peps-tender-plush-pillow",
    "cod_enabled": false
  },
  {
    "name": "Peps Natural Essense Memory Foam Pillow",
    "brand": "Peps",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-peps-peps-natural-essense-memory-foam-pillow.webp",
    "price": 3006,
    "stock": 10,
    "summary": "100% moulded memory foam pin-core pillow for pressure relief and shape retention (24x15.4 in).",
    "specs": {
      "Brand": "Peps Dream Decor",
      "Type": "Official 2026 South Zone MRP"
    },
    "sizes": [
      "24x15.4 in"
    ],
    "id": "peps-peps-natural-essense-memory-foam-pillow",
    "cod_enabled": false
  },
  {
    "name": "Peps Natural Essense PU Foam Pillow",
    "brand": "Peps",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-peps-peps-natural-essense-pu-foam-pillow.webp",
    "price": 2419,
    "stock": 10,
    "summary": "Moulded PU foam pin-core pillow engineered for breathable everyday neck support (24x15.4 in).",
    "specs": {
      "Brand": "Peps Dream Decor",
      "Type": "Official 2026 South Zone MRP"
    },
    "sizes": [
      "24x15.4 in"
    ],
    "id": "peps-peps-natural-essense-pu-foam-pillow",
    "cod_enabled": false
  },
  {
    "name": "Peps Waterproof Mattress Protector",
    "brand": "Peps",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-peps-peps-waterproof-mattress-protector.webp",
    "price": 2474,
    "stock": 10,
    "summary": "Terry fabric TPU-laminated waterproof mattress protector keeping mattresses fresh and spill-free.",
    "specs": {
      "Brand": "Peps Dream Decor",
      "Type": "Official 2026 South Zone MRP"
    },
    "sizes": [
      "Single (72x36)",
      "Queen (75x60)",
      "King (75x72)"
    ],
    "id": "peps-peps-waterproof-mattress-protector",
    "cod_enabled": false
  },
  {
    "name": "Peps Fitted Bed Sheet",
    "brand": "Peps",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-peps-peps-fitted-bed-sheet.webp",
    "price": 1489,
    "stock": 10,
    "summary": "Printed micro-polyester elasticated fitted bed sheet tailored for snug mattress fit.",
    "specs": {
      "Brand": "Peps Dream Decor",
      "Type": "Official 2026 South Zone MRP"
    },
    "sizes": [
      "Queen (75x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "peps-peps-fitted-bed-sheet",
    "cod_enabled": false
  },
  {
    "name": "Peps Cotton Pillow Covers (300 TC)",
    "brand": "Peps",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-peps-peps-cotton-pillow-covers-300-tc.webp",
    "price": 329,
    "stock": 10,
    "summary": "100% cotton 300 TC soft pillow covers available in Standard (18x28) and Jumbo (20x30).",
    "specs": {
      "Brand": "Peps Dream Decor",
      "Type": "Official 2026 South Zone MRP"
    },
    "sizes": [
      "Standard (18x28)",
      "Jumbo (20x30)"
    ],
    "id": "peps-peps-cotton-pillow-covers-300-tc",
    "cod_enabled": false
  },
  {
    "name": "Peps PU Foam Bolster",
    "brand": "Peps",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-peps-peps-pu-foam-bolster.webp",
    "price": 899,
    "stock": 10,
    "summary": "Supportive PU foam cylindrical bolster (24x9 in) for sofas and beds.",
    "specs": {
      "Brand": "Peps Dream Decor",
      "Type": "Official 2026 South Zone MRP"
    },
    "sizes": [
      "24x9 in"
    ],
    "id": "peps-peps-pu-foam-bolster",
    "cod_enabled": false
  },
  {
    "name": "Peps Arm Guard Memory Foam Pillow",
    "brand": "Peps",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-peps-peps-arm-guard-memory-foam-pillow.webp",
    "price": 2749,
    "stock": 10,
    "summary": "Anti-pressure moulded 100% memory foam L-shaped pillow with knitted zip cover for couples and side sleepers.",
    "specs": {
      "Brand": "Peps Dream Decor",
      "Type": "Official 2026 South Zone MRP"
    },
    "sizes": [
      "26x19 in"
    ],
    "id": "peps-peps-arm-guard-memory-foam-pillow",
    "cod_enabled": false
  },
  {
    "name": "Peps Flexi Neck Travel Pillow",
    "brand": "Peps",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-peps-peps-flexi-neck-travel-pillow.webp",
    "price": 989,
    "stock": 10,
    "summary": "100% pure memory foam contoured neck travel pillow for flights, trains, and car rides.",
    "specs": {
      "Brand": "Peps Dream Decor",
      "Type": "Official 2026 South Zone MRP"
    },
    "sizes": [
      "Memory Foam",
      "PU Foam"
    ],
    "id": "peps-peps-flexi-neck-travel-pillow",
    "cod_enabled": false
  },
  {
    "name": "Peps Car Neck Pillow (Memory Foam)",
    "brand": "Peps",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-peps-peps-car-neck-pillow-memory-foam.webp",
    "price": 1759,
    "stock": 10,
    "summary": "Ergonomic memory foam car headrest neck pillow (12x8x3.5 in) for fatigue-free drives.",
    "specs": {
      "Brand": "Peps Dream Decor",
      "Type": "Official 2026 South Zone MRP"
    },
    "sizes": [
      "Standard (12x8 in)"
    ],
    "id": "peps-peps-car-neck-pillow-memory-foam",
    "cod_enabled": false
  },
  {
    "name": "Peps Car Cushion (Memory Foam)",
    "brand": "Peps",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-peps-peps-car-cushion-memory-foam.webp",
    "price": 1429,
    "stock": 10,
    "summary": "Memory foam automotive seat/lumbar support cushion (12x12 in).",
    "specs": {
      "Brand": "Peps Dream Decor",
      "Type": "Official 2026 South Zone MRP"
    },
    "sizes": [
      "Standard (12x12 in)"
    ],
    "id": "peps-peps-car-cushion-memory-foam",
    "cod_enabled": false
  },
  {
    "name": "Peps Sofa Cum Bed (PU Foam)",
    "brand": "Peps",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-peps-peps-sofa-cum-bed-pu-foam.webp",
    "price": 13528,
    "stock": 10,
    "summary": "Convertible PU foam sofa cum bed available with or without arms in 72x36 and 72x48 sizes.",
    "specs": {
      "Brand": "Peps Dream Decor",
      "Type": "Official 2026 South Zone MRP"
    },
    "sizes": [
      "With Arm (72x36)",
      "With Arm (72x48)",
      "Without Arm (72x36)",
      "Without Arm (72x48)"
    ],
    "id": "peps-peps-sofa-cum-bed-pu-foam",
    "cod_enabled": false
  },
  {
    "name": "Peps Rollaway Bed & Cot",
    "brand": "Peps",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-peps-peps-rollaway-bed-cot.webp",
    "price": 24135,
    "stock": 10,
    "summary": "Space-saving foldable rollaway metal cot paired with a PU foam mattress (72x36 in) on smooth wheels.",
    "specs": {
      "Brand": "Peps Dream Decor",
      "Type": "Official 2026 South Zone MRP"
    },
    "sizes": [
      "Single 4 in (72x36)",
      "Single 5 in (72x36)"
    ],
    "id": "peps-peps-rollaway-bed-cot",
    "cod_enabled": false
  },
  {
    "name": "Cirrus Bond Plus Memory",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-cirrus-cirrus-bond-plus-memory.webp",
    "price": 24039,
    "stock": 8,
    "firmness": "firm",
    "type": "coir",
    "summary": "Patented rubberised coir and memory foam hybrid mattress for balanced orthopedic support.",
    "specs": {
      "Construction": "Rubberised Coir",
      "Comfort": "Firm",
      "Thickness": "5 and 6 inch",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "cirrus-cirrus-bond-plus-memory",
    "cod_enabled": false
  },
  {
    "name": "Cirrus Eco Plus ET",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-cirrus-cirrus-eco-plus-et.webp",
    "price": 23829,
    "stock": 8,
    "firmness": "firm",
    "type": "coir",
    "summary": "Patented Euro-top rubberised coir mattress delivering natural airflow and firm posture support.",
    "specs": {
      "Construction": "Rubberised Coir",
      "Comfort": "Firm",
      "Thickness": "6 inch",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "cirrus-cirrus-eco-plus-et",
    "cod_enabled": false
  },
  {
    "name": "Cirrus Nimbo Plus",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-cirrus-cirrus-nimbo-plus.webp",
    "price": 17193,
    "stock": 8,
    "firmness": "firm",
    "type": "coir",
    "summary": "Breathable rubberised coir mattress with plush comfort layer for cool coastal sleep.",
    "specs": {
      "Construction": "Rubberised Coir",
      "Comfort": "Firm",
      "Thickness": "5 and 6 inch",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "cirrus-cirrus-nimbo-plus",
    "cod_enabled": false
  },
  {
    "name": "Cirrus Bond Plus Regular",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-cirrus-cirrus-bond-plus-regular.webp",
    "price": 12697,
    "stock": 8,
    "firmness": "firm",
    "type": "coir",
    "summary": "High-density rubberised coir mattress engineered for dependable everyday spinal alignment.",
    "specs": {
      "Construction": "Rubberised Coir",
      "Comfort": "Firm",
      "Thickness": "4, 5, 6, and 8 inch",
      "Warranty": "3 to 5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "cirrus-cirrus-bond-plus-regular",
    "cod_enabled": false
  },
  {
    "name": "Cirrus Coir Bond Regular",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-cirrus-cirrus-coir-bond-regular.webp",
    "price": 15844,
    "stock": 8,
    "firmness": "firm",
    "type": "coir",
    "summary": "Classic firm rubberised coir mattress crafted by House of Peps for durable posture care.",
    "specs": {
      "Construction": "Rubberised Coir",
      "Comfort": "Firm",
      "Thickness": "5, 6, and 8 inch",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "cirrus-cirrus-coir-bond-regular",
    "cod_enabled": false
  },
  {
    "name": "Cirrus Nimbo Regular",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-cirrus-cirrus-nimbo-regular.webp",
    "price": 12501,
    "stock": 8,
    "firmness": "firm",
    "type": "coir",
    "summary": "Value-focused firm coir mattress with breathable quilted outer fabric.",
    "specs": {
      "Construction": "Rubberised Coir",
      "Comfort": "Firm",
      "Thickness": "4, 5, and 6 inch",
      "Warranty": "3 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "cirrus-cirrus-nimbo-regular",
    "cod_enabled": false
  },
  {
    "name": "Cirrus Cloud Plus Regular",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-cirrus-cirrus-cloud-plus-regular.webp",
    "price": 10944,
    "stock": 8,
    "firmness": "medium",
    "type": "coir",
    "summary": "Lightweight dual-comfort rubberised coir mattress for everyday family rooms.",
    "specs": {
      "Construction": "Rubberised Coir",
      "Comfort": "Medium",
      "Thickness": "4, 5, and 6 inch",
      "Warranty": "3 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "cirrus-cirrus-cloud-plus-regular",
    "cod_enabled": false
  },
  {
    "name": "Cirrus Kozybreeze",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-cirrus-cirrus-kozybreeze.webp",
    "price": 10134,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Breathable premium PU foam mattress designed for airy, affordable daily comfort.",
    "specs": {
      "Construction": "Premium Foam / Latex",
      "Comfort": "Medium",
      "Thickness": "4, 5, and 6 inch",
      "Warranty": "Up to 2+1 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "cirrus-cirrus-kozybreeze",
    "cod_enabled": false
  },
  {
    "name": "Cirrus Vista Foam",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-cirrus-cirrus-vista-foam.webp",
    "price": 13453,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Resilient high-density foam mattress delivering balanced body contouring.",
    "specs": {
      "Construction": "Premium Foam / Latex",
      "Comfort": "Medium",
      "Thickness": "4, 5, and 6 inch",
      "Warranty": "Up to 2+1 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "cirrus-cirrus-vista-foam",
    "cod_enabled": false
  },
  {
    "name": "Cirrus Inspree PU",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-cirrus-cirrus-inspree-pu.webp",
    "price": 15001,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Premium multi-layer PU foam mattress available in Normal and Euro Top finishes.",
    "specs": {
      "Construction": "Premium Foam / Latex",
      "Comfort": "Medium",
      "Thickness": "4, 5, 6, and 8 inch (Normal/Euro Top)",
      "Warranty": "Up to 5+2 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "cirrus-cirrus-inspree-pu",
    "cod_enabled": false
  },
  {
    "name": "Cirrus Caprina Gel Memory + Latex",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-cirrus-cirrus-caprina-gel-memory-latex.webp",
    "price": 25316,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Cooling gel memory foam paired with responsive latex foam for temperature-regulated sleep.",
    "specs": {
      "Construction": "Premium Foam / Latex",
      "Comfort": "Medium",
      "Thickness": "5 and 6 inch",
      "Warranty": "Up to 8+2 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "cirrus-cirrus-caprina-gel-memory-latex",
    "cod_enabled": false
  },
  {
    "name": "Cirrus Caprina HR + Latex",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-cirrus-cirrus-caprina-hr-latex.webp",
    "price": 36875,
    "stock": 8,
    "firmness": "firm",
    "type": "foam",
    "summary": "Long-life high-resilience foam and natural latex luxury mattress with up to 18+2 year warranty.",
    "specs": {
      "Construction": "Premium Foam / Latex",
      "Comfort": "Firm",
      "Thickness": "5 and 6 inch",
      "Warranty": "Up to 18+2 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "cirrus-cirrus-caprina-hr-latex",
    "cod_enabled": false
  },
  {
    "name": "Cirrus Pin Core Latex",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-cirrus-cirrus-pin-core-latex.webp",
    "price": 81334,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Flagship 100% pin-core natural latex mattress for organic buoyancy and cooling airflow.",
    "specs": {
      "Construction": "Premium Foam / Latex",
      "Comfort": "Medium",
      "Thickness": "5, 6, and 8 inch",
      "Warranty": "Up to 13+2 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "cirrus-cirrus-pin-core-latex",
    "cod_enabled": false
  },
  {
    "name": "Cirrus Tender Plush Foldable Travel Bed",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-cirrus-cirrus-tender-plush-foldable-travel-bed.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Compact tri-fold portable travel mattress from Cirrus (House of Peps) for guests and road trips.",
    "specs": {
      "Construction": "Premium Foam / Latex",
      "Comfort": "Medium",
      "Thickness": "Tri-fold Travel Bed",
      "Warranty": "Brand Warranty"
    },
    "sizes": [
      "Single Travel Fold"
    ],
    "id": "cirrus-cirrus-tender-plush-foldable-travel-bed",
    "cod_enabled": false
  },
  {
    "name": "Kurlon OrthoMagic Premium",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-orthomagic-premium.webp",
    "price": 0,
    "stock": 8,
    "firmness": "soft",
    "type": "coir",
    "summary": "Enhanced natural latex delivers responsive comfort and adaptive support while helping relieve pressure points, improve body relaxation and create a naturally restorative sleep experience inspired by the.",
    "specs": {
      "Feel": "Medium Soft",
      "Construction": "Coir",
      "Warranty": "12 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-orthomagic-premium",
    "cod_enabled": false
  },
  {
    "name": "Kurlon OrthoMagic Essential",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-orthomagic-essential.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "coir",
    "summary": "Crafted with natural latex comfort and responsive support layers, it helps promote healthier spinal alignment, ease pressure points and create a naturally restorative sleep environment that supports overall.",
    "specs": {
      "Feel": "Medium Firm",
      "Construction": "Coir",
      "Warranty": "12 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-orthomagic-essential",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Activ 5 Zone",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-activ-5-zone.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "coir",
    "summary": "A 5-zone body adaptive layer delivers targeted support and enhanced spine support, while memory foam relieves pressure and ultra-soft knited fabric stays naturally cool and breathable, for support that.",
    "specs": {
      "Feel": "Medium Firm",
      "Construction": "Coir",
      "Warranty": "12 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-activ-5-zone",
    "cod_enabled": false
  },
  {
    "name": "Kurlon SpineKare Premium",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-spinekare-premium.webp",
    "price": 0,
    "stock": 8,
    "firmness": "soft",
    "type": "foam",
    "summary": "Enhanced comfort layers and adaptive Body Zone support help distribute body weight evenly, reduce pressure points and promote balanced spinal alignment, helping you enjoy healthier posture and more.",
    "specs": {
      "Feel": "Medium Soft",
      "Construction": "Foam",
      "Warranty": "12 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-spinekare-premium",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Spinekare Essential",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-spinekare-essential.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Naturally soft bamboo fabric, gentle pressure relief and targeted Body Zone support work together to help maintain proper spinal alignment, encourage healthier posture and deliver comfortable, supportive.",
    "specs": {
      "Feel": "Medium Firm",
      "Construction": "Foam",
      "Warranty": "12 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-spinekare-essential",
    "cod_enabled": false
  },
  {
    "name": "Kurlon SpringRest Pocket Essential",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-springrest-pocket-essential.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "spring",
    "summary": "Pocket springs deliver targeted body support with zero partner disturbance, while a soft cushioned top quilt and high resilience foam keep every night comfortable, without the sinking feeling.",
    "specs": {
      "Feel": "Medium Firm",
      "Construction": "Spring",
      "Warranty": "10 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-springrest-pocket-essential",
    "cod_enabled": false
  },
  {
    "name": "Kurlon SpringRest Bonnell Premium",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-springrest-bonnell-premium.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "spring",
    "summary": "Bonnell springs and organic latex give ultimate, responsive bounce, while memory foam relieves pressure, sidewall support helps the matress retain its shape and high resilience foam prevents sinking, under.",
    "specs": {
      "Feel": "Medium Firm",
      "Construction": "Spring",
      "Warranty": "12 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-springrest-bonnell-premium",
    "cod_enabled": false
  },
  {
    "name": "Kurlon SpringRest Bonnell Essential",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-springrest-bonnell-essential.webp",
    "price": 0,
    "stock": 8,
    "firmness": "firm",
    "type": "spring",
    "summary": "Bonnell springs provide ultimate bounce, while sidewall support helps the matress retain its shape and high resilience foam prevents a sinking feeling, all beneath a soft cushioned top quilt.",
    "specs": {
      "Feel": "Firm",
      "Construction": "Spring",
      "Warranty": "10 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-springrest-bonnell-essential",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Kurlobond Premium",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-kurlobond-premium.webp",
    "price": 0,
    "stock": 8,
    "firmness": "soft",
    "type": "coir",
    "summary": "Plush memory foam cushioning works together with Smart Grid Coir support to provide enhanced pressure relief, balanced comfort and dependable orthopedic support, delivering a sleep experience designed for.",
    "specs": {
      "Feel": "Medium Soft",
      "Construction": "Coir",
      "Warranty": "12 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-kurlobond-premium",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Kurlobond Essential",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-kurlobond-essential.webp",
    "price": 0,
    "stock": 8,
    "firmness": "firm",
    "type": "coir",
    "summary": "Natural Smart Grid Coir delivers breathable comfort and dependable orthopedic support, while its durable construction helps maintain shape, stability and performance over time, making it an ideal choice for.",
    "specs": {
      "Feel": "Firm",
      "Construction": "Coir",
      "Warranty": "10 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-kurlobond-essential",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Klassic Premium",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-klassic-premium.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "coir",
    "summary": "Memory foam comfort layers combined with Ortho 3D support help reduce pressure points, improve overall sleeping comfort and provide dependable support, creating a sleep experience that feels comfortable.",
    "specs": {
      "Feel": "Medium Firm",
      "Construction": "Coir",
      "Warranty": "12 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-klassic-premium",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Klassic Essential",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-klassic-essential.webp",
    "price": 0,
    "stock": 8,
    "firmness": "firm",
    "type": "coir",
    "summary": "Thoughtfully designed comfort layers and reliable support come together to deliver consistent sleeping comfort, breathability and durability, making every night more relaxing while ensuring dependable.",
    "specs": {
      "Feel": "Firm",
      "Construction": "Coir",
      "Warranty": "10 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-klassic-essential",
    "cod_enabled": false
  },
  {
    "name": "Kurlon DuoRest Latex",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-duorest-latex.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "coir",
    "summary": "Natural latex comfort and resilient support layers work together to ease pressure points, improve comfort and provide responsive support, helping create a healthier and more comfortable sleep experience.",
    "specs": {
      "Feel": "Medium Firm",
      "Construction": "Coir",
      "Warranty": "10 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-duorest-latex",
    "cod_enabled": false
  },
  {
    "name": "Kurlon DuoRest Popular",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-duorest-popular.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "coir",
    "summary": "A cloud-soft quilted top and resilient comfort that adapts to your body come together with balanced back support, delivering anti-sagging, long-lasting comfort for everyday sleep.",
    "specs": {
      "Feel": "Medium Firm",
      "Construction": "Coir",
      "Warranty": "10 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-duorest-popular",
    "cod_enabled": false
  },
  {
    "name": "Kurlon DuoRest Essential",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-duorest-essential.webp",
    "price": 0,
    "stock": 8,
    "firmness": "firm",
    "type": "coir",
    "summary": "A soft quilted top and resilient comfort that adapts to your body provide balanced back support, with anti-sagging construction that keeps comfort long-lasting, night after night.",
    "specs": {
      "Feel": "Firm",
      "Construction": "Coir",
      "Warranty": "10 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-duorest-essential",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Springo Pocket",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-springo-pocket.webp",
    "price": 0,
    "stock": 8,
    "firmness": "soft",
    "type": "spring",
    "summary": "Individually encased pocket springs minimize partner disturbance while providing personalized support and pressure relief, helping each sleeper enjoy greater comfort, improved support and uninterrupted.",
    "specs": {
      "Feel": "Medium Soft",
      "Construction": "Spring",
      "Warranty": "10 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-springo-pocket",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Springo Bonnell",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-springo-bonnell.webp",
    "price": 0,
    "stock": 8,
    "firmness": "soft",
    "type": "spring",
    "summary": "Responsive Bonnell springs provide reliable support, lasting resilience and consistent comfort throughout the matress, helping maintain shape over time while delivering a comfortable and refreshing sleep.",
    "specs": {
      "Feel": "Medium Soft",
      "Construction": "Spring",
      "Warranty": "10 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-springo-bonnell",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Inspire",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-inspire.webp",
    "price": 0,
    "stock": 8,
    "firmness": "firm",
    "type": "coir",
    "summary": "Natural rubberised coir keeps the matress cool and breathable while providing balanced back support, topped with an ultra-soft quilt for long-lasting, anti-sagging comfort every night.",
    "specs": {
      "Feel": "Firm",
      "Construction": "Coir",
      "Warranty": "12 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-inspire",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Diamond",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-diamond.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "A premium gentle feel meets enhanced back support, as high resilience foam prevents a sinking feeling and breathable knited fabric keeps you comfortable, with anti-skid fabric on the base.",
    "specs": {
      "Feel": "Medium Firm",
      "Construction": "Foam",
      "Warranty": "10 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-diamond",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Fombed Ortho",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-fombed-ortho.webp",
    "price": 0,
    "stock": 8,
    "firmness": "firm",
    "type": "coir",
    "summary": "Engineered for dependable orthopedic support, its durable construction helps maintain healthy posture, reduce body strain and provide consistent comfort, making it a reliable choice for everyday sleep Firm.",
    "specs": {
      "Feel": "Firm",
      "Construction": "Coir",
      "Warranty": "10 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-fombed-ortho",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Pure Coir Premium",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-pure-coir-premium.webp",
    "price": 0,
    "stock": 8,
    "firmness": "firm",
    "type": "coir",
    "summary": "Natural Airflow, Consistent Back Support Cozy comfort with Soft Foam quilt Breathable & Cool with Natural Rubberized Coir Posture maintainance with Rebonded Foam Soft foam quilt Natural airflow for cooler.",
    "specs": {
      "Feel": "Firm",
      "Construction": "Coir",
      "Warranty": "10 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-pure-coir-premium",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Pure Coir Essential",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-pure-coir-essential.webp",
    "price": 0,
    "stock": 8,
    "firmness": "firm",
    "type": "coir",
    "summary": "Firm Back Support, Naturally Cooler Cozy comfort with Soft Foam quilt Firmness & Support with Rubberized Coir Firm Support with STR8 Coir Pad Soft foam quilt Natural airflow for cooler sleep Firm Coir.",
    "specs": {
      "Feel": "Firm",
      "Construction": "Coir",
      "Warranty": "10 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-pure-coir-essential",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Easy Plus Premium",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-easy-plus-premium.webp",
    "price": 0,
    "stock": 8,
    "firmness": "soft",
    "type": "foam",
    "summary": "Designed with dual-side usability and balanced comfort layers, it o\ufb00ers versatility, dependable support and lasting comfort, allowing you to enjoy a sleep surface that adapts to your changing preferences.",
    "specs": {
      "Feel": "Medium Soft",
      "Construction": "Foam",
      "Warranty": "10 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-easy-plus-premium",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Easy Plus Essential",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-easy-plus-essential.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Lightweight Comfort, Use Either Side A premium cushioning top and lightweight, durable construction make this matress easy to handle, o\ufb00ering dual side usage along with anti-microbial and hypoallergenic.",
    "specs": {
      "Feel": "Medium Firm",
      "Construction": "Foam",
      "Warranty": "5 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-easy-plus-essential",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Easy Star",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-easy-star.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Soft, Breathable, Hypoallergenic Comfort Soft, breathable fabric and a lightweight, durable build o\ufb00er dual side usage, while anti-microbial and hypoallergenic properties help keep your sleep space fresh.",
    "specs": {
      "Feel": "Medium Firm",
      "Construction": "Foam",
      "Warranty": "5 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-easy-star",
    "cod_enabled": false
  },
  {
    "name": "Kurlon KurloCoir Essential",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-kurlocoir-essential.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "coir",
    "summary": "Soft Touch, Firm Support Cozy comfort with Soft Foam quilt Breathable & Cool with Natural Rubberized Coir Firm Support with STR8 Coir Pad Soft foam quilt Firm Back Support Naturally Cool & Breathable Soft.",
    "specs": {
      "Feel": "Medium Firm",
      "Construction": "Coir",
      "Warranty": "2 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-kurlocoir-essential",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Teensy Ortho",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-teensy-ortho.webp",
    "price": 0,
    "stock": 8,
    "firmness": "firm",
    "type": "coir",
    "summary": "Firm Back Support For Everyday Comfort Cozy comfort with Soft Foam quilt Posture Maintenance with Rebonded Foam Firm Support with STR8 Coir Pad Soft foam quilt Firm Back Support Natural Airflow Everyday.",
    "specs": {
      "Feel": "Firm",
      "Construction": "Coir",
      "Warranty": "2 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-teensy-ortho",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Ortho Plus Natural Grid",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-ortho-plus-natural-grid.webp",
    "price": 0,
    "stock": 8,
    "firmness": "firm",
    "type": "spring",
    "summary": "Firm Support That Breathes Naturally Cozy comfort with Soft Foam quilt Smart Grid Coir Soft High Resilience foam High Resilience foam Airmesh botom fabric Natural Smart Grid Coir Adaptive Back Support.",
    "specs": {
      "Feel": "Firm",
      "Construction": "Spring",
      "Warranty": "10 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-ortho-plus-natural-grid",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Ortho Plus Spring",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-ortho-plus-spring.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "spring",
    "summary": "A pocket spring core responds independently to every movement, isolating motion so partners sleep undisturbed, while ergonomic support, beter pressure relief and optimal airflow keep the medium firm comfort.",
    "specs": {
      "Feel": "Medium Firm",
      "Construction": "Spring",
      "Warranty": "10 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-ortho-plus-spring",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Ortho Plus Latex",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-ortho-plus-latex.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "A natural latex layer provides responsive bounce, pressure relief and body contouring, while ergonomic support, enhanced airflow and motion isolation deliver a medium firm feel that supports every inch of you.",
    "specs": {
      "Feel": "medium firm",
      "Construction": "Foam",
      "Warranty": "10 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-ortho-plus-latex",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Ortho Plus",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-ortho-plus.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Smart Support, Lasting Comfort Polycoton Knited Fabric Body Zone Profiled High Resilience Foam High Resilience foam Airmesh botom fabric Natural & Breathable Fabric Long lasting support Body zone support.",
    "specs": {
      "Feel": "Medium Firm",
      "Construction": "Foam",
      "Warranty": "10 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-ortho-plus",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Dual Plus",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-dual-plus.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Flip It, Sleep Your Way Polycoton Knited Fabric Soft PU Foam Body Zone Profiled High Resilience Foam High Resilience foam Polycoton Knited Fabric Natural & Breathable Fabric Be er Airflow Dual Side Usage.",
    "specs": {
      "Feel": "Medium Firm",
      "Construction": "Foam",
      "Warranty": "10 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-dual-plus",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Ortho Comfort",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-ortho-comfort.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Balanced Comfort For Everyday Sleep Polycoton Knited Fabric Body Zone Profiled High Resilience Foam High Resilience foam Airmesh botom fabric Natural & Breathable Fabric Enhanced Airflow Perfect Spine.",
    "specs": {
      "Feel": "Medium Firm",
      "Construction": "Foam",
      "Warranty": "5 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-ortho-comfort",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Orthopedic Roll Pack",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-orthopedic-roll-pack.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Firm high resilience foam delivers lasting orthopedic support for proper spine alignment, while soft knited fabric keeps the surface fresh and airy, giving you a medium firm feel for restful sleep.",
    "specs": {
      "Feel": "medium firm",
      "Construction": "Foam",
      "Warranty": "10 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-orthopedic-roll-pack",
    "cod_enabled": false
  },
  {
    "name": "Kurlon Dual Roll Pack",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-dual-roll-pack.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "One Matress, Two Comfort Levels Knited Fabric Soft PU Foam High Resilience foam Knited Fabric Soft Kni ed Fabric Dual Side Comfort Strong Core Support Soft PU Foam",
    "specs": {
      "Feel": "Medium Firm",
      "Construction": "Foam",
      "Warranty": "5 Years",
      "Catalogue": "Kurlon 2026 South Zone"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "kurlon-kurlon-dual-roll-pack",
    "cod_enabled": false
  },
  {
    "name": "Waldorf",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-waldorf.webp",
    "price": 0,
    "stock": 6,
    "summary": "Godrej Interio Waldorf from the official 2026 Bedroom Collection, backed by manufacturer warranty and showroom support.",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door",
      "4 Door"
    ],
    "id": "godrej-interio-waldorf",
    "cod_enabled": false
  },
  {
    "name": "Kalista Series",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-kalista-series.webp",
    "price": 0,
    "stock": 6,
    "summary": "Godrej Interio Kalista Series from the official 2026 Bedroom Collection, backed by manufacturer warranty and showroom support.",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door",
      "4 Door"
    ],
    "id": "godrej-interio-kalista-series",
    "cod_enabled": false
  },
  {
    "name": "Ray Bed Set",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-ray-bed-set.webp",
    "price": 0,
    "stock": 6,
    "summary": "The headboard of the bed has Designed with two openable",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-ray-bed-set",
    "cod_enabled": false
  },
  {
    "name": "Grande Advance Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-grande-advance-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "Part of the Dura-wood The bed has a sturdy look with",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-grande-advance-bed",
    "cod_enabled": false
  },
  {
    "name": "Zurina Bed Set",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-zurina-bed-set.webp",
    "price": 0,
    "stock": 6,
    "summary": "The bed is well supported by The sturdy wood panels",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-zurina-bed-set",
    "cod_enabled": false
  },
  {
    "name": "Allura Bed Set",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-allura-bed-set.webp",
    "price": 0,
    "stock": 6,
    "summary": "The headboard of the Allura Bed Match it with a wardrobe",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-allura-bed-set",
    "cod_enabled": false
  },
  {
    "name": "Arcadia Bed Set",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-arcadia-bed-set.webp",
    "price": 0,
    "stock": 6,
    "summary": "Stylishly designed headboard When paired with the",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-arcadia-bed-set",
    "cod_enabled": false
  },
  {
    "name": "Eden Bedroom Set",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-eden-bedroom-set.webp",
    "price": 0,
    "stock": 6,
    "summary": "A very simple design that The large storage underneath",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-eden-bedroom-set",
    "cod_enabled": false
  },
  {
    "name": "Ergonest Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-ergonest-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Ergonest bed redefines rest Individual mattress incline (3\u00b0-80\u00b0)",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-ergonest-bed",
    "cod_enabled": false
  },
  {
    "name": "Utopia Bed Set",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-utopia-bed-set.webp",
    "price": 0,
    "stock": 6,
    "summary": "The sturdy Sheesham wood The upholstered headboard",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-utopia-bed-set",
    "cod_enabled": false
  },
  {
    "name": "Goldust V2 Bed Set",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-goldust-v2-bed-set.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Goldust V2 is an Comes with bedside",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-goldust-v2-bed-set",
    "cod_enabled": false
  },
  {
    "name": "Apex Nx Bed Set",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-apex-nx-bed-set.webp",
    "price": 0,
    "stock": 6,
    "summary": "Designed to grace The CNC pattern is an",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-apex-nx-bed-set",
    "cod_enabled": false
  },
  {
    "name": "Adriana Bed Set",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-adriana-bed-set.webp",
    "price": 0,
    "stock": 6,
    "summary": "The bed set comes in The understructure is made",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-adriana-bed-set",
    "cod_enabled": false
  },
  {
    "name": "Alina Nx Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-alina-nx-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "Great style and functionality The tufted V-shape headboard",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-alina-nx-bed",
    "cod_enabled": false
  },
  {
    "name": "Doze V3 Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-doze-v3-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Doze V3 bed makes a The cushions can be dropped",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-doze-v3-bed",
    "cod_enabled": false
  },
  {
    "name": "Zion Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-zion-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The contemporary design The strikingly tall white",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-zion-bed",
    "cod_enabled": false
  },
  {
    "name": "Adria Bed Set",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-adria-bed-set.webp",
    "price": 0,
    "stock": 6,
    "summary": "An elegant bed that comes Bed structure consists of a",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-adria-bed-set",
    "cod_enabled": false
  },
  {
    "name": "Oaklyn Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-oaklyn-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Oaklyn Bed brings a Rich wood tones create a restful",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-oaklyn-bed",
    "cod_enabled": false
  },
  {
    "name": "Cove Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-cove-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Cove Bed welcomes you Made from high-quality",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-cove-bed",
    "cod_enabled": false
  },
  {
    "name": "Sketch Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-sketch-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Sketch bed is charming Made from solid rubber",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-sketch-bed",
    "cod_enabled": false
  },
  {
    "name": "Zyne Series Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-zyne-series-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Zyne series brings The dresser features clean",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-zyne-series-bed",
    "cod_enabled": false
  },
  {
    "name": "Conflux Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-conflux-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Conflux is a harmonious The stylish headboard with",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-conflux-bed",
    "cod_enabled": false
  },
  {
    "name": "Elys Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-elys-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The impressive design of the The headboard has convenient",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-elys-bed",
    "cod_enabled": false
  },
  {
    "name": "Stud Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-stud-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Stud bed is an attention An ergonomically-designed",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-stud-bed",
    "cod_enabled": false
  },
  {
    "name": "Chime Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-chime-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "With its sleek and modern The PVC foiled headboard in a",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-chime-bed",
    "cod_enabled": false
  },
  {
    "name": "Solara Nx Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-solara-nx-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "Experience comfort with the The headboard is elegantly",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-solara-nx-bed",
    "cod_enabled": false
  },
  {
    "name": "Zenith Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-zenith-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Zenith Bed features a Its open headboard includes",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-zenith-bed",
    "cod_enabled": false
  },
  {
    "name": "Fiona Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-fiona-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "A simple and minimal look Metal structure provides",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-fiona-bed",
    "cod_enabled": false
  },
  {
    "name": "Lumin Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-lumin-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "Lumin is designed to brighten With wireless charging side",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-lumin-bed",
    "cod_enabled": false
  },
  {
    "name": "Kyro Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-kyro-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Kyro bed combines It offers lift-up or pull-out storage",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-kyro-bed",
    "cod_enabled": false
  },
  {
    "name": "Lush Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-lush-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "This bed combines comfort Featuring lift-up or pull-out",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-lush-bed",
    "cod_enabled": false
  },
  {
    "name": "Muse Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-muse-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Muse bed blends comfort It features lift-up or pull-out",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-muse-bed",
    "cod_enabled": false
  },
  {
    "name": "Elio Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-elio-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Elio Bed brings together Its distinctive fully upholstered",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-elio-bed",
    "cod_enabled": false
  },
  {
    "name": "Zyra Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-zyra-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "Designed around everyday Fully upholstered and",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-zyra-bed",
    "cod_enabled": false
  },
  {
    "name": "Summit Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-summit-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Summit bed combines Fully upholstered with a",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-summit-bed",
    "cod_enabled": false
  },
  {
    "name": "Rubik Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-rubik-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Rubik bed blends style It features three storage",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-rubik-bed",
    "cod_enabled": false
  },
  {
    "name": "Celestia Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-celestia-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Celestia bed combines Featuring three storage",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-celestia-bed",
    "cod_enabled": false
  },
  {
    "name": "Upmods NX Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-upmods-nx-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "A new furniture range designed for easy customisation. With multiple size options",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-upmods-nx-bed",
    "cod_enabled": false
  },
  {
    "name": "Elemy NX Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-elemy-nx-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "With a grooved headboard The neutral color palette",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-elemy-nx-bed",
    "cod_enabled": false
  },
  {
    "name": "Electra NX Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-electra-nx-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "Stylish and functional, the The headboard has a top",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-electra-nx-bed",
    "cod_enabled": false
  },
  {
    "name": "Stash NX Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-stash-nx-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The sleek design of the Stash",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-stash-nx-bed",
    "cod_enabled": false
  },
  {
    "name": "Willow NX Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-willow-nx-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Willow NX headboard The Willow NX headboard",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-willow-nx-bed",
    "cod_enabled": false
  },
  {
    "name": "Lattice NX Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-lattice-nx-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "Stylish, clean lines of this The headboard is",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-lattice-nx-bed",
    "cod_enabled": false
  },
  {
    "name": "Trove NX Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-trove-nx-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Trove NX headboard has The bed has a simple linear",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-trove-nx-bed",
    "cod_enabled": false
  },
  {
    "name": "Verona NX Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-verona-nx-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The classic design of the The synthetic leatherette",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-verona-nx-bed",
    "cod_enabled": false
  },
  {
    "name": "Eudora NX Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-eudora-nx-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The soothing finish and colour With a matching bedside",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-eudora-nx-bed",
    "cod_enabled": false
  },
  {
    "name": "Chocolate NX Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-chocolate-nx-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The complete set is not only Pair with a matching",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-chocolate-nx-bed",
    "cod_enabled": false
  },
  {
    "name": "Trio NX Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-trio-nx-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Trio NX headboard The cushions make a",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-trio-nx-bed",
    "cod_enabled": false
  },
  {
    "name": "Reve Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-reve-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "Reve is a cosy, imaginative The Reve bed creates a",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-reve-bed",
    "cod_enabled": false
  },
  {
    "name": "Pearl Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-pearl-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The curved edges of the bed The smooth finish looks",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-pearl-bed",
    "cod_enabled": false
  },
  {
    "name": "Opal Pro Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-opal-pro-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The metallic structure and The Black colour of the bed",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-opal-pro-bed",
    "cod_enabled": false
  },
  {
    "name": "EQ Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-eq-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The EQ range of products are These products are made",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-eq-bed",
    "cod_enabled": false
  },
  {
    "name": "Esca Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-esca-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "A stylish metal bed with tall Thick and slender metal rods",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-esca-bed",
    "cod_enabled": false
  },
  {
    "name": "Diwan V2 Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-diwan-v2-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "The traditional and evergreen Ideal for living spaces, guest",
    "specs": {
      "Collection": "Godrej Interio Bedroom Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "id": "godrej-interio-diwan-v2-bed",
    "cod_enabled": false
  },
  {
    "name": "Majesta Plus Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-majesta-plus-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Durable and ergonomic Clearly visible top grains of",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-majesta-plus-sofa",
    "cod_enabled": false
  },
  {
    "name": "Orlando Plus Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-orlando-plus-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Pure leather upholstery that Recron-filled high backrest that",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-orlando-plus-sofa",
    "cod_enabled": false
  },
  {
    "name": "Orleans Advance Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-orleans-advance-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Elevated sofa upholstered Designed with special",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-orleans-advance-sofa",
    "cod_enabled": false
  },
  {
    "name": "Bayflow Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-bayflow-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "A trendy, luxurious sofa with Curvaceous contours in",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-bayflow-sofa",
    "cod_enabled": false
  },
  {
    "name": "Fluffy Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-fluffy-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Fluffy is a luxurious sofa Broad, rounded armrests with",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-fluffy-sofa",
    "cod_enabled": false
  },
  {
    "name": "Cedar Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-cedar-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Distinct-looking mid-back sofa Crafted from long-lasting",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-cedar-sofa",
    "cod_enabled": false
  },
  {
    "name": "Vesta Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-vesta-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Vesta Sofa is imagined Softly inward cushions",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-vesta-sofa",
    "cod_enabled": false
  },
  {
    "name": "Zenara Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-zenara-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Zenara sofa reimagines Its full backrest provides",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-zenara-sofa",
    "cod_enabled": false
  },
  {
    "name": "Stilla Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-stilla-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "With its soft, nest-like form Dual-tone upholstery",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-stilla-sofa",
    "cod_enabled": false
  },
  {
    "name": "Chubby Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-chubby-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The soft, enveloping form with Its high back offers plush comfort",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-chubby-sofa",
    "cod_enabled": false
  },
  {
    "name": "Lavana Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-lavana-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Solid acacia wood and A lower backrest invites",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-lavana-sofa",
    "cod_enabled": false
  },
  {
    "name": "Ristova Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-ristova-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Ristova sofa brings mid Crafted in solid acacia wood",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-ristova-sofa",
    "cod_enabled": false
  },
  {
    "name": "Ventura Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-ventura-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Ventura is a luxurious Comfortable seating with",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-ventura-sofa",
    "cod_enabled": false
  },
  {
    "name": "Encardo Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-encardo-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Robust rubberwood frame Easy-to-maintain PVC",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-encardo-sofa",
    "cod_enabled": false
  },
  {
    "name": "Eminent Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-eminent-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Eminent sofa delivers Pocket springs and soft foam",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-eminent-sofa",
    "cod_enabled": false
  },
  {
    "name": "Celestial Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-celestial-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Celestial sofa surrounds Pocket springs and plush",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-celestial-sofa",
    "cod_enabled": false
  },
  {
    "name": "Adore Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-adore-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Adore sofa offers a Smooth upholstery feels cool to",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-adore-sofa",
    "cod_enabled": false
  },
  {
    "name": "Zeftig Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-zeftig-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Zeftig sofa stands out Designed for deep, sinking",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-zeftig-sofa",
    "cod_enabled": false
  },
  {
    "name": "Opulent Advance Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-opulent-advance-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "High quality multi-step Contemporary two-tone PVC",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-opulent-advance-sofa",
    "cod_enabled": false
  },
  {
    "name": "Paradise Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-paradise-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Paradise sofa with its soft The high-backrest provides",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-paradise-sofa",
    "cod_enabled": false
  },
  {
    "name": "Opulence Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-opulence-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Experience luxurious comfort in The high backrest provides",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-opulence-sofa",
    "cod_enabled": false
  },
  {
    "name": "Lift Up Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-lift-up-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Lift Up's innovative design Portable, self-supporting",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-lift-up-sofa",
    "cod_enabled": false
  },
  {
    "name": "Ecstatic Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-ecstatic-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Ecstatic Sofa blends cool Smooth, soft upholstery feels",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-ecstatic-sofa",
    "cod_enabled": false
  },
  {
    "name": "Pebby Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-pebby-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "A perfect blend of form and Wide armrests hold snacks",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-pebby-sofa",
    "cod_enabled": false
  },
  {
    "name": "Pod Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-pod-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Blending style and Lean back and unwind!",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-pod-sofa",
    "cod_enabled": false
  },
  {
    "name": "Canopy Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-canopy-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Canopy Sofa: Where Thick, plush cushions offer",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-canopy-sofa",
    "cod_enabled": false
  },
  {
    "name": "Beaver Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-beaver-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Designed to be your favourite Ultra-soft upholstery in",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-beaver-sofa",
    "cod_enabled": false
  },
  {
    "name": "Fleur Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-fleur-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Fleur Sofa is like a warm Rolled arms add a classic",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-fleur-sofa",
    "cod_enabled": false
  },
  {
    "name": "Pinstripe Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-pinstripe-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Make room for more with Unique self-designed fabric",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-pinstripe-sofa",
    "cod_enabled": false
  },
  {
    "name": "Bow Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-bow-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Meet Bow: two roomy Soft backrests offer deep",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-bow-sofa",
    "cod_enabled": false
  },
  {
    "name": "Metosa Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-metosa-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Metosa sofa combines Designed to pack compactly",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-metosa-sofa",
    "cod_enabled": false
  },
  {
    "name": "Sitnix Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-sitnix-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Sitnix sofa blends plush Its compact flat-pack",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-sitnix-sofa",
    "cod_enabled": false
  },
  {
    "name": "Rollista Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-rollista-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The dual-toned Rollista Designed to pack compactly",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-rollista-sofa",
    "cod_enabled": false
  },
  {
    "name": "Epic Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-epic-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Epic sofa stands out A cushioned headrest and",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-epic-sofa",
    "cod_enabled": false
  },
  {
    "name": "Solace Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-solace-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Solace sofa brings Its mid-height backrest offers",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-solace-sofa",
    "cod_enabled": false
  },
  {
    "name": "Quadrate Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-quadrate-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "With its clean lines and boxy Built on a solid wood frame",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-quadrate-sofa",
    "cod_enabled": false
  },
  {
    "name": "Jive Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-jive-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Warm tones and a A mid-height backrest offers",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-jive-sofa",
    "cod_enabled": false
  },
  {
    "name": "Parto Plus Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-parto-plus-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Backrest with a horizontal Compact, contemporary",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-parto-plus-sofa",
    "cod_enabled": false
  },
  {
    "name": "Bobbin Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-bobbin-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Crafted with Pinewood From cosy living rooms to large",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-bobbin-sofa",
    "cod_enabled": false
  },
  {
    "name": "Monarch Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-monarch-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Seasoned solid wood frame High quality synthetic leather",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-monarch-sofa",
    "cod_enabled": false
  },
  {
    "name": "Bevelark Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-bevelark-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Minimal, angular backrest Sturdy understructure made",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-bevelark-sofa",
    "cod_enabled": false
  },
  {
    "name": "Vertex V2 Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-vertex-v2-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "High-back sofa offering Broad seating space plus",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-vertex-v2-sofa",
    "cod_enabled": false
  },
  {
    "name": "Highrolla Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-highrolla-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "A perfect solution to all types of Console is deep enough to store",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-highrolla-sofa",
    "cod_enabled": false
  },
  {
    "name": "Rejoice Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-rejoice-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Sturdy framework made of solid Generously cushioned backrest",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-rejoice-sofa",
    "cod_enabled": false
  },
  {
    "name": "Glee Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-glee-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Comfortable and stylish, the Generously cushioned backrest",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-glee-sofa",
    "cod_enabled": false
  },
  {
    "name": "Aspire Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-aspire-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Aspire sofa's mid-back Rounded armrests and soft",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-aspire-sofa",
    "cod_enabled": false
  },
  {
    "name": "Rewind Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-rewind-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Aesthetically pleasing Rounded armrests with",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-rewind-sofa",
    "cod_enabled": false
  },
  {
    "name": "Zompy Advance Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-zompy-advance-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Fine craftsmanship with Attractive form with sleek, soft",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-zompy-advance-sofa",
    "cod_enabled": false
  },
  {
    "name": "Pangram Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-pangram-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Pangram features Multiple configurations allow",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-pangram-sofa",
    "cod_enabled": false
  },
  {
    "name": "Vespera Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-vespera-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Vespera sofa's foam-filled Versatile design allows for",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-vespera-sofa",
    "cod_enabled": false
  },
  {
    "name": "Supreme Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-supreme-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "A combination of Solid rounded armrest",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-supreme-sofa",
    "cod_enabled": false
  },
  {
    "name": "Types of Legs Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-types-of-legs-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Choose from different armrest and backrest",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-types-of-legs-sofa",
    "cod_enabled": false
  },
  {
    "name": "Transpose Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-transpose-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Premium comfort plus a Upholstered sofa that",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-transpose-sofa",
    "cod_enabled": false
  },
  {
    "name": "Indulge Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-indulge-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Indulge sofa combines style Backrest and armrests adjust",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-indulge-sofa",
    "cod_enabled": false
  },
  {
    "name": "Olan Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-olan-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Olan sofa bed is a stylish By day, it's a chic 3-seater",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-olan-sofa",
    "cod_enabled": false
  },
  {
    "name": "Windsor Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-windsor-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "An innovative solution with Transformation from sofa to",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-windsor-sofa",
    "cod_enabled": false
  },
  {
    "name": "Twogether Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-twogether-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Modern, minimalistic diwan The system effortlessly pulls",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-twogether-sofa",
    "cod_enabled": false
  },
  {
    "name": "Denite Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-denite-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Denite sofa bed is the By day, it's a sleek 3-seater",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-denite-sofa",
    "cod_enabled": false
  },
  {
    "name": "Cubed Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-cubed-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "When every square foot Cube-shaped cushions offer",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-cubed-sofa",
    "cod_enabled": false
  },
  {
    "name": "Tune-In Recliner",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-tune-in-recliner.webp",
    "price": 0,
    "stock": 6,
    "summary": "Tune-In is a touch mechanism The smooth motorised reclining",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "1 Seater",
      "2 Seater",
      "3 Seater"
    ],
    "id": "godrej-interio-tune-in-recliner",
    "cod_enabled": false
  },
  {
    "name": "Tune-In Recliner Chair",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-tune-in-recliner-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "The single-seater Tune-In Integrated USB-A and C ports",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "1 Seater",
      "2 Seater",
      "3 Seater"
    ],
    "id": "godrej-interio-tune-in-recliner-chair",
    "cod_enabled": false
  },
  {
    "name": "Luster Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-luster-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The L-shaped design of Easily adjust the motorized",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-luster-sofa",
    "cod_enabled": false
  },
  {
    "name": "Swing Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-swing-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Swing recliner's Upholstered with superior",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-swing-sofa",
    "cod_enabled": false
  },
  {
    "name": "Alantra Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-alantra-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Composite leather upholstery Smooth and noiseless reclining",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-alantra-sofa",
    "cod_enabled": false
  },
  {
    "name": "Clermont Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-clermont-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Smooth and noiseless reclining Composite leather upholstery",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-clermont-sofa",
    "cod_enabled": false
  },
  {
    "name": "Ebb Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-ebb-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Ebb recliner's sleek Power-controlled recliner",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-ebb-sofa",
    "cod_enabled": false
  },
  {
    "name": "Ohio Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-ohio-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Built for those who take their Reclines smoothly from upright",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-ohio-sofa",
    "cod_enabled": false
  },
  {
    "name": "Omak Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-omak-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Omak Recliner is ideal for Dual-tone elegance",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-omak-sofa",
    "cod_enabled": false
  },
  {
    "name": "Nurest Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-nurest-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Nurest's stylish design The recline function adjusts to",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-nurest-sofa",
    "cod_enabled": false
  },
  {
    "name": "Nurest Rocker",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-nurest-rocker.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Nurest Rocker is made for A smooth recline, gentle",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "1 Seater",
      "2 Seater",
      "3 Seater"
    ],
    "id": "godrej-interio-nurest-rocker",
    "cod_enabled": false
  },
  {
    "name": "Glide Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-glide-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Glide recliner combines Touch-controlled power",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-glide-sofa",
    "cod_enabled": false
  },
  {
    "name": "Slow Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-slow-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Slow recliner brings everyday Breathable, twill-textured",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "3 Seater",
      "3+2 Set",
      "1 Seater"
    ],
    "id": "godrej-interio-slow-sofa",
    "cod_enabled": false
  },
  {
    "name": "Raffin Desk Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-raffin-desk-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Raffin Work Desk Circular top suits laptops",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-raffin-desk-table",
    "cod_enabled": false
  },
  {
    "name": "Raffin Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-raffin-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Raffin Coffee Table's Sliding circular panel offers",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-raffin-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Alice Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-alice-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Simple yet sleek design that Easy access shelf neatly tucks",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-alice-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Acura Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-acura-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Ultra-modern combination of The Wenge finish of the coffee",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-acura-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Bloom Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-bloom-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Rubberwood understructure MS sheet at the base, with a",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-bloom-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Dual Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-dual-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Modern enough to give an Crafted with a notch for",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-dual-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Meraki Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-meraki-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Rectangular contemporary Added storage with two open",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-meraki-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Opulent V2 Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-opulent-v2-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Sturdy Sheesham wood frame Luxurious aesthetic that is neatly",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-opulent-v2-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Splenda Pro Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-splenda-pro-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Simple is better. It is especially There is nothing more fitting",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-splenda-pro-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Victoria Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-victoria-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Sophisticated walnut finish Sturdy durable rubberwood",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-victoria-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Skyline Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-skyline-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Made of durable toughened Inspired by a love for",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-skyline-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Harmony Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-harmony-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "High load-bearing capacity Minimalistic design with a",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-harmony-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Accord Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-accord-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Accord can up the style The modern, clean design",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-accord-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Davy Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-davy-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "A sleek table with generous Storage shelves on each",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-davy-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Diante Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-diante-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Concealed, spacious dual Tabletop and drawer",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-diante-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Nefer Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-nefer-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Inspired by the beauty The bold use of curves",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-nefer-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Silv Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-silv-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The brown-tinted tabletop The bottom structure",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-silv-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Travit Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-travit-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "A unique blend of The minimalistic design",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-travit-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Reson Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-reson-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Using the design principle of Generous open storage space",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-reson-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Garcia Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-garcia-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Garcia beautifully blends the The design is sleek and",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-garcia-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Transpose V2 Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-transpose-v2-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "A coffee table that can The top panel mounted with",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-transpose-v2-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Vesta Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-vesta-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The tabletop of tinted The curved wooden edges",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-vesta-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Jaxon Compact Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-jaxon-compact-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Jaxon Compact coffee The walnut finish adds a",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-jaxon-compact-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Jaxon Large Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-jaxon-large-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Jaxon Large coffee table Dual tabletops can be easily",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-jaxon-large-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Milee Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-milee-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Milee coffee table is Easily transform the table",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-milee-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Milee Coffee Dining Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-milee-coffee-dining-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Milee Gazibo Whether you need a surface",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-milee-coffee-dining-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Axil Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-axil-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Axil Coffee Table makes a Sculptural yet versatile, it",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-axil-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Elo Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-elo-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Elo Coffee Table is crafted Its bold triangular tabletop",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-elo-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Aira Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-aira-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Aira Coffee Table blends Its sculptural curves create",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-aira-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Kiva Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-kiva-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Kiva Coffee Table Its spacious top, framed",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-kiva-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Nura Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-nura-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Nura Coffee Table is crafted Its sculptural panel-style base",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-nura-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Ruvo Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-ruvo-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Ruvo Coffee Table is Its distinctive base combines",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-ruvo-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Ember Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-ember-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Ember Coffee Table is Its rounded tabletop and",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-ember-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Eira Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-eira-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Eira Coffee Table features Highly durable, it handles",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-eira-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Liora Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-liora-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Liora Coffee Table is Its sculptural conical base",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-liora-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Nami Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-nami-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Nami Coffee Table is Its asymmetrical base",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-nami-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Orrin Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-orrin-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Orrin Coffee Table pairs a Its low-height design with short",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-orrin-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Tessel Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-tessel-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Tessel Coffee Table is a Two offset squares support",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-tessel-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Aspen Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-aspen-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Aspen Coffee table's From coffee cups to casual",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-aspen-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Lumi Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-lumi-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Lumi Coffee Table A sculptural mango wood",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-lumi-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Good Charms Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-good-charms-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Crafted from acacia wood A subtle marble pattern",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-good-charms-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Tova Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-tova-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Tova Corner table is one Made from solid acacia",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-tova-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Edward Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-edward-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Sophisticated walnut finish Sturdy durable rubberwood",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-edward-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Allan Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-allan-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Tall, dark, and handsome Ideal beside a sofa for easy",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-allan-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Troika Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-troika-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Troika, which means a team of 3 Available in two heights and",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-troika-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Jaxon Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-jaxon-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Innovative in design, the Keep a clutter-free workspace",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-jaxon-coffee-table",
    "cod_enabled": false
  },
  {
    "name": "Opulent V2 Display Unit",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-opulent-v2-display-unit.webp",
    "price": 0,
    "stock": 6,
    "summary": "Luxurious aesthetic with Sturdy Sheesham wood",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-opulent-v2-display-unit",
    "cod_enabled": false
  },
  {
    "name": "Octane Display Unit",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-octane-display-unit.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Octane Display Unit is Its open, grid-like geometry feels",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-octane-display-unit",
    "cod_enabled": false
  },
  {
    "name": "Cinq Display Unit",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-cinq-display-unit.webp",
    "price": 0,
    "stock": 6,
    "summary": "Cinq is a modern storage Its sleek modules, set on airy",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-cinq-display-unit",
    "cod_enabled": false
  },
  {
    "name": "Meraki Series Display Unit",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-meraki-series-display-unit.webp",
    "price": 0,
    "stock": 6,
    "summary": "Perfect home for media Cleverly designed with a curved",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-meraki-series-display-unit",
    "cod_enabled": false
  },
  {
    "name": "Good Charms Display Unit",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-good-charms-display-unit.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Good Charms units feature Gently rounded sides soften",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-good-charms-display-unit",
    "cod_enabled": false
  },
  {
    "name": "Reve Display Unit",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-reve-display-unit.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Reve display unit turns Open shelves help children",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-reve-display-unit",
    "cod_enabled": false
  },
  {
    "name": "Display Expo Large",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-display-expo-large.webp",
    "price": 0,
    "stock": 6,
    "summary": "Durable media unit made Economical solution for",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-display-expo-large",
    "cod_enabled": false
  },
  {
    "name": "Display Expo Small",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-display-expo-small.webp",
    "price": 0,
    "stock": 6,
    "summary": "Durable media unit made Perfect solution for compact",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-display-expo-small",
    "cod_enabled": false
  },
  {
    "name": "Display Media Unit 1",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-display-media-unit-1.webp",
    "price": 0,
    "stock": 6,
    "summary": "Classic design media Durable and economical",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-display-media-unit-1",
    "cod_enabled": false
  },
  {
    "name": "Display Media Unit 2",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-display-media-unit-2.webp",
    "price": 0,
    "stock": 6,
    "summary": "Contemporary media unit Value-for-money solution",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-display-media-unit-2",
    "cod_enabled": false
  },
  {
    "name": "Sienna Display Unit",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-sienna-display-unit.webp",
    "price": 0,
    "stock": 6,
    "summary": "Value for money without Minimal design with",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-sienna-display-unit",
    "cod_enabled": false
  },
  {
    "name": "Alessa Display Unit",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-alessa-display-unit.webp",
    "price": 0,
    "stock": 6,
    "summary": "Home entertainment centre A neo-modernistic product",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-alessa-display-unit",
    "cod_enabled": false
  },
  {
    "name": "Alessa Series Display Unit",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-alessa-series-display-unit.webp",
    "price": 0,
    "stock": 6,
    "summary": "Godrej Interio Alessa Series Display Unit from the official 2026 Living Room Collection, backed by manufacturer warranty and showroom support.",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-alessa-series-display-unit",
    "cod_enabled": false
  },
  {
    "name": "Osiris Display Unit",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-osiris-display-unit.webp",
    "price": 0,
    "stock": 6,
    "summary": "All-in-one solution, as a Minimal design and",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-osiris-display-unit",
    "cod_enabled": false
  },
  {
    "name": "Osiris Series Display Unit",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-osiris-series-display-unit.webp",
    "price": 0,
    "stock": 6,
    "summary": "Godrej Interio Osiris Series Display Unit from the official 2026 Living Room Collection, backed by manufacturer warranty and showroom support.",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-osiris-series-display-unit",
    "cod_enabled": false
  },
  {
    "name": "Senate Display Unit",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-senate-display-unit.webp",
    "price": 0,
    "stock": 6,
    "summary": "Contemporary home The wooden finish and warm",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-senate-display-unit",
    "cod_enabled": false
  },
  {
    "name": "Europa Display Unit",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-europa-display-unit.webp",
    "price": 0,
    "stock": 6,
    "summary": "Home entertainment centre Add minimal, contemporary",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-europa-display-unit",
    "cod_enabled": false
  },
  {
    "name": "Celestine V2 Display Unit",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-celestine-v2-display-unit.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Celestine V2 with its Beautify the unit with your",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-celestine-v2-display-unit",
    "cod_enabled": false
  },
  {
    "name": "Auraline Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-auraline-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "Design Registration No.: 330987, 330988, 330986",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-auraline-wardrobe",
    "cod_enabled": false
  },
  {
    "name": "Auraline Enov Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-auraline-enov-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Auraline Enov offers modular It includes a hanging compartment",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-auraline-enov-wardrobe",
    "cod_enabled": false
  },
  {
    "name": "Auraline Ele Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-auraline-ele-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Auraline Ele offers a Modular design with",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-auraline-ele-wardrobe",
    "cod_enabled": false
  },
  {
    "name": "Digital Printed Range - Auraline Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-digital-printed-range-auraline-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "Godrej Interio Digital Printed Range - Auraline Wardrobe from the official 2026 Home Storage Collection, backed by manufacturer warranty and showroom support.",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-digital-printed-range-auraline-wardrobe",
    "cod_enabled": false
  },
  {
    "name": "Centurion Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-centurion-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "This almirah uses high quality Includes a pull-out clothes",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-centurion-wardrobe",
    "cod_enabled": false
  },
  {
    "name": "Centurion Plus Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-centurion-plus-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "A modern version of the almirah Ample space for shirts, blazers",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-centurion-plus-wardrobe",
    "cod_enabled": false
  },
  {
    "name": "Centurion Plus With Mirror Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-centurion-plus-with-mirror-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "A modern version of the almirah Ample space for shirts, blazers",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-centurion-plus-with-mirror-wardrobe",
    "cod_enabled": false
  },
  {
    "name": "Wardrobe H1",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-wardrobe-h1.webp",
    "price": 0,
    "stock": 6,
    "summary": "This almirah comes with a The locker also includes",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-wardrobe-h1",
    "cod_enabled": false
  },
  {
    "name": "Slide N Store Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-slide-n-store-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "The sliding doors provide the Contemporary colour options",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-slide-n-store-wardrobe",
    "cod_enabled": false
  },
  {
    "name": "Aceline Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-aceline-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "2-door steel wardrobe The product stands out",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-aceline-wardrobe",
    "cod_enabled": false
  },
  {
    "name": "Aceline Premium Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-aceline-premium-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "A striking addtion to any Slam-shut locking system for",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-aceline-premium-wardrobe",
    "cod_enabled": false
  },
  {
    "name": "Digital Printed Range - Aceline Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-digital-printed-range-aceline-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Aceline wardrobe brings Superior quality digital prints",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-digital-printed-range-aceline-wardrobe",
    "cod_enabled": false
  },
  {
    "name": "Neolite Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-neolite-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "Sleek design with It has a flushed handle with a",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-neolite-wardrobe",
    "cod_enabled": false
  },
  {
    "name": "Storwel Ace",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-storwel-ace.webp",
    "price": 0,
    "stock": 6,
    "summary": "The almirah with a clever Seamless integration of",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-storwel-ace",
    "cod_enabled": false
  },
  {
    "name": "StorEase Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-storease-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "The versatile StorEase range Shelving system allows you to",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-storease-wardrobe",
    "cod_enabled": false
  },
  {
    "name": "Storwel M2",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-storwel-m2.webp",
    "price": 0,
    "stock": 6,
    "summary": "The CRCA steel used in An internal locker with its own",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-storwel-m2",
    "cod_enabled": false
  },
  {
    "name": "Orane Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-orane-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Orane Wardrobe is a Designed with multiple",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-orane-wardrobe",
    "cod_enabled": false
  },
  {
    "name": "Ultraline NX Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-ultraline-nx-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "Ultraline Wardrobes blend Secure valuables with an",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-ultraline-nx-wardrobe",
    "cod_enabled": false
  },
  {
    "name": "Kidmax NX Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-kidmax-nx-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "Sturdy steel children's Kid-friendly, low-height",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-kidmax-nx-wardrobe",
    "cod_enabled": false
  },
  {
    "name": "Slidease Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-slidease-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Slidease wardrobe has Smooth sliding shutters save",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-slidease-wardrobe",
    "cod_enabled": false
  },
  {
    "name": "Kreation X3 Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-kreation-x3-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "Godrej Interio Kreation X3 Wardrobe from the official 2026 Home Storage Collection, backed by manufacturer warranty and showroom support.",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-kreation-x3-wardrobe",
    "cod_enabled": false
  },
  {
    "name": "Slimline 2SH",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-slimline-2sh.webp",
    "price": 0,
    "stock": 6,
    "summary": "Steel wardrobe with Ideal for youngsters",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-slimline-2sh",
    "cod_enabled": false
  },
  {
    "name": "Slimline 4SH",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-slimline-4sh.webp",
    "price": 0,
    "stock": 6,
    "summary": "Four shelves offer more Comes in dual colour",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-slimline-4sh",
    "cod_enabled": false
  },
  {
    "name": "Slimline 2 Door Locker",
    "brand": "Godrej Interio",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-gi-slimline-2-door-locker.webp",
    "price": 0,
    "stock": 6,
    "summary": "A steel wardrobe with a Comes with an internal locker",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door Locker",
      "3 Door Locker"
    ],
    "id": "godrej-interio-slimline-2-door-locker",
    "cod_enabled": false
  },
  {
    "name": "Slimline 2 Door Locker + Drawer",
    "brand": "Godrej Interio",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-gi-slimline-2-door-locker-drawer.webp",
    "price": 0,
    "stock": 6,
    "summary": "This wardrobe is a 2-door Fits easily into any corner of",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door Locker",
      "3 Door Locker"
    ],
    "id": "godrej-interio-slimline-2-door-locker-drawer",
    "cod_enabled": false
  },
  {
    "name": "Slimline 3 Door Locker + Drawer",
    "brand": "Godrej Interio",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-gi-slimline-3-door-locker-drawer.webp",
    "price": 0,
    "stock": 6,
    "summary": "Wardrobe with internal Comes equipped with",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door Locker",
      "3 Door Locker"
    ],
    "id": "godrej-interio-slimline-3-door-locker-drawer",
    "cod_enabled": false
  },
  {
    "name": "Slimline Blend",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-slimline-blend.webp",
    "price": 0,
    "stock": 6,
    "summary": "A 3-door wardrobe with an Designed for efficiency, it",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-slimline-blend",
    "cod_enabled": false
  },
  {
    "name": "Slimline Dual",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-slimline-dual.webp",
    "price": 0,
    "stock": 6,
    "summary": "This 2\u2011door wardrobe with an It includes drawers, a full",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-slimline-dual",
    "cod_enabled": false
  },
  {
    "name": "Slimline Minor Locker",
    "brand": "Godrej Interio",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-gi-slimline-minor-locker.webp",
    "price": 0,
    "stock": 6,
    "summary": "A mini locker wardrobe Ideal for small offices",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door Locker",
      "3 Door Locker"
    ],
    "id": "godrej-interio-slimline-minor-locker",
    "cod_enabled": false
  },
  {
    "name": "Slimline Minor 2S",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-slimline-minor-2s.webp",
    "price": 0,
    "stock": 6,
    "summary": "This variant of Slimline Minor Has a compact design that fits",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-slimline-minor-2s",
    "cod_enabled": false
  },
  {
    "name": "Digital Printed Range - Slimline",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-digital-printed-range-slimline.webp",
    "price": 0,
    "stock": 6,
    "summary": "The sleek Slimline wardrobe Superior quality digital prints",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-digital-printed-range-slimline",
    "cod_enabled": false
  },
  {
    "name": "Slimline XL 2 Door",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-slimline-xl-2-door.webp",
    "price": 0,
    "stock": 6,
    "summary": "Maximise storage space with Aesthetically appealing and",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-slimline-xl-2-door",
    "cod_enabled": false
  },
  {
    "name": "Slimline XL 3 Door Locker + Drawer",
    "brand": "Godrej Interio",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-gi-slimline-xl-3-door-locker-drawer.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Slimline XL 3 Door has The sleek design and",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door Locker",
      "3 Door Locker"
    ],
    "id": "godrej-interio-slimline-xl-3-door-locker-drawer",
    "cod_enabled": false
  },
  {
    "name": "Slimline XL 3 Door Locker",
    "brand": "Godrej Interio",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-gi-slimline-xl-3-door-locker.webp",
    "price": 0,
    "stock": 6,
    "summary": "With spacious shelves and Includes a locker for storing",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door Locker",
      "3 Door Locker"
    ],
    "id": "godrej-interio-slimline-xl-3-door-locker",
    "cod_enabled": false
  },
  {
    "name": "Slideo Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-slideo-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "A sturdy welded steel Thoughtfully planned interiors",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-slideo-wardrobe",
    "cod_enabled": false
  },
  {
    "name": "Slimline Dresser",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-slimline-dresser.webp",
    "price": 0,
    "stock": 6,
    "summary": "A compact storage solution Wide dresser top, closed",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2 Door",
      "3 Door"
    ],
    "id": "godrej-interio-slimline-dresser",
    "cod_enabled": false
  },
  {
    "name": "Salt & Pepper Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-salt-pepper-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Contemporary, glossy Can be converted to a",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-salt-pepper-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Looper Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-looper-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Looper dining table is built The rounded rectangular glass",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-looper-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Atlas Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-atlas-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Modern 6-seater dining table with Transparent glass adds light",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-atlas-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Quenie Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-quenie-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Quenie Dining Table's Minimalist lines keep the room",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-quenie-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Classy Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-classy-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Classy Dining Table's Understructure of thick rubber",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-classy-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Kyle V2 Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-kyle-v2-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Kyle V2 dining table An elegant, black sintered-stone",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-kyle-v2-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Trento 46 Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-trento-46-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The sleek Trento 46 Dining Auto Twist extension",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-trento-46-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Angelica Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-angelica-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Angelica dining table Pop-up auto extension at",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-angelica-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Balm Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-balm-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Balm dining table features Manual twist extension at the",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-balm-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Leaf Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-leaf-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Leaf dining table features The black glass-and-sintered",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-leaf-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Leon Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-leon-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Leon dining table The table features a",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-leon-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Flint Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-flint-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Flint dining table pairs A sturdy black rubberwood",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-flint-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Aline Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-aline-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Aline dining set has a A practical storage space",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-aline-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Silica Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-silica-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Silica is an elegant design with a The stainless-steel disc holds the",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-silica-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Mod Knight Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-mod-knight-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Break away from typical designs The sleek silver, chrome-plated",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-mod-knight-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Pebble Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-pebble-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Pebble dining table The artificial marble top is",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-pebble-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Lyon Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-lyon-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Warm walnut-finished Curved edges and end",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-lyon-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Plenteous Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-plenteous-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Plenteous dining table has a Rich, dark brown finish exudes",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-plenteous-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Atlanta Excel Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-atlanta-excel-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Atlanta Excel dining set The design features an",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-atlanta-excel-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Cilantro Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-cilantro-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Cilantro dining table Manual butterfly extension in",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-cilantro-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Relish Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-relish-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Relish dining table in Curved design elements",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-relish-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Bliss V2 Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-bliss-v2-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The 8-seater Sheesham wood Part of the solid wood",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-bliss-v2-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Leo V2 Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-leo-v2-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Leo V2 table is made of The Lisa V2 chair has clean",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-leo-v2-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Atlantis Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-atlantis-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Atlantis dining table Meticulous craftsmanship",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-atlantis-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Mangum Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-mangum-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Mangum dining table The MDF tabletop features a",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-mangum-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Dinex 68 Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-dinex-68-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The space-saving design HDMR top in a high-gloss",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-dinex-68-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Latina Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-latina-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Latina 6-seater dining set The tabletop's visible wood",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-latina-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Adonis Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-adonis-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The black veneered top and Soft-foam chairs in vibrant",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-adonis-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Auguste Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-auguste-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Auguste dining set brings A sturdy rubberwood",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-auguste-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Marcelli Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-marcelli-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Marcelli dining table The table's design and",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-marcelli-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Ingrid V2 Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-ingrid-v2-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Dining set with classic Combination of table",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-ingrid-v2-table",
    "cod_enabled": false
  },
  {
    "name": "Atlanta Plus Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-atlanta-plus-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Atlanta Plus dining This table has a sleek",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-atlanta-plus-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Onyx Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-onyx-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Lending earthiness to this The table is durable",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-onyx-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Grande Adv Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-grande-adv-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Grande Advance dining table The table boasts visible wooden",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-grande-adv-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Diner Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-diner-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Diner table features a sleek The MDF tabletop with",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-diner-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Garnet Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-garnet-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Garnet Dining Set Shelf under tabletop offers",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-garnet-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Terrano 024 Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-terrano-024-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "3-in-1 transformable design Smooth leaf-drop design lets",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-terrano-024-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Regent Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-regent-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Regent dining set pairs Both table and chairs have a",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-regent-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Franky Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-franky-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Franky offers dining tables Tabletops with marble finishes",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-franky-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Franky 24 Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-franky-24-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The uniquely designed Easily shift from a 2- to 3- to",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-franky-24-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Upmods Dining Balance style with functionality",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-upmods-dining-balance-style-with-functionality.webp",
    "price": 0,
    "stock": 6,
    "summary": "Offering a variety of table sizes, styles, and functions for you to choose from,",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-upmods-dining-balance-style-with-functionality",
    "cod_enabled": false
  },
  {
    "name": "Aclectic Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-aclectic-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Simple, stylish design with The 4-, 6- and 8-seater",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-aclectic-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Pedestal Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-pedestal-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "High-gloss tabletop is The pedestal table can",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-pedestal-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Bezel Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-bezel-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Geometrics and simplicity Display storage seamlessly",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-bezel-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Mysterio Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-mysterio-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "An eclectic blend of high quality Value-for-space runner-inspired",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-mysterio-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Aclectic Circular Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-aclectic-circular-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Aclectic table is available With attractive options for",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-aclectic-circular-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Aspen Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-aspen-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Aspen Dining table A glossy marble-patterned",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-aspen-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Opulent V2 Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-opulent-v2-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Luxurious aesthetic with clean Versatile glass top in a neutral",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "4 Seater",
      "6 Seater"
    ],
    "id": "godrej-interio-opulent-v2-dining-table",
    "cod_enabled": false
  },
  {
    "name": "Bliss V2 Dining Chair",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-bliss-v2-dining-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "The elegant Bliss V2 bench The foam cushioning is thick",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Set of 2 Chairs",
      "Set of 4 Chairs"
    ],
    "id": "godrej-interio-bliss-v2-dining-chair",
    "cod_enabled": false
  },
  {
    "name": "Ingrid V2 Dining Chair",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-ingrid-v2-dining-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Ingrid V2 dining bench The legs are made of solid",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Set of 2 Chairs",
      "Set of 4 Chairs"
    ],
    "id": "godrej-interio-ingrid-v2-dining-chair",
    "cod_enabled": false
  },
  {
    "name": "Kalyx Dining Chair",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-kalyx-dining-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Kalyx dining bench is a The bench has a gentle and",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Set of 2 Chairs",
      "Set of 4 Chairs"
    ],
    "id": "godrej-interio-kalyx-dining-chair",
    "cod_enabled": false
  },
  {
    "name": "Terra Dining Chair",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-terra-dining-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Terra bench is a versatile Generously sized for two, with a",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Set of 2 Chairs",
      "Set of 4 Chairs"
    ],
    "id": "godrej-interio-terra-dining-chair",
    "cod_enabled": false
  },
  {
    "name": "Meraki Shoe Cabinet",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-meraki-shoe-cabinet.webp",
    "price": 0,
    "stock": 6,
    "summary": "This shoe cabinet is big Part of the Meraki furniture",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-meraki-shoe-cabinet",
    "cod_enabled": false
  },
  {
    "name": "Step-in Tier Shoe Cabinet",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-step-in-tier-shoe-cabinet.webp",
    "price": 0,
    "stock": 6,
    "summary": "A compact and durable Made of CRCA steel, it can",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-step-in-tier-shoe-cabinet",
    "cod_enabled": false
  },
  {
    "name": "Shoe Cabinet 203M",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-shoe-cabinet-203m.webp",
    "price": 0,
    "stock": 6,
    "summary": "Compact shoe cabinet Built with a special",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-shoe-cabinet-203m",
    "cod_enabled": false
  },
  {
    "name": "Shoe Cabinet 202M Advance",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-shoe-cabinet-202m-advance.webp",
    "price": 0,
    "stock": 6,
    "summary": "A smaller variant of 203M This warm wood-finished",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-shoe-cabinet-202m-advance",
    "cod_enabled": false
  },
  {
    "name": "Cinq Shoe Cabinet",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-cinq-shoe-cabinet.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Cinq Shoe Rack is Its compact form and",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-cinq-shoe-cabinet",
    "cod_enabled": false
  },
  {
    "name": "Sienna Shoe Cabinet",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-sienna-shoe-cabinet.webp",
    "price": 0,
    "stock": 6,
    "summary": "A tall, attractive shoe rack The storage cabinet at",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-sienna-shoe-cabinet",
    "cod_enabled": false
  },
  {
    "name": "Adria Workdesk & Study Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-adria-workdesk-study-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "With an ultra-sleek design Its large tabletop can easily",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-adria-workdesk-study-table",
    "cod_enabled": false
  },
  {
    "name": "Reve Study Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-reve-study-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Reve Study Table creates Its soft dual-tone finish feels",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-reve-study-table",
    "cod_enabled": false
  },
  {
    "name": "Octane Gaming Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-octane-gaming-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Octane Gaming Table is A spacious surface supports",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-octane-gaming-table",
    "cod_enabled": false
  },
  {
    "name": "Raffin Swivel Chair",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-raffin-swivel-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "Smooth, 360\u00b0 swivel lets you Seamless curved design offers",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-raffin-swivel-chair",
    "cod_enabled": false
  },
  {
    "name": "Raffin Swivel Pouf",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-raffin-swivel-pouf.webp",
    "price": 0,
    "stock": 6,
    "summary": "Soft, rounded design offers Lightweight with an integrated",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-raffin-swivel-pouf",
    "cod_enabled": false
  },
  {
    "name": "Darto Accent Chair",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-darto-accent-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Darto blends bold style Slim back and angular lines",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-darto-accent-chair",
    "cod_enabled": false
  },
  {
    "name": "Squarelinq Accent Chair",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-squarelinq-accent-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Squarelinq features a bold Mid-Walnut-stained acacia",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-squarelinq-accent-chair",
    "cod_enabled": false
  },
  {
    "name": "Norso Accent Chair",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-norso-accent-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "Graceful curves define the Wrapped in striking green",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-norso-accent-chair",
    "cod_enabled": false
  },
  {
    "name": "Belbo Accent Chair",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-belbo-accent-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Belbo pairs the natural A high, tufted backrest and",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-belbo-accent-chair",
    "cod_enabled": false
  },
  {
    "name": "Poddy Accent Chair",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-poddy-accent-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Poddy sofa pairs Its bold silhouette and fully",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-poddy-accent-chair",
    "cod_enabled": false
  },
  {
    "name": "Colly Accent Chair",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-colly-accent-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Colly sofa blends Its enveloping form",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-colly-accent-chair",
    "cod_enabled": false
  },
  {
    "name": "Arkoz Accent Chair",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-arkoz-accent-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Arkoz single-seat chair Ergonomically crafted for",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-arkoz-accent-chair",
    "cod_enabled": false
  },
  {
    "name": "Parkcity Accent Chair",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-parkcity-accent-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Parkcity single-seat sofa Inspired by park benches",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-parkcity-accent-chair",
    "cod_enabled": false
  },
  {
    "name": "Moon Accent Chair",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-moon-accent-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Moon Chair is inspired by Its softly curved shell offers",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-moon-accent-chair",
    "cod_enabled": false
  },
  {
    "name": "Figton Accent Chair",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-figton-accent-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Figton chair is available Dual-tone synthetic leather",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-figton-accent-chair",
    "cod_enabled": false
  },
  {
    "name": "Aircon Accent Chair",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-aircon-accent-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "With thick cushioning in the The back is designed in a dual",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-aircon-accent-chair",
    "cod_enabled": false
  },
  {
    "name": "Poise V2 Work Chair",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-poise-v2-work-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "An adjustable work chair with The deep seat provides",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-poise-v2-work-chair",
    "cod_enabled": false
  },
  {
    "name": "Virtue Work Chair",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-virtue-work-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "Designed for long hours of Comfortable, cushioned seat",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-virtue-work-chair",
    "cod_enabled": false
  },
  {
    "name": "Tufty Chair",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-tufty-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "Plush with cushioning on the Contoured back offers extra",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-tufty-chair",
    "cod_enabled": false
  },
  {
    "name": "Tecno Work Chair",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-tecno-work-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Tecno gaming chair Its bucket seat adapts to",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-tecno-work-chair",
    "cod_enabled": false
  },
  {
    "name": "Camo Work Chair",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-camo-work-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Camo gaming chair Its adaptive seat keeps you",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-camo-work-chair",
    "cod_enabled": false
  },
  {
    "name": "Venox Work Chair",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-venox-work-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Venox gaming chair Its bucket seat and back",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-venox-work-chair",
    "cod_enabled": false
  },
  {
    "name": "Companion C2 Advance Work Chair",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-companion-c2-advance-work-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "A simple and minimal The table comes with wheels",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-companion-c2-advance-work-chair",
    "cod_enabled": false
  },
  {
    "name": "Companion C9 Advance Work Chair",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-companion-c9-advance-work-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "A more open variant of the The table comes with a",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-companion-c9-advance-work-chair",
    "cod_enabled": false
  },
  {
    "name": "Companion C10 Advance Work Chair",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-companion-c10-advance-work-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "This sleek table is part of A space-saving computer",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-companion-c10-advance-work-chair",
    "cod_enabled": false
  },
  {
    "name": "Companion C11 Advance Work Chair",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-companion-c11-advance-work-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "This computer table provides The tabletop is designed to",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-companion-c11-advance-work-chair",
    "cod_enabled": false
  },
  {
    "name": "Companion C13 Work Chair",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-companion-c13-work-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "Compact work table with a Available in a Wenge finish",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-companion-c13-work-chair",
    "cod_enabled": false
  },
  {
    "name": "Buddy Work Chair",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-buddy-work-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "A lightweight and compact Open leg space and a",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-buddy-work-chair",
    "cod_enabled": false
  },
  {
    "name": "Bay Work Chair",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-bay-work-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "Ideal for those who prefer to Designed to offer flexibility",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-bay-work-chair",
    "cod_enabled": false
  },
  {
    "name": "D-Plus (Dual Magic Plus) Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-d-plus-dual-magic-plus-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "PU Foam Quilt: Adds soft cushioning Hard Foam: The hard base ensures",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "3 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "firm",
    "type": "foam",
    "id": "godrej-interio-d-plus-dual-magic-plus-mattress",
    "cod_enabled": false
  },
  {
    "name": "Elegenza Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-elegenza-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The softer and conforming The breathable knitted fabric",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "3 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-elegenza-mattress",
    "cod_enabled": false
  },
  {
    "name": "Sleep Grande Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-sleep-grande-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Mattress with seven-zone pocket The zones are symmetrical",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-sleep-grande-mattress",
    "cod_enabled": false
  },
  {
    "name": "Spinefine Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-spinefine-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Designed to completely The combination of memory",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "firm",
    "type": "foam",
    "id": "godrej-interio-spinefine-mattress",
    "cod_enabled": false
  },
  {
    "name": "Reborn Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-reborn-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Made from 100% natural latex Reduces pressure points while",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-reborn-mattress",
    "cod_enabled": false
  },
  {
    "name": "Ultima Plus Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-ultima-plus-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Premium memory foam top The combination of memory",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "7 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-ultima-plus-mattress",
    "cod_enabled": false
  },
  {
    "name": "Melody Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-melody-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Supports all sleeping Featuring a combination",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-melody-mattress",
    "cod_enabled": false
  },
  {
    "name": "Innergize Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-innergize-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Innergize mattresses Enhanced restfulness",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "4 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-innergize-mattress",
    "cod_enabled": false
  },
  {
    "name": "Aventura Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-aventura-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Aventura mattress has a Wrapped in premium",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "3 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-aventura-mattress",
    "cod_enabled": false
  },
  {
    "name": "Mist Pro Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-mist-pro-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Mist Pro mattress features Premium fabric quilted with foam",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "7 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-mist-pro-mattress",
    "cod_enabled": false
  },
  {
    "name": "Springomatic Pocket Spring Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-springomatic-pocket-spring-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Springomatic mattress The plush PU foam quilting",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "spring",
    "id": "godrej-interio-springomatic-pocket-spring-mattress",
    "cod_enabled": false
  },
  {
    "name": "Springomatic Bonnell Spring Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-springomatic-bonnell-spring-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Springomatic mattress The plush PU foam quilting",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "spring",
    "id": "godrej-interio-springomatic-bonnell-spring-mattress",
    "cod_enabled": false
  },
  {
    "name": "Expressiv Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-expressiv-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Expressiv mattress with As you lay down, the",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "10 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-expressiv-mattress",
    "cod_enabled": false
  },
  {
    "name": "Superlatx Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-superlatx-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "A luxurious sleeping solution The Supermax support foam base",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-superlatx-mattress",
    "cod_enabled": false
  },
  {
    "name": "Vertebro Coir Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-vertebro-coir-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Vertebro Coir mattress is Natural rubberised coir layers",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "firm",
    "type": "coir",
    "id": "godrej-interio-vertebro-coir-mattress",
    "cod_enabled": false
  },
  {
    "name": "Superb Coir Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-superb-coir-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Superb Coir mattress is Soft PU foam quilting on both",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "4 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "firm",
    "type": "coir",
    "id": "godrej-interio-superb-coir-mattress",
    "cod_enabled": false
  },
  {
    "name": "Freshca Memory Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-freshca-memory-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Freshca Memory mattress A layer of memory foam gently",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-freshca-memory-mattress",
    "cod_enabled": false
  },
  {
    "name": "Freshca Lux Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-freshca-lux-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Designed for those who like A layer of latex foam gently",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-freshca-lux-mattress",
    "cod_enabled": false
  },
  {
    "name": "Accupadic Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-accupadic-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The combination of different The mattress is built with",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "10 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-accupadic-mattress",
    "cod_enabled": false
  },
  {
    "name": "Aqmatic Pocket Spring Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-aqmatic-pocket-spring-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Comes with a combination These convolutions in the",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "spring",
    "id": "godrej-interio-aqmatic-pocket-spring-mattress",
    "cod_enabled": false
  },
  {
    "name": "Aqmatic Bonnell Spring Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-aqmatic-bonnell-spring-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Quilted Top Cover: Quilted top cover Convoluted Foam: Convoluted foam",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "spring",
    "id": "godrej-interio-aqmatic-bonnell-spring-mattress",
    "cod_enabled": false
  },
  {
    "name": "Neofeel Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-neofeel-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Comes with a memory foam layer The mattress provides good",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-neofeel-mattress",
    "cod_enabled": false
  },
  {
    "name": "Ortho Plus Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-ortho-plus-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Comes with a combination of Premium double Jacquard",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "10 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "firm",
    "type": "foam",
    "id": "godrej-interio-ortho-plus-mattress",
    "cod_enabled": false
  },
  {
    "name": "Dr. Jogy Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-dr-jogy-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Crafted for optimal body Crafted with luxurious quilt",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "7 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-dr-jogy-mattress",
    "cod_enabled": false
  },
  {
    "name": "Orthomatic Max Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-orthomatic-max-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Orthomatic Max is more Convoluted foam top layer",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "10 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "firm",
    "type": "foam",
    "id": "godrej-interio-orthomatic-max-mattress",
    "cod_enabled": false
  },
  {
    "name": "Orthomatic Super Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-orthomatic-super-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Orthomatic Super Convoluted foam enhances",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "7 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "firm",
    "type": "foam",
    "id": "godrej-interio-orthomatic-super-mattress",
    "cod_enabled": false
  },
  {
    "name": "Orthomatic Premium Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-orthomatic-premium-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Orthomatic Premium High-density bonded foam",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "firm",
    "type": "foam",
    "id": "godrej-interio-orthomatic-premium-mattress",
    "cod_enabled": false
  },
  {
    "name": "Orthomatic Care PT Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-orthomatic-care-pt-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Orthomatic Care PT is Plush pillow top adds an extra",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "firm",
    "type": "foam",
    "id": "godrej-interio-orthomatic-care-pt-mattress",
    "cod_enabled": false
  },
  {
    "name": "Sleepsy Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-sleepsy-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Sleepsy mattress is Its bonded foam core",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "4 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-sleepsy-mattress",
    "cod_enabled": false
  },
  {
    "name": "Snugly Lux Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-snugly-lux-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Snugly Lux mattress is Soft PU foam quilting creates a",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-snugly-lux-mattress",
    "cod_enabled": false
  },
  {
    "name": "Spinemax Memory Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-spinemax-memory-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Spinemax Memory From the first touch, the",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "firm",
    "type": "foam",
    "id": "godrej-interio-spinemax-memory-mattress",
    "cod_enabled": false
  },
  {
    "name": "Ortho Plus Nx Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-ortho-plus-nx-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Ortho Plus NX mattress is The convoluted foam top layer",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "10 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "firm",
    "type": "foam",
    "id": "godrej-interio-ortho-plus-nx-mattress",
    "cod_enabled": false
  },
  {
    "name": "Orthomatic DLX Nx Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-orthomatic-dlx-nx-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Orthomatic Dlx NX Its high-density bonded",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "10 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "firm",
    "type": "foam",
    "id": "godrej-interio-orthomatic-dlx-nx-mattress",
    "cod_enabled": false
  },
  {
    "name": "Superbond NX Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-superbond-nx-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Knitted Fabric with PU Foam Quilting Bonded Foam: High-density bonded",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-superbond-nx-mattress",
    "cod_enabled": false
  },
  {
    "name": "Ogma Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-ogma-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The core is constructed with Comes with a removable top",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-ogma-mattress",
    "cod_enabled": false
  },
  {
    "name": "Freshca Dual Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-freshca-dual-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Freshca Dual mattress Softy foam creates a cosy",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-freshca-dual-mattress",
    "cod_enabled": false
  },
  {
    "name": "SleepCot ET Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-sleepcot-et-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The SleepCot ET mattress offers The Euro-top style adds an extra",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "3 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-sleepcot-et-mattress",
    "cod_enabled": false
  },
  {
    "name": "Napster ET Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-napster-et-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Napster ET mattress The Euro-top design",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "3 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-napster-et-mattress",
    "cod_enabled": false
  },
  {
    "name": "Bravo Soft Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-bravo-soft-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Crafted with a core of Cradles your body with a soft",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "4 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-bravo-soft-mattress",
    "cod_enabled": false
  },
  {
    "name": "Bravo Firm Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-bravo-firm-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "High-density PU foam Top layer of PU foam quilting",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "4 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "firm",
    "type": "foam",
    "id": "godrej-interio-bravo-firm-mattress",
    "cod_enabled": false
  },
  {
    "name": "Bravo Hard Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-bravo-hard-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Bravo Hard mattress The high-density PU foam",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "4 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "firm",
    "type": "foam",
    "id": "godrej-interio-bravo-hard-mattress",
    "cod_enabled": false
  },
  {
    "name": "Dual Delite Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-dual-delite-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Dual Delite mattress Flip it over for firmer support",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "firm",
    "type": "foam",
    "id": "godrej-interio-dual-delite-mattress",
    "cod_enabled": false
  },
  {
    "name": "Hyrise Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-hyrise-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Hyrise mattress is made for Soft quilting on both sides",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-hyrise-mattress",
    "cod_enabled": false
  },
  {
    "name": "Hyrise Memory Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-hyrise-memory-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Hyrise Memory mattress is The smooth, breathable high",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-hyrise-memory-mattress",
    "cod_enabled": false
  },
  {
    "name": "Hyrise Fusion Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-hyrise-fusion-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Hyrise Fusion mattress is A plush quilted top and softy",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-hyrise-fusion-mattress",
    "cod_enabled": false
  },
  {
    "name": "Ace Pro Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-ace-pro-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Firm support foam core Soft, breathable knitted fabric",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "2 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "firm",
    "type": "foam",
    "id": "godrej-interio-ace-pro-mattress",
    "cod_enabled": false
  },
  {
    "name": "Posture Support Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-posture-support-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Posture Support Mattress is built using a pressure-neutralising logic - developed",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-posture-support-mattress",
    "cod_enabled": false
  },
  {
    "name": "Sleep Comfort Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-sleep-comfort-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Suited to each body type Lean The white top-cover of the",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "10 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-sleep-comfort-mattress",
    "cod_enabled": false
  },
  {
    "name": "Sleep Essential Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-sleep-essential-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Suited to each body type: Lean The core of the mattress is built",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "10 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-sleep-essential-mattress",
    "cod_enabled": false
  },
  {
    "name": "Sleep Renew Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-sleep-renew-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "A 3-zone ergonomic support Pressure Neutralising Zones",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "5 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-sleep-renew-mattress",
    "cod_enabled": false
  },
  {
    "name": "Breeze Neo Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-breeze-neo-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "The Breeze Neo is a High-density PU foam",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "3 Years"
    },
    "sizes": [
      "Single (75x36)",
      "Single (72x30)",
      "Double (75x48)",
      "Queen (75x60)",
      "Queen (78x60)",
      "King (75x72)",
      "King (78x72)"
    ],
    "firmness": "medium",
    "type": "foam",
    "id": "godrej-interio-breeze-neo-mattress",
    "cod_enabled": false
  },
  {
    "name": "Pillow Candyfloss",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-pillow-candyfloss.webp",
    "price": 0,
    "stock": 6,
    "summary": "The range is designed for those who It is made of virgin polyester fibre",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-pillow-candyfloss",
    "cod_enabled": false
  },
  {
    "name": "Marshmallow Wedge",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-marshmallow-wedge.webp",
    "price": 0,
    "stock": 6,
    "summary": "Sink your head into the Neckfine The Marshmellow Wedge is a",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-marshmallow-wedge",
    "cod_enabled": false
  },
  {
    "name": "Apollo",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-apollo.webp",
    "price": 0,
    "stock": 6,
    "summary": "Box-shaped pillow with side The fibre filling is soft",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-apollo",
    "cod_enabled": false
  },
  {
    "name": "ComfyLife Cushion",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-comfylife-cushion.webp",
    "price": 0,
    "stock": 6,
    "summary": "Made from fine anti-allergic Elegant white polyester fabric",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-comfylife-cushion",
    "cod_enabled": false
  },
  {
    "name": "Neon",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-neon.webp",
    "price": 0,
    "stock": 6,
    "summary": "100% polyester fabric keeps Sentinel Mattress protector provides",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-neon",
    "cod_enabled": false
  }
];

window.TESTIMONIALS = [
  { quote: "I had a really pleasant experience here. The service was quite good, and the staff were friendly and attentive. The atmosphere was also pretty nice, making for a comfortable visit. I would definitely consider coming back.", name: "Robii", meta: "Local Guide . 4 months ago" },
  { quote: "Mr. Kishore helped us choose the most comfortable mattress and gave us excellent suggestions. We really appreciate his helpful and friendly service!", name: "Roger Fdo", meta: "Google Review . 2 months ago" },
  { quote: "Good products sold at best price. Felt personally this is a lucky shop for myself.", name: "Vignesh", meta: "Google Review . a year ago" },
  { quote: "Best shop. I loved the way they treat the customers. I bought a travel suitcase which is totally worth it, good quality and worth shop in Tuticorin.", name: "Jerome Johnwin", meta: "Local Guide . 5 years ago" },
  { quote: "Best wooden cot with storage and low price and good quality. I feel completely satisfied.", name: "Dopit", meta: "Google Review . 3 years ago" },
  { quote: "All kinds of mattress, bags, table cloths, curtain clothes etc. are available.", name: "G Rathinaraj", meta: "Local Guide . 11 months ago" },
  { quote: "I purchased a raincoat and a pair of pillows here for a reasonable price. Not an overpriced shop. You can go and visit this shop.", name: "Nivetha Silva", meta: "Local Guide . 6 years ago" },
  { quote: "Very nice place, near Karur Vysya Bank, opposite of IDBI Bank, WGC Road Tuticorin.", name: "Sivaraman", meta: "Local Guide . 2 years ago" },
  { quote: "Perfect shop to buy a variety of school bags, college bags and office laptop bags at an affordable price.", name: "Sam D", meta: "Local Guide . 7 years ago" },
  { quote: "Suitcases, bags, mattress and pillows are available at reasonable prices.", name: "Rayashree Hari", meta: "Local Guide . 7 years ago" },
  { quote: "You can purchase all kinds of household things at a reasonable price here.", name: "Jeyasingh David", meta: "Local Guide . 7 years ago" },
  { quote: "Suitcases, school bags, college bags and mattresses available at reasonable prices.", name: "Nandha Kumar", meta: "Google Review . 6 years ago" },
  { quote: "Customer care is so good.", name: "Arun Kumar", meta: "Google Review . a year ago" },
  { quote: "My favourite bag purchase shop. Worth the money.", name: "M Maria Padma", meta: "Google Review . 7 years ago" },
  { quote: "Valuable price. Best quality that fulfils your expectation.", name: "Sivagami B", meta: "Google Review . 4 years ago" },
  { quote: "Good quality and service.", name: "Jesu Raja", meta: "Local Guide . 4 years ago" },
  { quote: "Good place for furniture items.", name: "Muthuselvam Ramasamy", meta: "Local Guide . 7 years ago" },
  { quote: "Budget friendly shop with a wide variety of items and reasonable pricing.", name: "Latha Ram", meta: "Google Review . 6 years ago" }
];

window.COUPONS = [];
