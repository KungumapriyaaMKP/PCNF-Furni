/* ==========================================================================
   Site configuration and 2026 official PDF catalogue data
   Source: assets/Product Catalogue (Sleepwell, Peps, Cirrus, Kurlon,
   Godrej Security Solutions Home Lockers, Godrej Interio)
   ========================================================================== */

window.CATALOG_VERSION = "2026-pdf-kurlon-v11";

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
    "summary": "Natural latex Sleepwell mattress that feels comfortable and stays naturally cool in Indian summers. Gives soft, bouncy full-body comfort for peaceful sleep every night. Comes with 12-year Sleepwell warranty.",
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
    "name": "Pro Spinetech",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-sw-spinetech-prem.webp",
    "badge": "Ortho Flagship",
    "price": 28297,
    "stock": 10,
    "cod_enabled": false,
    "firmness": "firm",
    "type": "foam",
    "summary": "Doctor-recommended orthopedic mattress with pure natural latex that supports your spine and helps reduce back pain. Backed by official Sleepwell warranty.",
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
    ],
    "variantLabel": "Select Comfort Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Premium",
        "price": 28297,
        "image": "assets/img/catalogue/cat-sw-spinetech-prem.webp",
        "summary": "Doctor-recommended orthopedic mattress with pure natural latex that supports your spine and helps reduce back pain. Backed by official Sleepwell warranty.",
        "specs": {
          "Comfort": "Firm Ortho",
          "Construction": "Natural Latex with profiled foam",
          "Thickness": "7, 8, and 9 inch",
          "Certification": "IAOS Recommended"
        }
      },
      {
        "label": "Luxury",
        "price": 37283,
        "image": "assets/img/catalogue/cat-sw-spinetech-lux.webp",
        "summary": "Doctor-recommended orthopedic mattress with pure natural latex that supports your spine and helps reduce back pain. Backed by official Sleepwell warranty.",
        "specs": {
          "Comfort": "Orthopaedic Firm",
          "Construction": "Natural Latex with Resitec foam",
          "Thickness": "8, 9, and 10 inch",
          "Certification": "IAOS Recommended"
        }
      },
      {
        "label": "Classic SE",
        "price": 46235,
        "image": "assets/img/catalogue/cat-full-sw-pro-spinetech-classic-se.webp",
        "summary": "Doctor-recommended orthopedic mattress with pure natural latex that supports your spine and helps reduce back pain. Comes with 10-year Sleepwell warranty.",
        "specs": {
          "Construction": "Profiled Orthopedic Latex",
          "Comfort": "Firm",
          "Thickness": "15.0 cm (6), 17.5 cm (7), 20.0 cm (8)",
          "Warranty": "10 Years"
        }
      }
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
    "summary": "Hotel-style pocket spring Sleepwell mattress that stops partner movement from disturbing your sleep. Soft, airy, and comfortable all night. Backed by official Sleepwell warranty.",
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
    ],
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Standard",
        "price": 22359,
        "image": "assets/img/catalogue/cat-sw-springfresh.webp",
        "summary": "Hotel-style pocket spring Sleepwell mattress that stops partner movement from disturbing your sleep. Soft, airy, and comfortable all night. Backed by official Sleepwell warranty.",
        "specs": {
          "Comfort": "Medium Plush",
          "Construction": "Pocket Spring with soft quilt",
          "Thickness": "7 and 8 inch",
          "Ideal for": "Couples and zero disturbance"
        }
      },
      {
        "label": "Classic",
        "price": 37546,
        "image": "assets/img/catalogue/cat-full-sw-springfresh-pocket-spring-classic.webp",
        "summary": "Hotel-style pocket spring Sleepwell mattress that stops partner movement from disturbing your sleep. Soft, airy, and comfortable all night. Comes with 7-year Sleepwell warranty.",
        "specs": {
          "Construction": "Pocket Spring + Soft Quiltec",
          "Comfort": "Medium",
          "Thickness": "15.0 cm (6), 20.0 cm (8)",
          "Warranty": "7 Years"
        }
      }
    ]
  },
  {
    "id": "sleepwell-nexa-plus-luxury",
    "name": "Nexa Plus",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-sw-nexa-plus.webp",
    "badge": "Smart Foam",
    "price": 23720,
    "stock": 10,
    "cod_enabled": false,
    "firmness": "soft",
    "type": "foam",
    "summary": "Responsive Sleepwell Nexa foam mattress that lets you turn easily without sinking in, stays cool, and gives deep, restful sleep. Backed by official Sleepwell warranty.",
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
    ],
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Luxury SE",
        "price": 23720,
        "image": "assets/img/catalogue/cat-sw-nexa-plus.webp",
        "summary": "Responsive Sleepwell Nexa foam mattress that lets you turn easily without sinking in, stays cool, and gives deep, restful sleep. Backed by official Sleepwell warranty.",
        "specs": {
          "Comfort": "Medium Soft",
          "Construction": "Nexa responsive foam layers",
          "Thickness": "6, 7, and 8 inch",
          "Feature": "Cool breathable quilt"
        }
      },
      {
        "label": "Premium",
        "price": 34146,
        "image": "assets/img/catalogue/cat-full-sw-nexa-plus-premium.webp",
        "summary": "Responsive Sleepwell Nexa foam mattress that lets you turn easily without sinking in, stays cool, and gives deep, restful sleep. Comes with 7-year Sleepwell warranty.",
        "specs": {
          "Construction": "Pro Nexa Responsive Foam",
          "Comfort": "Medium",
          "Thickness": "15.0 cm (6), 17.5 cm (7), 20.0 cm (8)",
          "Warranty": "7 Years"
        }
      }
    ]
  },
  {
    "id": "sleepwell-durafirm-luxury",
    "name": "Durafirm",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-sw-durafirm.webp",
    "price": 17587,
    "stock": 12,
    "cod_enabled": false,
    "firmness": "firm",
    "type": "foam",
    "summary": "Firm back-support Sleepwell mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Backed by official Sleepwell warranty.",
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
    ],
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Luxury",
        "price": 17587,
        "image": "assets/img/catalogue/cat-sw-durafirm.webp",
        "summary": "Firm back-support Sleepwell mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Backed by official Sleepwell warranty.",
        "specs": {
          "Comfort": "Firm Support",
          "Construction": "High-density rebonded and Resitec foam",
          "Thickness": "6, 7, and 8 inch",
          "Ideal for": "Back sleepers"
        }
      },
      {
        "label": "Classic SE",
        "price": 22015,
        "image": "assets/img/catalogue/cat-full-sw-durafirm-classic-se.webp",
        "summary": "Firm back-support Sleepwell mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 5-year Sleepwell warranty.",
        "specs": {
          "Construction": "Firm Everyday Back Support",
          "Comfort": "Firm",
          "Thickness": "12.5 cm (5), 15.0 cm (6), 17.5 cm (7)",
          "Warranty": "5 Years"
        }
      },
      {
        "label": "Classic (C) SE",
        "price": 22015,
        "image": "assets/img/catalogue/cat-full-sw-durafirm-classic-c-se.webp",
        "summary": "Natural rubberised coir Sleepwell mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 5-year Sleepwell warranty.",
        "specs": {
          "Construction": "Rubberised Coir Firm Mattress",
          "Comfort": "Firm",
          "Thickness": "12.5 cm (5), 15.0 cm (6), 17.5 cm (7)",
          "Warranty": "5 Years"
        }
      },
      {
        "label": "Premium SE",
        "price": 27033,
        "image": "assets/img/catalogue/cat-full-sw-durafirm-premium-se.webp",
        "summary": "Firm back-support Sleepwell mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 7-year Sleepwell warranty.",
        "specs": {
          "Construction": "Firm Orthopedic Support",
          "Comfort": "Firm",
          "Thickness": "12.5 cm (5), 15.0 cm (6), 17.5 cm (7)",
          "Warranty": "7 Years"
        }
      },
      {
        "label": "Premium (C) SE",
        "price": 27033,
        "image": "assets/img/catalogue/cat-full-sw-durafirm-premium-c-se.webp",
        "summary": "Natural rubberised coir Sleepwell mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 7-year Sleepwell warranty.",
        "specs": {
          "Construction": "Rubberised Coir + Ortho Foam",
          "Comfort": "Firm",
          "Thickness": "12.5 cm (5), 15.0 cm (6), 17.5 cm (7)",
          "Warranty": "7 Years"
        }
      },
      {
        "label": "Latex",
        "price": 30299,
        "image": "assets/img/catalogue/cat-full-sw-durafirm-latex.webp",
        "summary": "Natural latex Sleepwell mattress that feels comfortable and stays naturally cool in Indian summers. Gives good back support for peaceful sleep every night. Comes with 10-year Sleepwell warranty.",
        "specs": {
          "Construction": "Natural Latex + Firm Support",
          "Comfort": "Firm",
          "Thickness": "12.5 cm (5), 15.0 cm (6), 17.5 cm (7)",
          "Warranty": "10 Years"
        }
      }
    ]
  },
  {
    "id": "sleepwell-fitrest-plus-luxury",
    "name": "FitRest Plus",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-sw-fitrest.webp",
    "price": 16715,
    "stock": 10,
    "cod_enabled": false,
    "firmness": "medium",
    "type": "foam",
    "summary": "Firm back-support Sleepwell mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Backed by official Sleepwell warranty.",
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
    ],
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Luxury",
        "price": 16715,
        "image": "assets/img/catalogue/cat-sw-fitrest.webp",
        "summary": "Firm back-support Sleepwell mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Backed by official Sleepwell warranty.",
        "specs": {
          "Comfort": "Medium Firm",
          "Construction": "Acuprofile ergonomic support foam",
          "Thickness": "6, 7, and 8 inch",
          "Ideal for": "Active recovery"
        }
      },
      {
        "label": "Premium SE",
        "price": 25799,
        "image": "assets/img/catalogue/cat-full-sw-fitrest-plus-premium-se.webp",
        "summary": "Comfortable Sleepwell mattress designed to relax tired muscles and keep air flowing so you wake up fresh every morning. Comes with 7-year Sleepwell warranty.",
        "specs": {
          "Construction": "Ergonomic Active Recovery Foam",
          "Comfort": "Medium",
          "Thickness": "12.5 cm (5), 15.0 cm (6), 17.5 cm (7)",
          "Warranty": "7 Years"
        }
      }
    ]
  },
  {
    "id": "sleepwell-utsav-comfort-ortho",
    "name": "Utsav Comfort",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-sw-utsav-ortho.webp",
    "badge": "Value",
    "price": 8657,
    "stock": 14,
    "cod_enabled": false,
    "firmness": "firm",
    "type": "foam",
    "summary": "Firm back-support Sleepwell mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Backed by official Sleepwell warranty.",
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
    ],
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Ortho SE",
        "price": 8657,
        "image": "assets/img/catalogue/cat-sw-utsav-ortho.webp",
        "summary": "Firm back-support Sleepwell mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Backed by official Sleepwell warranty.",
        "specs": {
          "Comfort": "Firm",
          "Construction": "High-density orthopedic foam",
          "Thickness": "4, 5, and 6 inch",
          "Hygiene": "Neem Fresche technology"
        }
      },
      {
        "label": "Regular SE",
        "price": 13446,
        "image": "assets/img/catalogue/cat-full-sw-utsav-comfort-regular-se.webp",
        "summary": "Everyday value Sleepwell mattress with comfortable cushioning and steady support for daily family use. Comes with 5-year Sleepwell warranty.",
        "specs": {
          "Construction": "Everyday Value Foam Mattress",
          "Comfort": "Medium",
          "Thickness": "10.0 cm (4), 12.5 cm (5), 15.0 cm (6)",
          "Warranty": "5 Years"
        }
      },
      {
        "label": "Classic SE",
        "price": 14276,
        "image": "assets/img/catalogue/cat-full-sw-utsav-comfort-classic-se.webp",
        "summary": "Everyday value Sleepwell mattress with comfortable cushioning and steady support for daily family use. Comes with 5-year Sleepwell warranty.",
        "specs": {
          "Construction": "Balanced Comfort PU Foam",
          "Comfort": "Medium",
          "Thickness": "11.5 cm (4.5), 14.0 cm (5.5), 16.5 cm (6.5)",
          "Warranty": "5 Years"
        }
      },
      {
        "label": "Premium S",
        "price": 22886,
        "image": "assets/img/catalogue/cat-full-sw-utsav-comfort-premium-s.webp",
        "summary": "Everyday value Sleepwell mattress with comfortable cushioning and steady support for daily family use. Comes with 5-year Sleepwell warranty.",
        "specs": {
          "Construction": "Quiltec Comfort Everyday Foam",
          "Comfort": "Medium",
          "Thickness": "12.5 cm (5), 15.0 cm (6), 17.5 cm (7)",
          "Warranty": "5 Years"
        }
      }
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
    "summary": "Bouncy spring Peps mattress that stays airy and gives comfortable full-body support for everyday family sleep. Comes with 2-year Peps warranty.",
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
    "summary": "Bouncy spring Peps mattress with a soft pillow-top feel that stays airy and gives comfortable full-body support for everyday family sleep. Comes with 2-year Peps warranty.",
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
    "summary": "Bouncy spring Peps mattress with a soft pillow-top feel that stays airy and gives comfortable full-body support for everyday family sleep. Comes with 2-year Peps warranty.",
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
    ],
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Standard Plush",
        "price": 16149,
        "image": "assets/img/catalogue/cat-peps-ardene.webp",
        "summary": "Bouncy spring Peps mattress with a soft pillow-top feel that stays airy and gives comfortable full-body support for everyday family sleep. Comes with 2-year Peps warranty.",
        "specs": {
          "Comfort": "Plush Medium",
          "Construction": "Pocketed spring with memory foam",
          "Thickness": "6, 8, and 10 inch",
          "Warranty": "Up to 8+2 Years"
        }
      },
      {
        "label": "Memory Foam",
        "price": 33644,
        "image": "assets/img/catalogue/cat-full-peps-peps-restonic-ardene-plush-memory-foam.webp",
        "summary": "Hotel-style pocket spring Peps mattress that stops partner movement from disturbing your sleep. Soft, airy, and comfortable all night. Comes with 2-year Peps warranty.",
        "specs": {
          "Construction": "Inner / Pocket Spring",
          "Comfort": "Medium",
          "Thickness": "6, 8, and 10 inch (Normal/Pillow/Euro Top)",
          "Warranty": "Up to 8+2 Years"
        }
      }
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
    "summary": "Natural latex Peps mattress that feels comfortable and stays naturally cool in Indian summers. Gives soft, bouncy full-body comfort for peaceful sleep every night. Comes with 2-year Peps warranty.",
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
    "summary": "Bouncy spring Peps mattress with a soft pillow-top feel that stays airy and gives comfortable full-body support for everyday family sleep. Comes with 2-year Peps warranty.",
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
    "name": "Peps Vivah Luxury",
    "brand": "Peps",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-peps-vivah.webp",
    "badge": "Signature",
    "price": 45112,
    "stock": 7,
    "cod_enabled": false,
    "firmness": "soft",
    "type": "spring",
    "summary": "Bouncy spring Peps mattress with a soft pillow-top feel that stays airy and gives comfortable full-body support for everyday family sleep. Comes with 2-year Peps warranty.",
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
    ],
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Couples Luxury",
        "price": 45112,
        "image": "assets/img/catalogue/cat-peps-vivah.webp",
        "summary": "Bouncy spring Peps mattress with a soft pillow-top feel that stays airy and gives comfortable full-body support for everyday family sleep. Comes with 2-year Peps warranty.",
        "specs": {
          "Comfort": "Ultra Plush",
          "Construction": "Luxury pocketed spring architecture",
          "Thickness": "8, 10, and 12 inch",
          "Warranty": "Up to 8+2 Years"
        }
      },
      {
        "label": "Grand Luxury",
        "price": 93984,
        "image": "assets/img/catalogue/cat-full-peps-peps-vivah-luxury-mattress.webp",
        "summary": "Hotel-style pocket spring Peps mattress that stops partner movement from disturbing your sleep. Soft, airy, and comfortable all night. Comes with 2-year Peps warranty.",
        "specs": {
          "Construction": "Inner / Pocket Spring",
          "Comfort": "Medium",
          "Thickness": "8, 10, and 12 inch",
          "Warranty": "Up to 8+2 Years"
        }
      }
    ]
  },
  {
    "id": "cirrus-bond-plus-memory-pt",
    "name": "Cirrus Bond Plus",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-cirrus-bond-plus.webp",
    "badge": "Patented",
    "price": 12697,
    "stock": 10,
    "cod_enabled": false,
    "firmness": "firm",
    "type": "foam",
    "summary": "Soft memory foam Cirrus mattress with firm back support that gently takes the shape of your body and eases shoulder and back strain. Comes with 5-year Cirrus warranty.",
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
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Regular",
        "price": 12697,
        "image": "assets/img/catalogue/cat-cirrus-bond-plus.webp",
        "summary": "Natural rubberised coir Cirrus mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 5-year Cirrus warranty.",
        "specs": {
          "Construction": "Rubberised Coir",
          "Comfort": "Firm",
          "Thickness": "4, 5, 6, and 8 inch",
          "Warranty": "3 to 5 Years"
        }
      },
      {
        "label": "Memory PT",
        "price": 13078,
        "image": "assets/img/catalogue/cat-cirrus-bond-plus.webp",
        "summary": "Soft memory foam Cirrus mattress with firm back support that gently takes the shape of your body and eases shoulder and back strain. Comes with 5-year Cirrus warranty.",
        "specs": {
          "Comfort": "Firm with Memory PT",
          "Construction": "Coir block, rebonded foam, memory quilt",
          "Thickness": "5 and 6 inch",
          "Warranty": "5 Years"
        }
      },
      {
        "label": "Memory",
        "price": 24039,
        "image": "assets/img/catalogue/cat-cirrus-bond-plus.webp",
        "summary": "Soft memory foam Cirrus mattress with firm back support that gently takes the shape of your body and eases shoulder and back strain. Comes with 5-year Cirrus warranty.",
        "specs": {
          "Construction": "Rubberised Coir",
          "Comfort": "Firm",
          "Thickness": "5 and 6 inch",
          "Warranty": "5 Years"
        }
      }
    ]
  },
  {
    "id": "cirrus-eco-plush-et",
    "name": "Cirrus Eco Euro Top",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-cirrus-eco-plush.webp",
    "price": 11438,
    "stock": 10,
    "cod_enabled": false,
    "firmness": "firm",
    "type": "foam",
    "summary": "Natural rubberised coir Cirrus mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 5-year Cirrus warranty.",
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
    ],
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Plush Euro Top",
        "price": 11438,
        "image": "assets/img/catalogue/cat-cirrus-eco-plush.webp",
        "summary": "Natural rubberised coir Cirrus mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 5-year Cirrus warranty.",
        "specs": {
          "Comfort": "Medium Firm",
          "Construction": "Coir block, rebonded foam, Euro top",
          "Thickness": "6 inch",
          "Warranty": "5 Years"
        }
      },
      {
        "label": "Plus ET",
        "price": 23829,
        "image": "assets/img/catalogue/cat-full-cirrus-cirrus-eco-plus-et.webp",
        "summary": "Natural rubberised coir Cirrus mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 5-year Cirrus warranty.",
        "specs": {
          "Construction": "Rubberised Coir",
          "Comfort": "Firm",
          "Thickness": "6 inch",
          "Warranty": "5 Years"
        }
      }
    ]
  },
  {
    "id": "cirrus-inspree-mf",
    "name": "Cirrus Inspree",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-cirrus-inspree-mf.webp",
    "price": 9954,
    "stock": 12,
    "cod_enabled": false,
    "firmness": "soft",
    "type": "foam",
    "summary": "Soft memory foam Cirrus mattress that gently takes the shape of your body and eases shoulder and back strain. Comes with 2-year Cirrus warranty.",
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
    ],
    "variantLabel": "Select Core Type",
    "singleDimension": false,
    "variants": [
      {
        "label": "Memory Foam",
        "price": 9954,
        "image": "assets/img/catalogue/cat-cirrus-inspree-mf.webp",
        "summary": "Soft memory foam Cirrus mattress that gently takes the shape of your body and eases shoulder and back strain. Comes with 2-year Cirrus warranty.",
        "specs": {
          "Comfort": "Plush Contouring",
          "Construction": "Memory foam with HR support core",
          "Thickness": "5, 6, and 8 inch",
          "Warranty": "Up to 5+2 Years"
        }
      },
      {
        "label": "Latex",
        "price": 13270,
        "image": "assets/img/catalogue/cat-cirrus-inspree-latex.webp",
        "summary": "Natural latex Cirrus mattress that feels comfortable and stays naturally cool in Indian summers. Gives soft, bouncy full-body comfort for peaceful sleep every night. Comes with 2-year Cirrus warranty.",
        "specs": {
          "Comfort": "Medium Buoyant",
          "Construction": "Latex top with high-resilience core",
          "Thickness": "5, 6, and 8 inch",
          "Warranty": "Up to 5+2 Years"
        }
      },
      {
        "label": "PU Foam",
        "price": 15001,
        "image": "assets/img/catalogue/cat-full-cirrus-cirrus-inspree-pu.webp",
        "summary": "Natural latex Cirrus mattress that feels comfortable and stays naturally cool in Indian summers. Gives soft, bouncy full-body comfort for peaceful sleep every night. Comes with 2-year Cirrus warranty.",
        "specs": {
          "Construction": "Premium Foam / Latex",
          "Comfort": "Medium",
          "Thickness": "4, 5, 6, and 8 inch (Normal/Euro Top)",
          "Warranty": "Up to 5+2 Years"
        }
      }
    ]
  },
  {
    "id": "kurlon-orthomagic-elite",
    "name": "Kurlon OrthoMagic",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-kurlon-orthomagic.webp",
    "badge": "Natural Latex",
    "price": 24900,
    "stock": 8,
    "cod_enabled": false,
    "firmness": "soft",
    "type": "foam",
    "summary": "Natural latex Kurlon mattress that feels comfortable and stays naturally cool in Indian summers. Gives good back support for peaceful sleep every night. Comes with 12-year Kurlon warranty.",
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
    ],
    "variantLabel": "Select Tier",
    "singleDimension": false,
    "variants": [
      {
        "label": "Elite",
        "price": 24900,
        "image": "assets/img/catalogue/cat-kurlon-orthomagic.webp",
        "summary": "Natural latex Kurlon mattress that feels comfortable and stays naturally cool in Indian summers. Gives good back support for peaceful sleep every night. Comes with 12-year Kurlon warranty.",
        "specs": {
          "Comfort": "Soft Feel",
          "Construction": "Natural Latex with Smart Grid Coir",
          "Fabric": "Cotton-linen breathable",
          "Warranty": "12 Years"
        }
      },
      {
        "label": "Premium",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-orthomagic-premium.webp",
        "summary": "Natural latex Kurlon mattress that feels comfortable and stays naturally cool in Indian summers. Gives good back support for peaceful sleep every night. Comes with 12-year Kurlon warranty.",
        "specs": {
          "Feel": "Medium Soft",
          "Construction": "Coir",
          "Warranty": "12 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      },
      {
        "label": "Essential",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-orthomagic-essential.webp",
        "summary": "Natural latex Kurlon mattress that feels comfortable and stays naturally cool in Indian summers. Gives good back support for peaceful sleep every night. Comes with 12-year Kurlon warranty.",
        "specs": {
          "Feel": "Medium Firm",
          "Construction": "Coir",
          "Warranty": "12 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      }
    ]
  },
  {
    "id": "kurlon-spinekare-elite",
    "name": "Kurlon SpineKare",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-kurlon-spinekare.webp",
    "price": 21500,
    "stock": 10,
    "cod_enabled": false,
    "firmness": "medium",
    "type": "foam",
    "summary": "Firm back-support Kurlon mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 12-year Kurlon warranty.",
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
    ],
    "variantLabel": "Select Tier",
    "singleDimension": false,
    "variants": [
      {
        "label": "Elite",
        "price": 21500,
        "image": "assets/img/catalogue/cat-kurlon-spinekare.webp",
        "summary": "Firm back-support Kurlon mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 12-year Kurlon warranty.",
        "specs": {
          "Comfort": "Balanced Soft",
          "Construction": "Body Zone HR Foam with pillow top",
          "Fabric": "100% Pure Cotton",
          "Warranty": "12 Years"
        }
      },
      {
        "label": "Premium",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-spinekare-premium.webp",
        "summary": "Firm back-support Kurlon mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 12-year Kurlon warranty.",
        "specs": {
          "Feel": "Medium Soft",
          "Construction": "Foam",
          "Warranty": "12 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      },
      {
        "label": "Essential",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-spinekare-essential.webp",
        "summary": "Firm back-support Kurlon mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 12-year Kurlon warranty.",
        "specs": {
          "Feel": "Medium Firm",
          "Construction": "Foam",
          "Warranty": "12 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      }
    ]
  },
  {
    "id": "kurlon-springrest-pocket",
    "name": "Kurlon SpringRest",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-kurlon-springrest.webp",
    "price": 26400,
    "stock": 8,
    "cod_enabled": false,
    "firmness": "medium",
    "type": "spring",
    "summary": "Natural latex Kurlon mattress that feels comfortable and stays naturally cool in Indian summers. Gives good back support for peaceful sleep every night. Comes with 12-year Kurlon warranty.",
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
    ],
    "variantLabel": "Select Spring & Tier",
    "singleDimension": false,
    "variants": [
      {
        "label": "Pocket Premium",
        "price": 26400,
        "image": "assets/img/catalogue/cat-kurlon-springrest.webp",
        "summary": "Natural latex Kurlon mattress that feels comfortable and stays naturally cool in Indian summers. Gives good back support for peaceful sleep every night. Comes with 12-year Kurlon warranty.",
        "specs": {
          "Comfort": "Medium Firm",
          "Construction": "Pocket spring, memory foam, organic latex",
          "Feature": "Zero partner disturbance",
          "Warranty": "12 Years"
        }
      },
      {
        "label": "Pocket Essential",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-springrest-pocket-essential.webp",
        "summary": "Hotel-style pocket spring Kurlon mattress that stops partner movement from disturbing your sleep. Soft, airy, and comfortable all night. Comes with 10-year Kurlon warranty.",
        "specs": {
          "Feel": "Medium Firm",
          "Construction": "Spring",
          "Warranty": "10 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      },
      {
        "label": "Bonnell Premium",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-springrest-bonnell-premium.webp",
        "summary": "Natural latex Kurlon mattress that feels comfortable and stays naturally cool in Indian summers. Gives good back support for peaceful sleep every night. Comes with 12-year Kurlon warranty.",
        "specs": {
          "Feel": "Medium Firm",
          "Construction": "Spring",
          "Warranty": "12 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      },
      {
        "label": "Bonnell Essential",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-springrest-bonnell-essential.webp",
        "summary": "Bouncy spring Kurlon mattress that stays airy and gives comfortable full-body support for everyday family sleep. Comes with 10-year Kurlon warranty.",
        "specs": {
          "Feel": "Firm",
          "Construction": "Spring",
          "Warranty": "10 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      }
    ]
  },
  {
    "id": "kurlon-duorest-premium",
    "name": "Kurlon DuoRest",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-kurlon-duorest.webp",
    "price": 16800,
    "stock": 12,
    "cod_enabled": false,
    "firmness": "firm",
    "type": "foam",
    "summary": "Soft memory foam Kurlon mattress with firm back support that gently takes the shape of your body and eases shoulder and back strain. Comes with 12-year Kurlon warranty.",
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
    ],
    "variantLabel": "Select Tier",
    "singleDimension": false,
    "variants": [
      {
        "label": "Premium",
        "price": 16800,
        "image": "assets/img/catalogue/cat-kurlon-duorest.webp",
        "summary": "Soft memory foam Kurlon mattress with firm back support that gently takes the shape of your body and eases shoulder and back strain. Comes with 12-year Kurlon warranty.",
        "specs": {
          "Comfort": "Medium Firm",
          "Construction": "Memory foam, HR foam, rebonded core",
          "Feature": "Anti-sagging posture support",
          "Warranty": "12 Years"
        }
      },
      {
        "label": "Latex",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-duorest-latex.webp",
        "summary": "Natural latex Kurlon mattress that feels comfortable and stays naturally cool in Indian summers. Gives good back support for peaceful sleep every night. Comes with 10-year Kurlon warranty.",
        "specs": {
          "Feel": "Medium Firm",
          "Construction": "Coir",
          "Warranty": "10 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      },
      {
        "label": "Popular",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-duorest-popular.webp",
        "summary": "Natural rubberised coir Kurlon mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 10-year Kurlon warranty.",
        "specs": {
          "Feel": "Medium Firm",
          "Construction": "Coir",
          "Warranty": "10 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      },
      {
        "label": "Essential",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-duorest-essential.webp",
        "summary": "Natural rubberised coir Kurlon mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 10-year Kurlon warranty.",
        "specs": {
          "Feel": "Firm",
          "Construction": "Coir",
          "Warranty": "10 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      }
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
    "summary": "Hotel-style pocket spring Godrej Interio mattress that stops partner movement from disturbing your sleep. Soft, airy, and comfortable all night. Backed by official Godrej Interio warranty.",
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
    "summary": "Natural latex Godrej Interio mattress that feels comfortable and stays naturally cool in Indian summers. Gives soft, bouncy full-body comfort for peaceful sleep every night. Backed by official Godrej Interio warranty.",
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
    "name": "Orthomatic Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-interio-orthomatic.webp",
    "price": 18900,
    "stock": 11,
    "cod_enabled": false,
    "firmness": "firm",
    "type": "foam",
    "summary": "Two-in-one usable Godrej Interio mattress with a firm side and a softer side. Flip it anytime to match the comfort you like. Backed by official Godrej Interio warranty.",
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
    ],
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Deluxe",
        "price": 18900,
        "image": "assets/img/catalogue/cat-interio-orthomatic.webp",
        "summary": "Two-in-one usable Godrej Interio mattress with a firm side and a softer side. Flip it anytime to match the comfort you like. Backed by official Godrej Interio warranty.",
        "specs": {
          "Comfort": "Orthopaedic Firm",
          "Construction": "High-density bonded foam (12.5 cm)",
          "Usage": "Usable on both sides",
          "Brand": "Godrej Interio"
        }
      },
      {
        "label": "DLX Nx",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-orthomatic-dlx-nx-mattress.webp",
        "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 10-year Godrej Interio warranty.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "10 Years"
        }
      },
      {
        "label": "Max",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-orthomatic-max-mattress.webp",
        "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 10-year Godrej Interio warranty.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "10 Years"
        }
      },
      {
        "label": "Super",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-orthomatic-super-mattress.webp",
        "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 7-year Godrej Interio warranty.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "7 Years"
        }
      },
      {
        "label": "Premium",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-orthomatic-premium-mattress.webp",
        "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 5-year Godrej Interio warranty.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "5 Years"
        }
      },
      {
        "label": "Care PT",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-orthomatic-care-pt-mattress.webp",
        "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 5-year Godrej Interio warranty.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "5 Years"
        }
      }
    ]
  },
  {
    "id": "godrej-matrix-safe",
    "name": "Matrix Heavy-Duty Safe",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-matrix-1814.webp",
    "price": 87599,
    "stock": 5,
    "cod_enabled": false,
    "summary": "Extra-heavy-duty 59-litre Godrej safe with a Godrej key lock. Built with thick steel walls to protect gold jewellery, cash, and important papers at home or office.",
    "specs": {
      "Strength": "300X Extreme Burglary Resistant",
      "Lock": "Key Lock",
      "Size": "58.8(h) x 48.6(w) x 51(d) cm",
      "Volume": "59 L (160 kg)"
    },
    "sizes": [
      "1814 (Key Lock)",
      "1814 (Digital)",
      "2414 (Key Lock)",
      "2414 (Digi+KL)",
      "3016 (Key Lock)",
      "3016 (Digi+KL)",
      "3620 (Key Lock)",
      "3620 (Digi+KL)"
    ],
    "variantLabel": "Select Size & Lock",
    "singleDimension": true,
    "variants": [
      {
        "label": "1814 (Key Lock)",
        "price": 87599,
        "image": "assets/img/catalogue/cat-hl-matrix-1814.webp",
        "summary": "Extra-heavy-duty 59-litre Godrej safe with a Godrej key lock. Built with thick steel walls to protect gold jewellery, cash, and important papers at home or office.",
        "specs": {
          "Strength": "300X Extreme Burglary Resistant",
          "Lock": "Key Lock",
          "Size": "58.8(h) x 48.6(w) x 51(d) cm",
          "Volume": "59 L (160 kg)"
        }
      },
      {
        "label": "1814 (Digital)",
        "price": 104299,
        "image": "assets/img/catalogue/cat-hl-matrix-1814.webp",
        "summary": "Extra-heavy-duty 59-litre Godrej safe with a digital keypad and key lock. Built with thick steel walls to protect gold jewellery, cash, and important papers at home or office.",
        "specs": {
          "Strength": "300X Extreme Strength",
          "Lock Type": "Digital Lock",
          "Volume": "59 L",
          "Weight": "160 kg",
          "Dimensions": "58.8(h) x 48.6(w) x 51(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      },
      {
        "label": "2414 (Key Lock)",
        "price": 105299,
        "image": "assets/img/catalogue/cat-hl-matrix-1814.webp",
        "summary": "Extra-heavy-duty 78-litre Godrej safe with a Godrej key lock. Built with thick steel walls to protect gold jewellery, cash, and important papers at home or office.",
        "specs": {
          "Strength": "300X Extreme Strength",
          "Lock Type": "Key Lock",
          "Volume": "78 L",
          "Weight": "190 kg",
          "Dimensions": "74(h) x 48.6(w) x 51(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      },
      {
        "label": "2414 (Digi+KL)",
        "price": 144749,
        "image": "assets/img/catalogue/cat-full-hl-matrix-2414-digi-kl.webp",
        "summary": "Extra-heavy-duty 78-litre Godrej safe with a digital keypad and key lock. Built with thick steel walls to protect gold jewellery, cash, and important papers at home or office.",
        "specs": {
          "Strength": "300X Extreme Strength",
          "Lock Type": "Digital + Key Lock",
          "Volume": "78 L",
          "Weight": "190 kg",
          "Dimensions": "74(h) x 48.6(w) x 51(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      },
      {
        "label": "3016 (Key Lock)",
        "price": 124949,
        "image": "assets/img/catalogue/cat-full-hl-matrix-3016-kl.webp",
        "summary": "Extra-heavy-duty 112-litre Godrej safe with a Godrej key lock. Built with thick steel walls to protect gold jewellery, cash, and important papers at home or office.",
        "specs": {
          "Strength": "300X Extreme Strength",
          "Lock Type": "Key Lock",
          "Volume": "112 L",
          "Weight": "255 kg",
          "Dimensions": "89.5(h) x 53.6(w) x 51(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      },
      {
        "label": "3016 (Digi+KL)",
        "price": 167499,
        "image": "assets/img/catalogue/cat-full-hl-matrix-3016-digi-kl.webp",
        "summary": "Extra-heavy-duty 112-litre Godrej safe with a digital keypad and key lock. Built with thick steel walls to protect gold jewellery, cash, and important papers at home or office.",
        "specs": {
          "Strength": "300X Extreme Strength",
          "Lock Type": "Digital + Key Lock",
          "Volume": "112 L",
          "Weight": "255 kg",
          "Dimensions": "89.5(h) x 53.6(w) x 51(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      },
      {
        "label": "3620 (Key Lock)",
        "price": 199749,
        "image": "assets/img/catalogue/cat-full-hl-matrix-3620-kl.webp",
        "summary": "Extra-heavy-duty 215-litre Godrej safe with a Godrej key lock. Built with thick steel walls to protect gold jewellery, cash, and important papers at home or office.",
        "specs": {
          "Strength": "300X Extreme Strength",
          "Lock Type": "Key Lock",
          "Volume": "215 L",
          "Weight": "365 kg",
          "Dimensions": "104.8(h) x 63.8(w) x 61.1(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      },
      {
        "label": "3620 (Digi+KL)",
        "price": 223349,
        "image": "assets/img/catalogue/cat-hl-matrix-3620.webp",
        "summary": "Extra-heavy-duty 215-litre Godrej safe with a digital keypad and key lock. Built with thick steel walls to protect gold jewellery, cash, and important papers at home or office.",
        "specs": {
          "Strength": "300X Extreme Burglary Resistant",
          "Lock": "Digital + Key Lock",
          "Size": "104.8(h) x 63.8(w) x 61.1(d) cm",
          "Volume": "215 L (365 kg)"
        }
      }
    ],
    "featured": 3
  },
  {
    "id": "godrej-nx-advanced-160l",
    "name": "NX Advanced V2 (Digi+Bio+KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-nx-adv-160l.webp",
    "badge": "200X Strength",
    "price": 130299,
    "stock": 5,
    "cod_enabled": false,
    "summary": "High-strength 160-litre Godrej smart safe with digital keypad, fingerprint, and key lock. Spacious inside with strong steel build for family jewellery, cash, and office files.",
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
    ],
    "variantLabel": "Select Capacity",
    "singleDimension": true,
    "variants": [
      {
        "label": "160L",
        "price": 130299,
        "image": "assets/img/catalogue/cat-hl-nx-adv-160l.webp",
        "summary": "High-strength 160-litre Godrej smart safe with digital keypad, fingerprint, and key lock. Spacious inside with strong steel build for family jewellery, cash, and office files.",
        "specs": {
          "Strength": "200X High Strength",
          "Lock": "Digital + Biometric + Key Lock",
          "Size": "80(h) x 50(w) x 50(d) cm",
          "Volume": "160 L (114 kg)"
        }
      },
      {
        "label": "210L",
        "price": 165549,
        "image": "assets/img/catalogue/cat-full-hl-nx-advanced-v2-210l-digi-bio-kl.webp",
        "summary": "High-strength 210-litre Godrej smart safe with digital keypad, fingerprint, and key lock. Spacious inside with strong steel build for family jewellery, cash, and office files.",
        "specs": {
          "Strength": "200X High Strength",
          "Lock Type": "Digital + Biometric + Key Lock",
          "Volume": "210 L",
          "Weight": "145 kg",
          "Dimensions": "106(h) x 50(w) x 50(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      },
      {
        "label": "370L",
        "price": 213949,
        "image": "assets/img/catalogue/cat-full-hl-nx-advanced-v2-370l-digi-bio-kl.webp",
        "summary": "High-strength 370-litre Godrej smart safe with digital keypad, fingerprint, and key lock. Spacious inside with strong steel build for family jewellery, cash, and office files.",
        "specs": {
          "Strength": "200X High Strength",
          "Lock Type": "Digital + Biometric + Key Lock",
          "Volume": "370 L",
          "Weight": "205 kg",
          "Dimensions": "125(h) x 60(w) x 60(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      },
      {
        "label": "560L",
        "price": 261199,
        "image": "assets/img/catalogue/cat-full-hl-nx-advanced-v2-560l-digi-bio-kl.webp",
        "summary": "High-strength 560-litre Godrej smart safe with digital keypad, fingerprint, and key lock. Spacious inside with strong steel build for family jewellery, cash, and office files.",
        "specs": {
          "Strength": "200X High Strength",
          "Lock Type": "Digital + Biometric + Key Lock",
          "Volume": "560 L",
          "Weight": "275 kg",
          "Dimensions": "158(h) x 70(w) x 60(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      }
    ]
  },
  {
    "id": "godrej-rhino-v1-kl",
    "name": "Rhino Electronic & Key Safe",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-rhino-v1.webp",
    "price": 32599,
    "stock": 10,
    "cod_enabled": false,
    "summary": "Strong 55-litre Godrej home safe with Godrej key lock. Trusted everyday protection for gold, cash, and important family documents.",
    "specs": {
      "Strength": "100X Burglary Resistant",
      "Lock": "Key Lock",
      "Size": "42.4(h) x 46(w) x 40.7(d) cm",
      "Volume": "55 L (35 kg)"
    },
    "sizes": [
      "Rhino V1 (KL)",
      "Rhino (Digi)",
      "Rhino Advanced (KL)",
      "Rhino Advanced (Digi)",
      "Rhino Regal (KL)"
    ],
    "variantLabel": "Select Model",
    "singleDimension": true,
    "variants": [
      {
        "label": "Rhino V1 (KL)",
        "price": 32599,
        "image": "assets/img/catalogue/cat-hl-rhino-v1.webp",
        "summary": "Strong 55-litre Godrej home safe with Godrej key lock. Trusted everyday protection for gold, cash, and important family documents.",
        "specs": {
          "Strength": "100X Burglary Resistant",
          "Lock": "Key Lock",
          "Size": "42.4(h) x 46(w) x 40.7(d) cm",
          "Volume": "55 L (35 kg)"
        }
      },
      {
        "label": "Rhino (Digi)",
        "price": 40149,
        "image": "assets/img/catalogue/cat-full-hl-rhino-digi.webp",
        "summary": "Strong 55-litre Godrej home safe with digital keypad and key lock. Trusted everyday protection for gold, cash, and important family documents.",
        "specs": {
          "Strength": "100X Moderate Strength",
          "Lock Type": "Digital Lock",
          "Volume": "55 L",
          "Weight": "35 kg",
          "Dimensions": "42.4(h) x 46(w) x 41.5(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      },
      {
        "label": "Rhino Advanced (KL)",
        "price": 48749,
        "image": "assets/img/catalogue/cat-hl-rhino-v1.webp",
        "summary": "Strong 79-litre Godrej home safe with Godrej key lock. Trusted everyday protection for gold, cash, and important family documents.",
        "specs": {
          "Strength": "100X Moderate Strength",
          "Lock Type": "Key Lock",
          "Volume": "79 L",
          "Weight": "51 kg",
          "Dimensions": "61(h) x 46(w) x 40.7(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      },
      {
        "label": "Rhino Advanced (Digi)",
        "price": 59849,
        "image": "assets/img/catalogue/cat-full-hl-rhino-advanced-digi.webp",
        "summary": "Strong 79-litre Godrej home safe with digital keypad and key lock. Trusted everyday protection for gold, cash, and important family documents.",
        "specs": {
          "Strength": "100X Moderate Strength",
          "Lock Type": "Digital Lock",
          "Volume": "79 L",
          "Weight": "52 kg",
          "Dimensions": "61(h) x 46(w) x 41.5(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      },
      {
        "label": "Rhino Regal (KL)",
        "price": 67649,
        "image": "assets/img/catalogue/cat-hl-rhino-regal.webp",
        "summary": "Strong 100-litre Godrej home safe with Godrej key lock. Trusted everyday protection for gold, cash, and important family documents.",
        "specs": {
          "Strength": "100X Moderate Strength",
          "Lock": "Key Lock",
          "Size": "61(h) x 46(w) x 40.7(d) cm",
          "Volume": "100 L (50 kg)"
        }
      }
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
    "summary": "Smart 40-litre Godrej home locker with face unlock, fingerprint, and digital PIN lock. Fits neatly inside wardrobes to keep jewellery, cash, passports, and laptops safe.",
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
    "id": "godrej-nx-pro-15l-digi",
    "name": "NX Pro Home Safe",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-nx-pro-15l.webp",
    "price": 10049,
    "stock": 12,
    "cod_enabled": false,
    "summary": "Smart 15-litre Godrej home locker with digital keypad and key lock. Fits neatly inside wardrobes to keep jewellery, cash, passports, and laptops safe.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock Type": "Key Lock (Ebony & Ivory)",
      "Volume": "15 L",
      "Weight": "9 kg",
      "Dimensions": "25(h) x 35(w) x 25(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "15L (Key Lock)",
      "8L (Digital)",
      "15L (Digital)",
      "33L (Key Lock)",
      "25L (Digital)",
      "30L (Digital)",
      "40L (Digital)"
    ],
    "variantLabel": "Select Capacity & Lock",
    "singleDimension": true,
    "variants": [
      {
        "label": "15L (Key Lock)",
        "price": 10049,
        "image": "assets/img/catalogue/cat-hl-nx-pro-15l.webp",
        "summary": "Smart 15-litre Godrej home locker with Godrej key lock. Fits neatly inside wardrobes to keep jewellery, cash, passports, and laptops safe.",
        "specs": {
          "Strength": "10X Standard Strength",
          "Lock Type": "Key Lock (Ebony & Ivory)",
          "Volume": "15 L",
          "Weight": "9 kg",
          "Dimensions": "25(h) x 35(w) x 25(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      },
      {
        "label": "8L (Digital)",
        "price": 11249,
        "image": "assets/img/catalogue/cat-hl-nx-pro-15l.webp",
        "summary": "Smart 8-litre Godrej home locker with digital keypad and key lock. Fits neatly inside wardrobes to keep jewellery, cash, passports, and laptops safe.",
        "specs": {
          "Strength": "10X Standard Strength",
          "Lock Type": "Digital Lock (Ebony & Ivory)",
          "Volume": "8 L",
          "Weight": "5 kg",
          "Dimensions": "20(h) x 30(w) x 20(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      },
      {
        "label": "15L (Digital)",
        "price": 13899,
        "image": "assets/img/catalogue/cat-hl-nx-pro-15l.webp",
        "summary": "Smart 15-litre Godrej home locker with digital keypad and key lock. Fits neatly inside wardrobes to keep jewellery, cash, passports, and laptops safe.",
        "specs": {
          "Strength": "10X Standard Strength",
          "Lock": "Digital Keypad",
          "Size": "25(h) x 35(w) x 25(d) cm",
          "Volume": "15 L (9 kg)"
        }
      },
      {
        "label": "33L (Key Lock)",
        "price": 19799,
        "image": "assets/img/catalogue/cat-hl-nx-pro-15l.webp",
        "summary": "Smart 33-litre Godrej home locker with Godrej key lock. Fits neatly inside wardrobes to keep jewellery, cash, passports, and laptops safe.",
        "specs": {
          "Strength": "10X Standard Strength",
          "Lock Type": "Key Lock (Ebony & Ivory)",
          "Volume": "33 L",
          "Weight": "14.5 kg",
          "Dimensions": "25(h) x 45.5(w) x 37.5(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      },
      {
        "label": "25L (Digital)",
        "price": 20049,
        "image": "assets/img/catalogue/cat-hl-nx-pro-15l.webp",
        "summary": "Smart 25-litre Godrej home locker with digital keypad and key lock. Fits neatly inside wardrobes to keep jewellery, cash, passports, and laptops safe.",
        "specs": {
          "Strength": "10X Standard Strength",
          "Lock Type": "Digital Lock (Ebony & Ivory)",
          "Volume": "25 L",
          "Weight": "11 kg",
          "Dimensions": "20(h) x 42(w) x 37(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      },
      {
        "label": "30L (Digital)",
        "price": 23449,
        "image": "assets/img/catalogue/cat-hl-nx-pro-15l.webp",
        "summary": "Smart 30-litre Godrej home locker with digital keypad and key lock. Fits neatly inside wardrobes to keep jewellery, cash, passports, and laptops safe.",
        "specs": {
          "Strength": "10X Standard Strength",
          "Lock": "Digital Keypad",
          "Size": "32(h) x 40(w) x 32(d) cm",
          "Volume": "30 L (13 kg)"
        }
      },
      {
        "label": "40L (Digital)",
        "price": 25999,
        "image": "assets/img/catalogue/cat-hl-nx-pro-15l.webp",
        "summary": "Smart 40-litre Godrej home locker with digital keypad and key lock. Fits neatly inside wardrobes to keep jewellery, cash, passports, and laptops safe.",
        "specs": {
          "Strength": "10X Standard Strength",
          "Lock Type": "Digital Lock (Ebony & Ivory)",
          "Volume": "40 L",
          "Weight": "16 kg",
          "Dimensions": "42(h) x 35(w) x 35(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      }
    ]
  },
  {
    "id": "godrej-centiguard-560",
    "name": "Centiguard Fire Resistant Safe",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-centiguard-560.webp",
    "badge": "120 Min Fire",
    "price": 55799,
    "stock": 5,
    "cod_enabled": false,
    "summary": "Fire-resistant 49-litre Godrej safe with 120-minute fire protection and Godrej key lock. Keeps property papers, cash, and gold safe from both fire and theft.",
    "specs": {
      "Strength": "120 Min Fire Resistant (ECB-S)",
      "Lock Type": "Key Lock",
      "Volume": "49 L",
      "Weight": "118 kg",
      "Dimensions": "63.9(h) x 49.5(w) x 53.7(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "445 (Key Lock)",
      "560 (Digi+KL)",
      "1060 (Digi+KL)"
    ],
    "variantLabel": "Select Capacity",
    "singleDimension": true,
    "variants": [
      {
        "label": "445 (Key Lock)",
        "price": 55799,
        "image": "assets/img/catalogue/cat-hl-centiguard-560.webp",
        "summary": "Fire-resistant 49-litre Godrej safe with 120-minute fire protection and Godrej key lock. Keeps property papers, cash, and gold safe from both fire and theft.",
        "specs": {
          "Strength": "120 Min Fire Resistant (ECB-S)",
          "Lock Type": "Key Lock",
          "Volume": "49 L",
          "Weight": "118 kg",
          "Dimensions": "63.9(h) x 49.5(w) x 53.7(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      },
      {
        "label": "560 (Digi+KL)",
        "price": 88549,
        "image": "assets/img/catalogue/cat-hl-centiguard-560.webp",
        "summary": "Fire-resistant 89-litre Godrej safe with 120-minute fire protection and digital keypad and key lock. Keeps property papers, cash, and gold safe from both fire and theft.",
        "specs": {
          "Protection": "120 Min Fire Resistant (ECBS)",
          "Lock": "Digital / Key Lock",
          "Size": "75.4(h) x 58(w) x 58.7(d) cm",
          "Volume": "89 L (145 kg)"
        }
      },
      {
        "label": "1060 (Digi+KL)",
        "price": 104149,
        "image": "assets/img/catalogue/cat-hl-centiguard-560.webp",
        "summary": "Fire-resistant 169-litre Godrej safe with 60-minute fire protection and digital keypad and key lock. Keeps property papers, cash, and gold safe from both fire and theft.",
        "specs": {
          "Strength": "90 Min Fire Resistant (ECB-S)",
          "Lock Type": "KL Rs. 1,04,149 / Digi Rs. 1,21,499",
          "Volume": "169 L",
          "Weight": "236 kg",
          "Dimensions": "125.4(h) x 58(w) x 58.7(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      }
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
    "summary": "Fire-resistant 40-litre Godrej safe with 60-minute fire protection and digital keypad and key lock. Keeps property papers, cash, and gold safe from both fire and theft.",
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
    "name": "Dreambox Personal Safe",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-dreambox.webp",
    "badge": "Gift Ready",
    "price": 3999,
    "stock": 14,
    "cod_enabled": false,
    "summary": "Compact personal home safe with a digital keypad and key lock. Ideal for keeping daily cash, phones, documents, and small valuables safely locked.",
    "specs": {
      "Strength": "Personal Gift Safe",
      "Lock Type": "Key Lock",
      "Volume": "4.5 L",
      "Weight": "2.4 kg",
      "Dimensions": "17(h) x 23(w) x 17(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "Key Lock",
      "Digital"
    ],
    "variantLabel": "Select Lock Type",
    "singleDimension": true,
    "variants": [
      {
        "label": "Key Lock",
        "price": 3999,
        "image": "assets/img/catalogue/cat-hl-dreambox.webp",
        "summary": "Compact personal home safe with a Godrej key lock. Ideal for keeping daily cash, phones, documents, and small valuables safely locked.",
        "specs": {
          "Strength": "Personal Gift Safe",
          "Lock Type": "Key Lock",
          "Volume": "4.5 L",
          "Weight": "2.4 kg",
          "Dimensions": "17(h) x 23(w) x 17(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      },
      {
        "label": "Digital",
        "price": 4999,
        "image": "assets/img/catalogue/cat-hl-dreambox.webp",
        "summary": "Compact personal home safe with a digital keypad and key lock. Ideal for keeping daily cash, phones, documents, and small valuables safely locked.",
        "specs": {
          "Lock": "Digital Lock",
          "Size": "17(h) x 23(w) x 17(d) cm",
          "Weight": "2.5 kg",
          "Volume": "4.5 L"
        }
      }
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
    "summary": "Comfortable Godrej Interio bed with a soft cushioned headboard for relaxing or reading in bed, built on a strong, lasting frame.",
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
    "summary": "Modern Godrej Interio bed with soft warm headboard lighting and effortless button-operated lift-up storage underneath.",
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
    "summary": "Sturdy Godrej Interio bed with easy-to-use under-bed storage for blankets and pillows and a neat headboard.",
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
    "summary": "Smart adjustable bed that lets you raise the backrest smoothly for reading, watching TV, or relaxing, with safety child lock.",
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
    "summary": "Soft cushioned-headboard bed with raised floating clearance underneath so sweeping and mopping the floor is effortless.",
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
    "summary": "Sturdy Godrej Interio bed with easy-to-use under-bed storage for blankets and pillows and a comfortable cushioned headboard.",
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
    "summary": "Premium pure leather Godrej Interio sofa on a strong solid wood frame with rich cushioning for classic living-room comfort.",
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
    "summary": "Neat button-tufted Godrej Interio sofa with comfortable seating and easy-care upholstery that suits modern Indian living rooms.",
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
    "summary": "Extra-soft Godrej Interio living-room sofa with deep cushions and tall back support, ideal for relaxed family seating and guests.",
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
    "summary": "Strong solid wood Godrej Interio sofa with soft cushions, padded armrests, and easy-to-clean fabric for daily family seating.",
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
    "summary": "Space-saving Godrej Interio sofa-cum-bed that easily opens into a comfortable bed for guests and handy storage underneath.",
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
    "summary": "Relaxing Godrej Interio recliner with soft back and footrest support plus built-in USB phone charging ports. Ideal for watching TV and resting after a long day.",
    "specs": {
      "Mechanism": "One-touch power recline",
      "Ports": "Integrated USB-A & USB-C",
      "Upholstery": "Dual-tone Fabric + Syn-Leather",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "Power Recliner",
      "Recliner Chair"
    ],
    "variantLabel": "Select Seating",
    "singleDimension": true,
    "variants": [
      {
        "label": "Power Recliner",
        "price": 46500,
        "image": "assets/img/catalogue/cat-interio-tunein.webp",
        "summary": "Relaxing Godrej Interio recliner with soft back and footrest support plus built-in USB phone charging ports. Ideal for watching TV and resting after a long day.",
        "specs": {
          "Mechanism": "One-touch power recline",
          "Ports": "Integrated USB-A & USB-C",
          "Upholstery": "Dual-tone Fabric + Syn-Leather",
          "Brand": "Godrej Interio"
        }
      },
      {
        "label": "Recliner Chair",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-tune-in-recliner-chair.webp",
        "summary": "Relaxing Godrej Interio recliner with soft back and footrest support plus built-in USB phone charging ports. Ideal for watching TV and resting after a long day.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      }
    ]
  },
  {
    "id": "interio-auraline-enov",
    "name": "Auraline Modular Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-interio-auraline.webp",
    "badge": "LED + Numeric Lock",
    "featured": 6,
    "price": 54900,
    "stock": 6,
    "cod_enabled": false,
    "summary": "Strong modular Godrej steel wardrobe with double-walled doors, neat shelves, and rust-resistant finish built for modern homes.",
    "specs": {
      "Material": "Rust-resistant CRCA steel",
      "Security": "3-point lock + numeric locker",
      "Lighting": "Integrated LED lighting",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "Auraline Enov",
      "Auraline Standard",
      "Auraline Ele",
      "Digital Printed"
    ],
    "variantLabel": "Select Edition",
    "singleDimension": true,
    "variants": [
      {
        "label": "Auraline Enov",
        "price": 54900,
        "image": "assets/img/catalogue/cat-interio-auraline.webp",
        "summary": "Modular Godrej steel wardrobe with a 3-point lock, digital locker, inside LED light, hanging space, drawers, and bottom shoe drawer.",
        "specs": {
          "Material": "Rust-resistant CRCA steel",
          "Security": "3-point lock + numeric locker",
          "Lighting": "Integrated LED lighting",
          "Brand": "Godrej Interio"
        }
      },
      {
        "label": "Auraline Standard",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-auraline-wardrobe.webp",
        "summary": "Strong modular Godrej steel wardrobe with double-walled doors, neat shelves, and rust-resistant finish built for modern homes.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Auraline Ele",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-auraline-ele-wardrobe.webp",
        "summary": "Modular Godrej steel wardrobe with an easy-to-reach hanging rod, double-walled steel doors, open shelves, and raised bottom for easy floor cleaning.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Digital Printed",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-digital-printed-range-auraline-wardrobe.webp",
        "summary": "Strong Godrej steel wardrobe with decorative printed doors, spacious shelves, and secure locking to brighten up your bedroom.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      }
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
    "summary": "Heavy-duty Godrej steel almirah with a high-security lock, pull-out coat hanger, spacious shelves, and a soft-lined jewellery locker.",
    "specs": {
      "Material": "CRCA Steel",
      "Lock": "High-security EXS lock",
      "Interior": "Velvet secret jewellery compartment",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "Centurion Standard",
      "Centurion Plus",
      "Centurion Plus with Mirror"
    ],
    "variantLabel": "Select Variant",
    "singleDimension": true,
    "variants": [
      {
        "label": "Centurion Standard",
        "price": 42500,
        "image": "assets/img/catalogue/cat-interio-centurion.webp",
        "summary": "Heavy-duty Godrej steel almirah with a high-security lock, pull-out coat hanger, spacious shelves, and a soft-lined jewellery locker.",
        "specs": {
          "Material": "CRCA Steel",
          "Lock": "High-security EXS lock",
          "Interior": "Velvet secret jewellery compartment",
          "Brand": "Godrej Interio"
        }
      },
      {
        "label": "Centurion Plus",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-centurion-plus-wardrobe.webp",
        "summary": "Heavy-duty Godrej steel almirah with a high-security lock, pull-out coat hanger, spacious shelves, and a soft-lined jewellery locker.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Centurion Plus with Mirror",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-centurion-plus-with-mirror-wardrobe.webp",
        "summary": "Strong Godrej steel wardrobe with a full-length outside mirror, spacious hanging area, shelves, and a secure inside locker.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      }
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
    "summary": "Space-saving sliding-door Godrej wardrobe with neat shelves and drawers. Doors slide smoothly without needing extra room to open.",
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
    "summary": "Classic heavy-duty Godrej steel almirah built to hold heavy clothes and sarees easily, with a secure inside key locker.",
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
    "summary": "Modern Godrej Interio modular wardrobe with organised hanging space, shelves, drawers, and clean finishes for tidy bedroom storage.",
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
    "name": "Slimline Steel Locker",
    "brand": "Godrej Interio",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-interio-slimline3d.webp",
    "badge": "Bestseller",
    "price": 36900,
    "stock": 9,
    "cod_enabled": false,
    "summary": "Strong compact Godrej steel locker. Great for keeping important files, cash, jewellery, and home valuables locked neatly.",
    "specs": {
      "Size": "195(h) x 134.9(w) x 50.7(d) cm",
      "Security": "Internal locker included",
      "Mirror": "Optional integrated mirror",
      "Brand": "Godrej Interio"
    },
    "sizes": [
      "3 Door Standard",
      "Minor Locker",
      "2 Door",
      "2 Door + Drawer",
      "3 Door + Drawer",
      "XL 3 Door",
      "XL 3 Door + Drawer"
    ],
    "variantLabel": "Select Configuration",
    "singleDimension": true,
    "variants": [
      {
        "label": "3 Door Standard",
        "price": 36900,
        "image": "assets/img/catalogue/cat-interio-slimline3d.webp",
        "summary": "Strong 3-door Godrej steel locker. Great for keeping important files, cash, jewellery, and home valuables locked neatly.",
        "specs": {
          "Size": "195(h) x 134.9(w) x 50.7(d) cm",
          "Security": "Internal locker included",
          "Mirror": "Optional integrated mirror",
          "Brand": "Godrej Interio"
        }
      },
      {
        "label": "Minor Locker",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-minor-locker.webp",
        "summary": "Strong compact Godrej steel locker. Great for keeping important files, cash, jewellery, and home valuables locked neatly.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "2 Door",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-2-door-locker.webp",
        "summary": "Strong 2-door Godrej steel locker. Great for keeping important files, cash, jewellery, and home valuables locked neatly.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "2 Door + Drawer",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-2-door-locker-drawer.webp",
        "summary": "Strong 2-door Godrej steel locker with extra drawer space. Great for keeping important files, cash, jewellery, and home valuables locked neatly.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "3 Door + Drawer",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-3-door-locker-drawer.webp",
        "summary": "Strong 3-door Godrej steel locker with extra drawer space. Great for keeping important files, cash, jewellery, and home valuables locked neatly.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "XL 3 Door",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-xl-3-door-locker.webp",
        "summary": "Strong 3-door Godrej steel locker. Great for keeping important files, cash, jewellery, and home valuables locked neatly.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "XL 3 Door + Drawer",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-xl-3-door-locker-drawer.webp",
        "summary": "Strong 3-door Godrej steel locker with extra drawer space. Great for keeping important files, cash, jewellery, and home valuables locked neatly.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      }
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
    "summary": "Smart extendable Godrej Interio dining table with a glossy tempered glass top that easily expands from a 4-seater to a 6-seater when guests visit.",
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
    "summary": "Modern 6-seater Godrej Interio dining table with a strong stone top that resists scratches, heat, and stains. Easy to wipe clean after every meal.",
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
    "summary": "Elegant 8-seater Godrej Interio marble-top dining table with rounded child-safe corners and a strong base for family meals.",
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
    "summary": "Warm solid wood Godrej Interio dining table with natural wood grain and a strong base built for daily family dining.",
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
    "summary": "Tidy entryway Godrej Interio shoe cabinet that stores up to 29 pairs of footwear out of sight and keeps your doorway clean and organised.",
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
    "summary": "Compact, sturdy Godrej Interio study and work-from-home table with a smooth durable top and plenty of legroom for daily work or study.",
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
    "summary": "Comfortable Godrej Interio office and study chair with good lower-back support, height adjustment, and smooth rolling wheels for long work hours.",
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
    "summary": "Compact, sturdy Godrej Interio study and work-from-home table with a smooth durable top and plenty of legroom for daily work or study.",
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
    "name": "Sleepwell Mattress Protector",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-sw-protector.webp",
    "price": 1099,
    "stock": 18,
    "cod_enabled": false,
    "summary": "Waterproof, breathable Sleepwell mattress protector that shields your mattress from spills, sweat, dust, and stains while keeping sleep cool.",
    "specs": {
      "Brand": "Sleepwell Home Comfort",
      "Availability": "In-showroom & online"
    },
    "sizes": [
      "Shield",
      "LuxeShield"
    ],
    "variantLabel": "Select Edition",
    "singleDimension": true,
    "variants": [
      {
        "label": "Shield",
        "price": 1099,
        "image": "assets/img/catalogue/cat-sw-protector.webp",
        "summary": "Waterproof, breathable Sleepwell mattress protector that shields your mattress from spills, sweat, dust, and stains while keeping sleep cool.",
        "specs": {
          "Brand": "Sleepwell Home Comfort",
          "Availability": "In-showroom & online"
        }
      },
      {
        "label": "LuxeShield",
        "price": 1869,
        "image": "assets/img/catalogue/cat-sw-protector.webp",
        "summary": "Waterproof, breathable Sleepwell mattress protector that shields your mattress from spills, sweat, dust, and stains while keeping sleep cool.",
        "specs": {
          "Type": "LuxeShield Waterproof Protector",
          "Colours": "Beige & Grey",
          "Care": "Machine washable",
          "MRP Range": "Nov 2026 Official MRP"
        }
      }
    ]
  },
  {
    "id": "sleepwell-pro-nexa-pillow",
    "name": "Sleepwell Pro Nexa Pillow",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-sw-pro-nexa-pillow.webp",
    "price": 3549,
    "stock": 16,
    "cod_enabled": false,
    "summary": "Responsive Sleepwell Nexa foam pillow that stays cool, keeps its shape, and gives smooth neck comfort every night.",
    "specs": {
      "Model": "Pro Nexa (27 x 17 in)",
      "Dimensions": "58 x 38 x 12.5 cm",
      "Cover": "Primary cover included",
      "MRP Range": "Nov 2026 Official MRP"
    },
    "sizes": [
      "Standard",
      "Ortho Contour"
    ],
    "variantLabel": "Select Style",
    "singleDimension": true,
    "variants": [
      {
        "label": "Standard",
        "price": 3549,
        "image": "assets/img/catalogue/cat-sw-pro-nexa-pillow.webp",
        "summary": "Responsive Sleepwell Nexa foam pillow that stays cool, keeps its shape, and gives smooth neck comfort every night.",
        "specs": {
          "Model": "Pro Nexa (27 x 17 in)",
          "Dimensions": "58 x 38 x 12.5 cm",
          "Cover": "Primary cover included",
          "MRP Range": "Nov 2026 Official MRP"
        }
      },
      {
        "label": "Ortho Contour",
        "price": 3779,
        "image": "assets/img/catalogue/cat-sw-pro-nexa-pillow.webp",
        "summary": "Shaped orthopedic Sleepwell pillow that supports your neck curve properly to help reduce morning neck stiffness.",
        "specs": {
          "Brand": "Sleepwell Home Comfort",
          "Availability": "In-showroom & online"
        }
      }
    ]
  },
  {
    "id": "sleepwell-pro-impressions-pillow",
    "name": "Sleepwell Pro Impressions Pillow",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-sw-impressions-pillow.webp",
    "price": 3219,
    "stock": 16,
    "cod_enabled": false,
    "summary": "Soft memory foam Sleepwell pillow that moulds gently to your head and neck for relaxed, pain-free sleep in all seasons.",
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
    "summary": "Soft memory foam Godrej Interio pillow that moulds gently to your head and neck for relaxed, pain-free sleep in all seasons.",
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
    "name": "Citadel 45 - V2 (KL)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-citadel-45-v2-kl.webp",
    "price": 44649,
    "stock": 10,
    "summary": "Strong 42-litre Godrej safe with Godrej key lock. Keeps jewellery, cash, and important documents safely protected at home or office.",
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
    "name": "NX Pro Luxe (Digi+Bio)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-hl-nx-pro-30l.webp",
    "price": 40549,
    "stock": 10,
    "summary": "Smart 30-litre Godrej home locker with fingerprint and digital keypad lock. Fits neatly inside wardrobes to keep jewellery, cash, passports, and laptops safe.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock Type": "Digital + Biometric",
      "Volume": "30 L",
      "Weight": "20.9 kg",
      "Dimensions": "33(h) x 40(w) x 35(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "30L",
      "48L"
    ],
    "id": "godrej-nx-pro-luxe",
    "cod_enabled": false,
    "variantLabel": "Select Capacity",
    "singleDimension": true,
    "variants": [
      {
        "label": "30L",
        "price": 40549,
        "image": "assets/img/catalogue/cat-hl-nx-pro-30l.webp",
        "summary": "Smart 30-litre Godrej home locker with fingerprint and digital keypad lock. Fits neatly inside wardrobes to keep jewellery, cash, passports, and laptops safe.",
        "specs": {
          "Strength": "10X Standard Strength",
          "Lock Type": "Digital + Biometric",
          "Volume": "30 L",
          "Weight": "20.9 kg",
          "Dimensions": "33(h) x 40(w) x 35(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      },
      {
        "label": "48L",
        "price": 51599,
        "image": "assets/img/catalogue/cat-hl-nx-pro-30l.webp",
        "summary": "Smart 48-litre Godrej home locker with fingerprint and digital keypad lock. Fits neatly inside wardrobes to keep jewellery, cash, passports, and laptops safe.",
        "specs": {
          "Strength": "10X Standard Strength",
          "Lock Type": "Digital + Biometric",
          "Volume": "48 L",
          "Weight": "29.5 kg",
          "Dimensions": "53(h) x 40(w) x 35(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      }
    ]
  },
  {
    "name": "NX Pro Slide (Digi+Bio)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-nx-pro-slide-digi-bio.webp",
    "price": 26299,
    "stock": 10,
    "summary": "Smart 13-litre Godrej home locker with fingerprint and digital keypad lock. Fits neatly inside wardrobes to keep jewellery, cash, passports, and laptops safe.",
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
    "summary": "Smart 25-litre Godrej home locker with Godrej key lock. Fits neatly inside wardrobes to keep jewellery, cash, passports, and laptops safe.",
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
    "name": "NX Pro Plus (Digi+Bio)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-nx-pro-plus-15l-digi-bio.webp",
    "price": 21249,
    "stock": 10,
    "summary": "Smart 15-litre Godrej home locker with fingerprint and digital keypad lock. Fits neatly inside wardrobes to keep jewellery, cash, passports, and laptops safe.",
    "specs": {
      "Strength": "10X Standard Strength",
      "Lock Type": "Digital + Biometric",
      "Volume": "15 L",
      "Weight": "8.7 kg",
      "Dimensions": "25(h) x 35(w) x 25(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "15L",
      "30L",
      "45L",
      "70L"
    ],
    "id": "godrej-nx-pro-plus",
    "cod_enabled": false,
    "variantLabel": "Select Capacity",
    "singleDimension": true,
    "variants": [
      {
        "label": "15L",
        "price": 21249,
        "image": "assets/img/catalogue/cat-full-hl-nx-pro-plus-15l-digi-bio.webp",
        "summary": "Smart 15-litre Godrej home locker with fingerprint and digital keypad lock. Fits neatly inside wardrobes to keep jewellery, cash, passports, and laptops safe.",
        "specs": {
          "Strength": "10X Standard Strength",
          "Lock Type": "Digital + Biometric",
          "Volume": "15 L",
          "Weight": "8.7 kg",
          "Dimensions": "25(h) x 35(w) x 25(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      },
      {
        "label": "30L",
        "price": 30399,
        "image": "assets/img/catalogue/cat-full-hl-nx-pro-plus-30l-digi-bio.webp",
        "summary": "Smart 30-litre Godrej home locker with fingerprint and digital keypad lock. Fits neatly inside wardrobes to keep jewellery, cash, passports, and laptops safe.",
        "specs": {
          "Strength": "10X Standard Strength",
          "Lock Type": "Digital + Biometric",
          "Volume": "30 L",
          "Weight": "15.8 kg",
          "Dimensions": "32(h) x 40(w) x 32(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      },
      {
        "label": "45L",
        "price": 39449,
        "image": "assets/img/catalogue/cat-full-hl-nx-pro-plus-45l-digi-bio.webp",
        "summary": "Smart 45-litre Godrej home locker with fingerprint and digital keypad lock. Fits neatly inside wardrobes to keep jewellery, cash, passports, and laptops safe.",
        "specs": {
          "Strength": "10X Standard Strength",
          "Lock Type": "Digital + Biometric",
          "Volume": "45 L",
          "Weight": "20.9 kg",
          "Dimensions": "50(h) x 35.5(w) x 33(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      },
      {
        "label": "70L",
        "price": 50949,
        "image": "assets/img/catalogue/cat-full-hl-nx-pro-plus-70l-digi-bio.webp",
        "summary": "Smart 70-litre Godrej home locker with fingerprint and digital keypad lock. Fits neatly inside wardrobes to keep jewellery, cash, passports, and laptops safe.",
        "specs": {
          "Strength": "10X Standard Strength",
          "Lock Type": "Digital + Biometric",
          "Volume": "70 L",
          "Weight": "27.1 kg",
          "Dimensions": "55.8(h) x 37(w) x 44.5(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      }
    ]
  },
  {
    "name": "E-Swipe (Digi)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-e-swipe-digi.webp",
    "price": 24899,
    "stock": 10,
    "summary": "Strong 35-litre Godrej safe with digital keypad and key lock. Keeps jewellery, cash, and important documents safely protected at home or office.",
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
    "summary": "Strong portable steel box with a Godrej key lock. Useful for keeping daily shop cash, bills, and jewellery safely locked.",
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
    "summary": "Strong portable steel box with a Godrej key lock. Useful for keeping daily shop cash, bills, and jewellery safely locked.",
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
    "summary": "Strong 25-litre Godrej safe with digital keypad and key lock. Keeps jewellery, cash, and important documents safely protected at home or office.",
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
    "summary": "Wall-mounted Godrej key locker with a Godrej key lock. Keeps house, car, shop, and office keys neatly organised in one safe place.",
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
    "name": "Myst Book Safe (Combination Lock)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-myst-small-book-safe-combination-lock.webp",
    "price": 1449,
    "stock": 10,
    "summary": "Small-size book-shaped secret locker with a number combination lock. Blends right into your bookshelf to hide cash, jewellery, and cards safely.",
    "specs": {
      "Strength": "Personal Gift Safe",
      "Lock Type": "Combination Lock (5 Book Covers)",
      "Volume": "0.7 L",
      "Weight": "0.5 kg",
      "Dimensions": "18(h) x 11.8(w) x 5.5(d) cm",
      "Warranty": "1 Year Brand Warranty"
    },
    "sizes": [
      "Small",
      "Big"
    ],
    "id": "godrej-myst-book-safe",
    "cod_enabled": false,
    "variantLabel": "Select Size",
    "singleDimension": true,
    "variants": [
      {
        "label": "Small",
        "price": 1449,
        "image": "assets/img/catalogue/cat-full-hl-myst-small-book-safe-combination-lock.webp",
        "summary": "Small-size book-shaped secret locker with a number combination lock. Blends right into your bookshelf to hide cash, jewellery, and cards safely.",
        "specs": {
          "Strength": "Personal Gift Safe",
          "Lock Type": "Combination Lock (5 Book Covers)",
          "Volume": "0.7 L",
          "Weight": "0.5 kg",
          "Dimensions": "18(h) x 11.8(w) x 5.5(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      },
      {
        "label": "Big",
        "price": 1749,
        "image": "assets/img/catalogue/cat-full-hl-myst-big-book-safe-combination-lock.webp",
        "summary": "Big-size book-shaped secret locker with a number combination lock. Blends right into your bookshelf to hide cash, jewellery, and cards safely.",
        "specs": {
          "Strength": "Personal Gift Safe",
          "Lock Type": "Combination Lock (5 Book Covers)",
          "Volume": "1.4 L",
          "Weight": "0.78 kg",
          "Dimensions": "24.3(h) x 15.9(w) x 5.5(d) cm",
          "Warranty": "1 Year Brand Warranty"
        }
      }
    ]
  },
  {
    "name": "Verge Drawer Safe (Bio / Digi)",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-verge-drawer-safe-bio-digi.webp",
    "price": 13549,
    "stock": 10,
    "summary": "Slim safe with fingerprint and digital keypad lock that fits neatly inside your cupboard or bedside drawer to protect jewellery, cash, and passports.",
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
    "name": "Champ",
    "brand": "Sleepwell",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-sw-champ-lite-se.webp",
    "price": 8187,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Everyday value Sleepwell mattress with comfortable cushioning and steady support for daily family use. Comes with 3-year Sleepwell warranty.",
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
    "id": "sleepwell-champ-classic-se",
    "cod_enabled": false,
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Lite SE",
        "price": 8187,
        "image": "assets/img/catalogue/cat-full-sw-champ-lite-se.webp",
        "summary": "Everyday value Sleepwell mattress with comfortable cushioning and steady support for daily family use. Comes with 3-year Sleepwell warranty.",
        "specs": {
          "Construction": "Entry-Level Sleepwell Foam",
          "Comfort": "Medium",
          "Thickness": "10.0 cm (4)",
          "Warranty": "3 Years"
        }
      },
      {
        "label": "Regular SE",
        "price": 10330,
        "image": "assets/img/catalogue/cat-full-sw-champ-regular-se.webp",
        "summary": "Everyday value Sleepwell mattress with comfortable cushioning and steady support for daily family use. Comes with 5-year Sleepwell warranty.",
        "specs": {
          "Construction": "Lightweight Value Mattress",
          "Comfort": "Medium",
          "Thickness": "10.0 cm (4), 12.5 cm (5), 15.0 cm (6)",
          "Warranty": "5 Years"
        }
      },
      {
        "label": "Classic Ortho SE",
        "price": 10754,
        "image": "assets/img/catalogue/cat-full-sw-champ-classic-ortho-se.webp",
        "summary": "Firm back-support Sleepwell mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 5-year Sleepwell warranty.",
        "specs": {
          "Construction": "Budget Firm Ortho Mattress",
          "Comfort": "Firm",
          "Thickness": "10.0 cm (4), 12.5 cm (5), 15.0 cm (6)",
          "Warranty": "5 Years"
        }
      },
      {
        "label": "Classic SE",
        "price": 13820,
        "image": "assets/img/catalogue/cat-full-sw-champ-classic-se.webp",
        "summary": "Everyday value Sleepwell mattress with comfortable cushioning and steady support for daily family use. Comes with 5-year Sleepwell warranty.",
        "specs": {
          "Construction": "Durable Family Comfort Foam",
          "Comfort": "Medium",
          "Thickness": "12.5 cm (5), 15.0 cm (6), 17.5 cm (7)",
          "Warranty": "5 Years"
        }
      }
    ]
  },
  {
    "name": "Sleepwell Natural Latex Pillow",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-pillow-studio.webp",
    "price": 2549,
    "stock": 14,
    "summary": "Soft natural latex Sleepwell pillow with gentle bounce and air holes so your head and neck stay cool and comfortable all night.",
    "specs": {
      "Brand": "Sleepwell Home Comfort",
      "Availability": "In-showroom & online"
    },
    "sizes": [
      "Pro Latex",
      "Ortho Pro Latex",
      "Pro Naturalle 100% Latex"
    ],
    "id": "sleepwell-sleepwell-pro-latex-pillow",
    "cod_enabled": false,
    "variantLabel": "Select Model",
    "singleDimension": true,
    "variants": [
      {
        "label": "Pro Latex",
        "price": 2549,
        "image": "assets/img/catalogue/cat-pillow-studio.webp",
        "summary": "Soft natural latex Sleepwell pillow with gentle bounce and air holes so your head and neck stay cool and comfortable all night.",
        "specs": {
          "Brand": "Sleepwell Home Comfort",
          "Availability": "In-showroom & online"
        }
      },
      {
        "label": "Ortho Pro Latex",
        "price": 3069,
        "image": "assets/img/catalogue/cat-pillow-studio.webp",
        "summary": "Shaped orthopedic Sleepwell pillow that supports your neck curve properly to help reduce morning neck stiffness.",
        "specs": {
          "Brand": "Sleepwell Home Comfort",
          "Availability": "In-showroom & online"
        }
      },
      {
        "label": "Pro Naturalle 100% Latex",
        "price": 5249,
        "image": "assets/img/catalogue/cat-pillow-studio.webp",
        "summary": "Soft natural latex Sleepwell pillow with gentle bounce and air holes so your head and neck stay cool and comfortable all night.",
        "specs": {
          "Brand": "Sleepwell Home Comfort",
          "Availability": "In-showroom & online"
        }
      }
    ]
  },
  {
    "name": "Sleepwell FitRest & Easy Rest Pillow",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-sw-fitrest-pillow.webp",
    "price": 1139,
    "stock": 14,
    "summary": "Soft, lightweight Sleepwell pillow that keeps its fluffiness and gives gentle head and neck comfort for daily sleep.",
    "specs": {
      "Brand": "Sleepwell Home Comfort",
      "Availability": "In-showroom & online"
    },
    "sizes": [
      "Easy Rest",
      "Ortho Easy Rest",
      "FitRest"
    ],
    "id": "sleepwell-sleepwell-easy-rest-pillow",
    "cod_enabled": false,
    "variantLabel": "Select Model",
    "singleDimension": true,
    "variants": [
      {
        "label": "Easy Rest",
        "price": 1139,
        "image": "assets/img/catalogue/cat-sw-fitrest-pillow.webp",
        "summary": "Soft, lightweight Sleepwell pillow that keeps its fluffiness and gives gentle head and neck comfort for daily sleep.",
        "specs": {
          "Brand": "Sleepwell Home Comfort",
          "Availability": "In-showroom & online"
        }
      },
      {
        "label": "Ortho Easy Rest",
        "price": 1249,
        "image": "assets/img/catalogue/cat-sw-fitrest-pillow.webp",
        "summary": "Shaped orthopedic Sleepwell pillow that supports your neck curve properly to help reduce morning neck stiffness.",
        "specs": {
          "Brand": "Sleepwell Home Comfort",
          "Availability": "In-showroom & online"
        }
      },
      {
        "label": "FitRest",
        "price": 1349,
        "image": "assets/img/catalogue/cat-sw-fitrest-pillow.webp",
        "summary": "Soft, lightweight Sleepwell pillow that keeps its fluffiness and gives gentle head and neck comfort for daily sleep.",
        "specs": {
          "Brand": "Sleepwell Home Comfort",
          "Availability": "In-showroom & online"
        }
      }
    ]
  },
  {
    "name": "Sleepwell Utsav & Umang Pillows",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-sw-umang-set2.webp",
    "price": 759,
    "stock": 14,
    "summary": "Soft, lightweight Sleepwell pillow that keeps its fluffiness and gives gentle head and neck comfort for daily sleep.",
    "specs": {
      "Brand": "Sleepwell Home Comfort",
      "Availability": "In-showroom & online"
    },
    "sizes": [
      "Utsav Standard",
      "Utsav Premium",
      "Umang L (Set of 2)",
      "Umang XL (Set of 2)"
    ],
    "id": "sleepwell-sleepwell-utsav-pillow",
    "cod_enabled": false,
    "variantLabel": "Select Option",
    "singleDimension": true,
    "variants": [
      {
        "label": "Utsav Standard",
        "price": 759,
        "image": "assets/img/catalogue/cat-sw-umang-set2.webp",
        "summary": "Soft, lightweight Sleepwell pillow that keeps its fluffiness and gives gentle head and neck comfort for daily sleep.",
        "specs": {
          "Brand": "Sleepwell Home Comfort",
          "Availability": "In-showroom & online"
        }
      },
      {
        "label": "Utsav Premium",
        "price": 969,
        "image": "assets/img/catalogue/cat-sw-umang-set2.webp",
        "summary": "Soft, lightweight Sleepwell pillow that keeps its fluffiness and gives gentle head and neck comfort for daily sleep.",
        "specs": {
          "Brand": "Sleepwell Home Comfort",
          "Availability": "In-showroom & online"
        }
      },
      {
        "label": "Umang L (Set of 2)",
        "price": 929,
        "image": "assets/img/catalogue/cat-sw-umang-set2.webp",
        "summary": "Value pack of 2 soft large (L) Sleepwell pillows with fluffy fibre filling for cosy everyday family sleep.",
        "specs": {
          "Brand": "Sleepwell Home Comfort",
          "Availability": "In-showroom & online"
        }
      },
      {
        "label": "Umang XL (Set of 2)",
        "price": 1179,
        "image": "assets/img/catalogue/cat-sw-umang-set2.webp",
        "summary": "Value pack of 2 soft extra-large (XL) Sleepwell pillows with fluffy fibre filling for cosy everyday family sleep.",
        "specs": {
          "Brand": "Sleepwell Home Comfort",
          "Availability": "In-showroom & online"
        }
      }
    ]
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
    "summary": "Hotel-style pocket spring Peps mattress that stops partner movement from disturbing your sleep. Soft, airy, and comfortable all night. Comes with 2-year Peps warranty.",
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
    "summary": "Hotel-style pocket spring Peps mattress that stops partner movement from disturbing your sleep. Soft, airy, and comfortable all night. Comes with 2-year Peps warranty.",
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
    "name": "Peps Spine Guard",
    "brand": "Peps",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-peps-peps-spine-guard.webp",
    "price": 49018,
    "stock": 7,
    "firmness": "firm",
    "type": "spring",
    "summary": "Hotel-style pocket spring Peps mattress that stops partner movement from disturbing your sleep. Soft, airy, and comfortable all night. Comes with 2-year Peps warranty.",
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
    "summary": "Hotel-style pocket spring Peps mattress that stops partner movement from disturbing your sleep. Soft, airy, and comfortable all night. Comes with 2-year Peps warranty.",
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
    "summary": "Hotel-style pocket spring Peps mattress that stops partner movement from disturbing your sleep. Soft, airy, and comfortable all night. Comes with 2-year Peps warranty.",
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
    "name": "Peps Double Decker Ultraluxe",
    "brand": "Peps",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-peps-peps-double-decker-ultraluxe.webp",
    "price": 132874,
    "stock": 7,
    "firmness": "soft",
    "type": "spring",
    "summary": "Hotel-style pocket spring Peps mattress that stops partner movement from disturbing your sleep. Soft, airy, and comfortable all night. Comes with 2-year Peps warranty.",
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
    "summary": "Soft natural latex Peps pillow with gentle bounce and air holes so your head and neck stay cool and comfortable all night.",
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
    "name": "Peps Stargaze Pillow",
    "brand": "Peps",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-peps-peps-stargaze-fibre-pillow.webp",
    "price": 699,
    "stock": 10,
    "summary": "Soft, lightweight Peps pillow that keeps its fluffiness and gives gentle head and neck comfort for daily sleep.",
    "specs": {
      "Brand": "Peps Dream Decor",
      "Type": "Official 2026 South Zone MRP"
    },
    "sizes": [
      "Fibre",
      "Plus"
    ],
    "id": "peps-peps-stargaze-pillow",
    "cod_enabled": false,
    "variantLabel": "Select Variant",
    "singleDimension": true,
    "variants": [
      {
        "label": "Fibre",
        "price": 699,
        "image": "assets/img/catalogue/cat-full-peps-peps-stargaze-fibre-pillow.webp",
        "summary": "Soft, lightweight Peps pillow that keeps its fluffiness and gives gentle head and neck comfort for daily sleep.",
        "specs": {
          "Brand": "Peps Dream Decor",
          "Type": "Official 2026 South Zone MRP"
        }
      },
      {
        "label": "Plus",
        "price": 799,
        "image": "assets/img/catalogue/cat-full-peps-peps-stargaze-plus-pillow.webp",
        "summary": "Soft, lightweight Peps pillow that keeps its fluffiness and gives gentle head and neck comfort for daily sleep.",
        "specs": {
          "Brand": "Peps Dream Decor",
          "Type": "Official 2026 South Zone MRP"
        }
      }
    ]
  },
  {
    "name": "Peps Tender Plush Pillow",
    "brand": "Peps",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-peps-peps-tender-plush-pillow.webp",
    "price": 1099,
    "stock": 10,
    "summary": "Soft, lightweight Peps pillow that keeps its fluffiness and gives gentle head and neck comfort for daily sleep.",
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
    "name": "Peps Natural Essense Pillow",
    "brand": "Peps",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-peps-peps-natural-essense-pu-foam-pillow.webp",
    "price": 2419,
    "stock": 10,
    "summary": "Soft, lightweight Peps pillow that keeps its fluffiness and gives gentle head and neck comfort for daily sleep.",
    "specs": {
      "Brand": "Peps Dream Decor",
      "Type": "Official 2026 South Zone MRP"
    },
    "sizes": [
      "PU Foam",
      "Memory Foam"
    ],
    "id": "peps-peps-natural-essense-pillow",
    "cod_enabled": false,
    "variantLabel": "Select Foam Type",
    "singleDimension": true,
    "variants": [
      {
        "label": "PU Foam",
        "price": 2419,
        "image": "assets/img/catalogue/cat-full-peps-peps-natural-essense-pu-foam-pillow.webp",
        "summary": "Soft, lightweight Peps pillow that keeps its fluffiness and gives gentle head and neck comfort for daily sleep.",
        "specs": {
          "Brand": "Peps Dream Decor",
          "Type": "Official 2026 South Zone MRP"
        }
      },
      {
        "label": "Memory Foam",
        "price": 3006,
        "image": "assets/img/catalogue/cat-full-peps-peps-natural-essense-memory-foam-pillow.webp",
        "summary": "Soft memory foam Peps pillow that moulds gently to your head and neck for relaxed, pain-free sleep in all seasons.",
        "specs": {
          "Brand": "Peps Dream Decor",
          "Type": "Official 2026 South Zone MRP"
        }
      }
    ]
  },
  {
    "name": "Peps Waterproof Mattress Protector",
    "brand": "Peps",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-peps-peps-waterproof-mattress-protector.webp",
    "price": 2474,
    "stock": 10,
    "summary": "Waterproof, breathable Peps mattress protector that shields your mattress from spills, sweat, dust, and stains while keeping sleep cool.",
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
    "summary": "Soft, breathable Peps fitted bed sheet that stays neatly tucked on your mattress all night without slipping.",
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
    "summary": "Soft 300-thread-count cotton Peps pillow covers that feel gentle on skin and wash easily for everyday use.",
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
    "summary": "Soft supportive Peps bolster pillow ideal for extra back, side, or knee comfort on your bed or sofa.",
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
    "summary": "Curved memory foam Peps pillow designed to cushion your neck and arm comfortably for side sleepers and couples.",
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
    "summary": "Soft Peps neck travel pillow that keeps your head comfortable while sleeping on trains, flights, buses, or car journeys.",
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
    "name": "Peps Car Comfort (Memory Foam)",
    "brand": "Peps",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-peps-peps-car-neck-pillow-memory-foam.webp",
    "price": 1429,
    "stock": 10,
    "summary": "Soft memory foam car neck pillow and seat cushion that support your neck and lower back comfortably during daily drives and highway trips.",
    "specs": {
      "Brand": "Peps Dream Decor",
      "Type": "Official 2026 South Zone MRP"
    },
    "sizes": [
      "Car Cushion (12x12)",
      "Car Neck Pillow (12x8)"
    ],
    "id": "peps-peps-car-neck-pillow-memory-foam",
    "cod_enabled": false,
    "variantLabel": "Select Car Accessory",
    "singleDimension": true,
    "variants": [
      {
        "label": "Car Cushion (12x12)",
        "price": 1429,
        "image": "assets/img/catalogue/cat-full-peps-peps-car-neck-pillow-memory-foam.webp",
        "summary": "Soft memory foam Peps car seat cushion that eases lower-back and hip tiredness on long drives.",
        "specs": {
          "Brand": "Peps Dream Decor",
          "Type": "Official 2026 South Zone MRP"
        }
      },
      {
        "label": "Car Neck Pillow (12x8)",
        "price": 1759,
        "image": "assets/img/catalogue/cat-full-peps-peps-car-neck-pillow-memory-foam.webp",
        "summary": "Soft memory foam Peps car neck pillow that supports your neck comfortably during daily drives and long highway trips.",
        "specs": {
          "Brand": "Peps Dream Decor",
          "Type": "Official 2026 South Zone MRP"
        }
      }
    ]
  },
  {
    "name": "Peps Sofa Cum Bed (PU Foam)",
    "brand": "Peps",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-peps-peps-sofa-cum-bed-pu-foam.webp",
    "price": 13528,
    "stock": 10,
    "summary": "Space-saving Peps sofa-cum-bed that easily opens into a comfortable bed for guests.",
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
    "summary": "Foldable Peps cot with wheels and mattress that opens in seconds for guests and folds away neatly to save space.",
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
    "name": "Cirrus Nimbo",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-cirrus-cirrus-nimbo-regular.webp",
    "price": 12501,
    "stock": 8,
    "firmness": "firm",
    "type": "coir",
    "summary": "Natural rubberised coir Cirrus mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 3-year Cirrus warranty.",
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
    "id": "cirrus-nimbo",
    "cod_enabled": false,
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Regular",
        "price": 12501,
        "image": "assets/img/catalogue/cat-full-cirrus-cirrus-nimbo-regular.webp",
        "summary": "Natural rubberised coir Cirrus mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 3-year Cirrus warranty.",
        "specs": {
          "Construction": "Rubberised Coir",
          "Comfort": "Firm",
          "Thickness": "4, 5, and 6 inch",
          "Warranty": "3 Years"
        }
      },
      {
        "label": "Plus",
        "price": 17193,
        "image": "assets/img/catalogue/cat-full-cirrus-cirrus-nimbo-plus.webp",
        "summary": "Natural rubberised coir Cirrus mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 5-year Cirrus warranty.",
        "specs": {
          "Construction": "Rubberised Coir",
          "Comfort": "Firm",
          "Thickness": "5 and 6 inch",
          "Warranty": "5 Years"
        }
      }
    ]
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
    "summary": "Natural rubberised coir Cirrus mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 5-year Cirrus warranty.",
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
    "name": "Cirrus Cloud Plus Regular",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-cirrus-cirrus-cloud-plus-regular.webp",
    "price": 10944,
    "stock": 8,
    "firmness": "medium",
    "type": "coir",
    "summary": "Natural rubberised coir Cirrus mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 3-year Cirrus warranty.",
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
    "summary": "Natural latex Cirrus mattress that feels comfortable and stays naturally cool in Indian summers. Gives soft, bouncy full-body comfort for peaceful sleep every night. Comes with 1-year Cirrus warranty.",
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
    "summary": "Natural latex Cirrus mattress that feels comfortable and stays naturally cool in Indian summers. Gives soft, bouncy full-body comfort for peaceful sleep every night. Comes with 1-year Cirrus warranty.",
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
    "name": "Cirrus Caprina Latex",
    "brand": "Cirrus",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-cirrus-cirrus-caprina-gel-memory-latex.webp",
    "price": 25316,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Natural latex Cirrus mattress that feels comfortable and stays naturally cool in Indian summers. Gives soft, bouncy full-body comfort for peaceful sleep every night. Comes with 2-year Cirrus warranty.",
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
    "id": "cirrus-caprina",
    "cod_enabled": false,
    "variantLabel": "Select Core Type",
    "singleDimension": false,
    "variants": [
      {
        "label": "Gel Memory + Latex",
        "price": 25316,
        "image": "assets/img/catalogue/cat-full-cirrus-cirrus-caprina-gel-memory-latex.webp",
        "summary": "Natural latex Cirrus mattress that feels comfortable and stays naturally cool in Indian summers. Gives soft, bouncy full-body comfort for peaceful sleep every night. Comes with 2-year Cirrus warranty.",
        "specs": {
          "Construction": "Premium Foam / Latex",
          "Comfort": "Medium",
          "Thickness": "5 and 6 inch",
          "Warranty": "Up to 8+2 Years"
        }
      },
      {
        "label": "HR + Latex",
        "price": 36875,
        "image": "assets/img/catalogue/cat-full-cirrus-cirrus-caprina-hr-latex.webp",
        "summary": "Natural latex Cirrus mattress that feels comfortable and stays naturally cool in Indian summers. Gives good back support for peaceful sleep every night. Comes with 2-year Cirrus warranty.",
        "specs": {
          "Construction": "Premium Foam / Latex",
          "Comfort": "Firm",
          "Thickness": "5 and 6 inch",
          "Warranty": "Up to 18+2 Years"
        }
      }
    ]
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
    "summary": "Natural latex Cirrus mattress that feels comfortable and stays naturally cool in Indian summers. Gives soft, bouncy full-body comfort for peaceful sleep every night. Comes with 2-year Cirrus warranty.",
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
    "price": 3370,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Soft foldable mattress that is easy to carry, spread out for guests, and fold away neatly when not in use. Backed by official Cirrus warranty.",
    "specs": {
      "Size": "72 x 36 inch (Single)",
      "Thickness Options": "2, 3, and 4 inch",
      "Type": "3-Fold Travel & Guest Mattress",
      "Brand": "Cirrus (House of Peps)"
    },
    "sizes": [
      "2\" (72x36)",
      "3\" (72x36)",
      "4\" (72x36)"
    ],
    "id": "cirrus-cirrus-tender-plush-foldable-travel-bed",
    "cod_enabled": false,
    "variantLabel": "Select Thickness (72x36)",
    "singleDimension": true,
    "variants": [
      {
        "label": "2\" (72x36)",
        "price": 3370,
        "image": "assets/img/catalogue/cat-full-cirrus-cirrus-tender-plush-foldable-travel-bed.webp",
        "summary": "Soft 2-inch foldable Cirrus travel mattress (72 x 36 inch) that is light to carry, opens in seconds for guests, and folds away neatly.",
        "specs": {
          "Size": "72 x 36 inch",
          "Thickness": "2 inch",
          "Type": "3-Fold Travel Mattress"
        }
      },
      {
        "label": "3\" (72x36)",
        "price": 4493,
        "image": "assets/img/catalogue/cat-full-cirrus-cirrus-tender-plush-foldable-travel-bed.webp",
        "summary": "Comfortable 3-inch foldable Cirrus mattress (72 x 36 inch) with extra cushioning for guests, hostels, and family trips.",
        "specs": {
          "Size": "72 x 36 inch",
          "Thickness": "3 inch",
          "Type": "3-Fold Travel Mattress"
        }
      },
      {
        "label": "4\" (72x36)",
        "price": 5617,
        "image": "assets/img/catalogue/cat-full-cirrus-cirrus-tender-plush-foldable-travel-bed.webp",
        "summary": "Thick 4-inch foldable Cirrus mattress (72 x 36 inch) offering plush bed-like comfort while folding neatly away when not in use.",
        "specs": {
          "Size": "72 x 36 inch",
          "Thickness": "4 inch",
          "Type": "3-Fold Travel Mattress"
        }
      }
    ]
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
    "summary": "Soft memory foam Kurlon mattress that gently takes the shape of your body and eases shoulder and back strain. Comes with 12-year Kurlon warranty.",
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
    "name": "Kurlon Kurlobond",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-kurlobond-essential.webp",
    "price": 0,
    "stock": 8,
    "firmness": "soft",
    "type": "coir",
    "summary": "Soft memory foam Kurlon mattress with firm back support that gently takes the shape of your body and eases shoulder and back strain. Comes with 10-year Kurlon warranty.",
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
    "id": "kurlon-kurlobond",
    "cod_enabled": false,
    "variantLabel": "Select Tier",
    "singleDimension": false,
    "variants": [
      {
        "label": "Essential",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-kurlobond-essential.webp",
        "summary": "Natural rubberised coir Kurlon mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 10-year Kurlon warranty.",
        "specs": {
          "Feel": "Firm",
          "Construction": "Coir",
          "Warranty": "10 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      },
      {
        "label": "Premium",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-kurlobond-premium.webp",
        "summary": "Soft memory foam Kurlon mattress with firm back support that gently takes the shape of your body and eases shoulder and back strain. Comes with 12-year Kurlon warranty.",
        "specs": {
          "Feel": "Medium Soft",
          "Construction": "Coir",
          "Warranty": "12 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      }
    ]
  },
  {
    "name": "Kurlon Klassic",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-klassic-essential.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "coir",
    "summary": "Soft memory foam Kurlon mattress that gently takes the shape of your body and eases shoulder and back strain. Comes with 10-year Kurlon warranty.",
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
    "id": "kurlon-klassic",
    "cod_enabled": false,
    "variantLabel": "Select Tier",
    "singleDimension": false,
    "variants": [
      {
        "label": "Essential",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-klassic-essential.webp",
        "summary": "Natural rubberised coir Kurlon mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 10-year Kurlon warranty.",
        "specs": {
          "Feel": "Firm",
          "Construction": "Coir",
          "Warranty": "10 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      },
      {
        "label": "Premium",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-klassic-premium.webp",
        "summary": "Soft memory foam Kurlon mattress that gently takes the shape of your body and eases shoulder and back strain. Comes with 12-year Kurlon warranty.",
        "specs": {
          "Feel": "Medium Firm",
          "Construction": "Coir",
          "Warranty": "12 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      }
    ]
  },
  {
    "name": "Kurlon Springo",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-springo-pocket.webp",
    "price": 0,
    "stock": 8,
    "firmness": "soft",
    "type": "spring",
    "summary": "Hotel-style pocket spring Kurlon mattress that stops partner movement from disturbing your sleep. Soft, airy, and comfortable all night. Comes with 10-year Kurlon warranty.",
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
    "id": "kurlon-springo",
    "cod_enabled": false,
    "variantLabel": "Select Spring Type",
    "singleDimension": false,
    "variants": [
      {
        "label": "Pocket Spring",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-springo-pocket.webp",
        "summary": "Hotel-style pocket spring Kurlon mattress that stops partner movement from disturbing your sleep. Soft, airy, and comfortable all night. Comes with 10-year Kurlon warranty.",
        "specs": {
          "Feel": "Medium Soft",
          "Construction": "Spring",
          "Warranty": "10 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      },
      {
        "label": "Bonnell Spring",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-springo-bonnell.webp",
        "summary": "Bouncy spring Kurlon mattress that stays airy and gives comfortable full-body support for everyday family sleep. Comes with 10-year Kurlon warranty.",
        "specs": {
          "Feel": "Medium Soft",
          "Construction": "Spring",
          "Warranty": "10 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      }
    ]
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
    "summary": "Natural rubberised coir Kurlon mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 12-year Kurlon warranty.",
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
    "summary": "Firm back-support Kurlon mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 10-year Kurlon warranty.",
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
    "summary": "Natural rubberised coir Kurlon mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 10-year Kurlon warranty.",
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
    "name": "Kurlon Pure Coir & KurloCoir",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-pure-coir-essential.webp",
    "price": 0,
    "stock": 8,
    "firmness": "firm",
    "type": "coir",
    "summary": "Natural rubberised coir Kurlon mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 10-year Kurlon warranty.",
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
    "id": "kurlon-pure-coir",
    "cod_enabled": false,
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Essential",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-pure-coir-essential.webp",
        "summary": "Natural rubberised coir Kurlon mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 10-year Kurlon warranty.",
        "specs": {
          "Feel": "Firm",
          "Construction": "Coir",
          "Warranty": "10 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      },
      {
        "label": "Premium",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-pure-coir-premium.webp",
        "summary": "Natural rubberised coir Kurlon mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 10-year Kurlon warranty.",
        "specs": {
          "Feel": "Firm",
          "Construction": "Coir",
          "Warranty": "10 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      },
      {
        "label": "KurloCoir Essential",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-pure-coir-essential.webp",
        "summary": "Natural rubberised coir Kurlon mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 2-year Kurlon warranty.",
        "specs": {
          "Feel": "Medium Firm",
          "Construction": "Coir",
          "Warranty": "2 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      }
    ]
  },
  {
    "name": "Kurlon Easy Series",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-easy-plus-essential.webp",
    "price": 0,
    "stock": 8,
    "firmness": "soft",
    "type": "foam",
    "summary": "Firm back-support Kurlon mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 5-year Kurlon warranty.",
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
    "id": "kurlon-easy-plus",
    "cod_enabled": false,
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Essential",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-easy-plus-essential.webp",
        "summary": "Firm back-support Kurlon mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 5-year Kurlon warranty.",
        "specs": {
          "Feel": "Medium Firm",
          "Construction": "Foam",
          "Warranty": "5 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      },
      {
        "label": "Premium",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-easy-plus-premium.webp",
        "summary": "Firm back-support Kurlon mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 10-year Kurlon warranty.",
        "specs": {
          "Feel": "Medium Soft",
          "Construction": "Foam",
          "Warranty": "10 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      },
      {
        "label": "Easy Star",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-easy-plus-essential.webp",
        "summary": "Firm back-support Kurlon mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 5-year Kurlon warranty.",
        "specs": {
          "Feel": "Medium Firm",
          "Construction": "Foam",
          "Warranty": "5 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      }
    ]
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
    "summary": "Natural rubberised coir Kurlon mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 2-year Kurlon warranty.",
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
    "name": "Kurlon Ortho & Dual Plus",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-ortho-plus.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Firm back-support Kurlon mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 10-year Kurlon warranty.",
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
    "id": "kurlon-ortho-plus",
    "cod_enabled": false,
    "variantLabel": "Select Model",
    "singleDimension": false,
    "variants": [
      {
        "label": "Standard",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-ortho-plus.webp",
        "summary": "Firm back-support Kurlon mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 10-year Kurlon warranty.",
        "specs": {
          "Feel": "Medium Firm",
          "Construction": "Foam",
          "Warranty": "10 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      },
      {
        "label": "Natural Grid",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-ortho-plus-natural-grid.webp",
        "summary": "Bouncy spring Kurlon mattress that stays airy and gives comfortable full-body support for everyday family sleep. Comes with 10-year Kurlon warranty.",
        "specs": {
          "Feel": "Firm",
          "Construction": "Spring",
          "Warranty": "10 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      },
      {
        "label": "Spring",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-ortho-plus-spring.webp",
        "summary": "Hotel-style pocket spring Kurlon mattress that stops partner movement from disturbing your sleep. Soft, airy, and comfortable all night. Comes with 10-year Kurlon warranty.",
        "specs": {
          "Feel": "Medium Firm",
          "Construction": "Spring",
          "Warranty": "10 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      },
      {
        "label": "Latex",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-ortho-plus-latex.webp",
        "summary": "Natural latex Kurlon mattress that feels comfortable and stays naturally cool in Indian summers. Gives good back support for peaceful sleep every night. Comes with 10-year Kurlon warranty.",
        "specs": {
          "Feel": "medium firm",
          "Construction": "Foam",
          "Warranty": "10 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      },
      {
        "label": "Dual Plus",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-ortho-plus.webp",
        "summary": "Two-in-one usable Kurlon mattress with a firm side and a softer side. Flip it anytime to match the comfort you like. Comes with 10-year Kurlon warranty.",
        "specs": {
          "Feel": "Medium Firm",
          "Construction": "Foam",
          "Warranty": "10 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      },
      {
        "label": "Ortho Comfort",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-ortho-plus.webp",
        "summary": "Firm back-support Kurlon mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 5-year Kurlon warranty.",
        "specs": {
          "Feel": "Medium Firm",
          "Construction": "Foam",
          "Warranty": "5 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      }
    ]
  },
  {
    "name": "Kurlon Roll Pack Mattress",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-orthopedic-roll-pack.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Easy-to-carry roll-packed Kurlon mattress for firm back support. Just unroll at home for fresh, comfortable daily sleep. Comes with 10-year Kurlon warranty.",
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
    "cod_enabled": false,
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Orthopedic Roll Pack",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-orthopedic-roll-pack.webp",
        "summary": "Easy-to-carry roll-packed Kurlon mattress for firm back support. Just unroll at home for fresh, comfortable daily sleep. Comes with 10-year Kurlon warranty.",
        "specs": {
          "Feel": "medium firm",
          "Construction": "Foam",
          "Warranty": "10 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      },
      {
        "label": "Dual Comfort Roll Pack",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-orthopedic-roll-pack.webp",
        "summary": "Easy-to-carry roll-packed Kurlon mattress with two comfort sides (soft and firm). Just unroll at home for fresh, comfortable daily sleep. Comes with 5-year Kurlon warranty.",
        "specs": {
          "Feel": "Medium Firm",
          "Construction": "Foam",
          "Warranty": "5 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      }
    ]
  },
  {
    "name": "Waldorf",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-waldorf.webp",
    "price": 0,
    "stock": 6,
    "summary": "Modern Godrej Interio modular wardrobe with organised hanging space, shelves, drawers, and clean finishes for tidy bedroom storage.",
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
    "summary": "Modern Godrej Interio modular wardrobe with organised hanging space, shelves, drawers, and clean finishes for tidy bedroom storage.",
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
    "name": "Grande Advance Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-grande-advance-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "Strong solid wood Godrej Interio bed with rich natural wood grain and a comfortable headboard built to last for years.",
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
    "summary": "Strong, lightweight metal-frame Godrej Interio bed that is easy to maintain and built for long-lasting daily bedroom use.",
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
    "name": "Arcadia Bed Set",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-arcadia-bed-set.webp",
    "price": 0,
    "stock": 6,
    "summary": "Matching Godrej Interio bedroom set with spacious storage underneath with a neat headboard and strong build for a complete, well-coordinated bedroom.",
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
    "summary": "Matching Godrej Interio bedroom set with spacious storage underneath with a neat headboard and strong build for a complete, well-coordinated bedroom.",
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
    "name": "Utopia Bed Set",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-utopia-bed-set.webp",
    "price": 0,
    "stock": 6,
    "summary": "Strong solid wood Godrej Interio bed with rich natural wood grain and a comfortable headboard built to last for years.",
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
    "summary": "Strong solid wood Godrej Interio bed with spacious under-bed storage with rich natural wood grain and a comfortable headboard built to last for years.",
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
    "summary": "Matching Godrej Interio bedroom set with a neat headboard and strong build for a complete, well-coordinated bedroom.",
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
    "summary": "Matching Godrej Interio bedroom set with a neat headboard and strong build for a complete, well-coordinated bedroom.",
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
    "summary": "Sturdy Godrej Interio bed with easy-to-use under-bed storage for blankets and pillows and a comfortable cushioned headboard.",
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
    "summary": "Sturdy Godrej Interio bed with easy-to-use under-bed storage for blankets and pillows and a comfortable cushioned headboard.",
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
    "summary": "Sturdy Godrej Interio bed with easy-to-use under-bed storage for blankets and pillows and a neat headboard.",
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
    "summary": "Strong, lightweight metal-frame Godrej Interio bed that is easy to maintain and built for long-lasting daily bedroom use.",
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
    "summary": "Sturdy modern Godrej Interio bed with a neat headboard, clean finish, and strong frame built for comfortable everyday sleep.",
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
    "summary": "Sturdy modern Godrej Interio bed with a neat headboard, clean finish, and strong frame built for comfortable everyday sleep.",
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
    "summary": "Strong solid wood Godrej Interio bed with rich natural wood grain and a comfortable headboard built to last for years.",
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
    "summary": "Sturdy Godrej Interio bed with easy-to-use under-bed storage for blankets and pillows and a neat headboard.",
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
    "summary": "Comfortable Godrej Interio bed with a soft cushioned headboard for relaxing or reading in bed, built on a strong, lasting frame.",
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
    "summary": "Sturdy Godrej Interio bed with easy-to-use under-bed storage for blankets and pillows and a neat headboard.",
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
    "summary": "Sturdy modern Godrej Interio bed with a neat headboard, clean finish, and strong frame built for comfortable everyday sleep.",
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
    "summary": "Sturdy modern Godrej Interio bed with a neat headboard, clean finish, and strong frame built for comfortable everyday sleep.",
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
    "summary": "Sturdy modern Godrej Interio bed with a neat headboard, clean finish, and strong frame built for comfortable everyday sleep.",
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
    "summary": "Sturdy Godrej Interio bed with easy-to-use under-bed storage for blankets and pillows and a neat headboard.",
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
    "summary": "Strong, lightweight metal-frame Godrej Interio bed that is easy to maintain and built for long-lasting daily bedroom use.",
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
    "summary": "Modern Godrej Interio bed with built-in wireless charging side ledges and handy under-bed storage for a clutter-free bedroom.",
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
    "summary": "Sturdy modern Godrej Interio bed with a neat headboard, clean finish, and strong frame built for comfortable everyday sleep.",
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
    "summary": "Comfortable Godrej Interio bed with a soft cushioned headboard for relaxing or reading in bed, built on a strong, lasting frame.",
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
    "summary": "Sturdy Godrej Interio bed with easy-to-use under-bed storage for blankets and pillows and a comfortable cushioned headboard.",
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
    "summary": "Soft cushioned-headboard bed with raised floating clearance underneath so sweeping and mopping the floor is effortless.",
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
    "name": "Summit Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-summit-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "Sturdy Godrej Interio bed with easy-to-use under-bed storage for blankets and pillows and a comfortable cushioned headboard.",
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
    "summary": "Sturdy Godrej Interio bed with easy-to-use under-bed storage for blankets and pillows and a comfortable cushioned headboard.",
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
    "summary": "Sturdy Godrej Interio bed with easy-to-use under-bed storage for blankets and pillows and a comfortable cushioned headboard.",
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
    "name": "Electra NX Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-electra-nx-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "Sturdy Godrej Interio bed with easy-to-use under-bed storage for blankets and pillows and a comfortable cushioned headboard.",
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
    "summary": "Sturdy Godrej Interio bed with easy-to-use under-bed storage for blankets and pillows and a comfortable cushioned headboard.",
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
    "summary": "Sturdy Godrej Interio bed with easy-to-use under-bed storage for blankets and pillows and a comfortable cushioned headboard.",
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
    "summary": "Sturdy Godrej Interio bed with easy-to-use under-bed storage for blankets and pillows and a comfortable cushioned headboard.",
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
    "summary": "Sturdy Godrej Interio bed with easy-to-use under-bed storage for blankets and pillows and a neat headboard.",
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
    "summary": "Comfortable Godrej Interio bed with a soft cushioned headboard for relaxing or reading in bed, built on a strong, lasting frame.",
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
    "summary": "Sturdy modern Godrej Interio bed with a neat headboard, clean finish, and strong frame built for comfortable everyday sleep.",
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
    "summary": "Sturdy Godrej Interio bed with easy-to-use under-bed storage for blankets and pillows and a neat headboard.",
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
    "summary": "Comfortable Godrej Interio bed with a soft cushioned headboard for relaxing or reading in bed, built on a strong, lasting frame.",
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
    "summary": "Sturdy modern Godrej Interio bed with a neat headboard, clean finish, and strong frame built for comfortable everyday sleep.",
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
    "summary": "Sturdy modern Godrej Interio bed with a neat headboard, clean finish, and strong frame built for comfortable everyday sleep.",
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
    "summary": "Strong, lightweight metal-frame Godrej Interio bed that is easy to maintain and built for long-lasting daily bedroom use.",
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
    "summary": "Strong, lightweight metal-frame Godrej Interio bed that is easy to maintain and built for long-lasting daily bedroom use.",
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
    "summary": "Strong, lightweight metal-frame Godrej Interio bed that is easy to maintain and built for long-lasting daily bedroom use.",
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
    "summary": "Classic multi-purpose wooden diwan cot that works as a sofa by day and a comfortable bed for guests at night.",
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
    "name": "Orlando Plus Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-orlando-plus-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Premium pure leather Godrej Interio sofa on a strong solid wood frame with rich cushioning for classic living-room comfort.",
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
    "summary": "Premium pure leather Godrej Interio sofa on a strong solid wood frame with rich cushioning for classic living-room comfort.",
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
    "name": "Fluffy Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-fluffy-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Extra-soft Godrej Interio living-room sofa with deep cushions and tall back support, ideal for relaxed family seating and guests.",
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
    "summary": "Strong solid wood Godrej Interio sofa with soft cushions, padded armrests, and easy-to-clean fabric for daily family seating.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "name": "Chubby Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-chubby-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Extra-soft Godrej Interio living-room sofa with deep cushions and tall back support, ideal for relaxed family seating and guests.",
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
    "summary": "Strong solid wood Godrej Interio sofa with soft cushions, padded armrests, and easy-to-clean fabric for daily family seating.",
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
    "summary": "Strong solid wood Godrej Interio sofa with soft cushions, padded armrests, and easy-to-clean fabric for daily family seating.",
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
    "name": "Encardo Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-encardo-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Premium pure leather Godrej Interio sofa on a strong solid wood frame with rich cushioning for classic living-room comfort.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Strong solid wood Godrej Interio sofa with soft cushions, padded armrests, and easy-to-clean fabric for daily family seating.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Strong solid wood Godrej Interio sofa with soft cushions, padded armrests, and easy-to-clean fabric for daily family seating.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Strong solid wood Godrej Interio sofa with soft cushions, padded armrests, and easy-to-clean fabric for daily family seating.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "name": "Indulge Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-indulge-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "name": "Luster Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-luster-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Relaxing Godrej Interio recliner with soft back and footrest support. Ideal for watching TV and resting after a long day.",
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
    "summary": "Relaxing Godrej Interio recliner with soft back and footrest support. Ideal for watching TV and resting after a long day.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Comfortable Godrej Interio living-room sofa with soft cushions, sturdy frame, and easy-to-maintain fabric for everyday family use.",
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
    "summary": "Relaxing Godrej Interio recliner with soft back and footrest support. Ideal for watching TV and resting after a long day.",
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
    "summary": "Relaxing Godrej Interio recliner with soft back and footrest support. Ideal for watching TV and resting after a long day.",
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
    "summary": "Relaxing Godrej Interio recliner with soft back and footrest support. Ideal for watching TV and resting after a long day.",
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
    "name": "Nurest Seating",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-nurest-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Premium pure leather Godrej Interio sofa on a strong solid wood frame with rich cushioning for classic living-room comfort.",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Nurest Sofa",
      "Nurest Rocker"
    ],
    "id": "godrej-interio-nurest-sofa",
    "cod_enabled": false,
    "variantLabel": "Select Variant",
    "singleDimension": true,
    "variants": [
      {
        "label": "Nurest Sofa",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-nurest-sofa.webp",
        "summary": "Premium pure leather Godrej Interio sofa on a strong solid wood frame with rich cushioning for classic living-room comfort.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Nurest Rocker",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-nurest-rocker.webp",
        "summary": "Comfortable Godrej Interio rocking chair with soft cushions and gentle rocking motion for peaceful living-room relaxation.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      }
    ]
  },
  {
    "name": "Glide Sofa",
    "brand": "Godrej Interio",
    "category": "sofas",
    "image": "assets/img/catalogue/cat-full-gi-glide-sofa.webp",
    "price": 0,
    "stock": 6,
    "summary": "Relaxing Godrej Interio recliner with soft back and footrest support. Ideal for watching TV and resting after a long day.",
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
    "summary": "Relaxing Godrej Interio recliner with soft back and footrest support. Ideal for watching TV and resting after a long day.",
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
    "summary": "Compact Godrej Interio table that works neatly as a small work desk or side table in living rooms and bedrooms.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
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
    "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "name": "Jaxon Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-jaxon-compact-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Compact",
      "Standard",
      "Large"
    ],
    "id": "godrej-interio-jaxon-coffee-table",
    "cod_enabled": false,
    "variantLabel": "Select Size",
    "singleDimension": true,
    "variants": [
      {
        "label": "Compact",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-jaxon-compact-coffee-table.webp",
        "summary": "Compact Godrej Interio coffee table designed to fit easily in cosy living rooms with neat space for tea, snacks, and remotes.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Standard",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-jaxon-coffee-table.webp",
        "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Large",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-jaxon-large-coffee-table.webp",
        "summary": "Spacious Godrej Interio centre coffee table with a strong top and handy space for serving tea, snacks, and magazines to guests.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      }
    ]
  },
  {
    "name": "Milee Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-milee-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard",
      "Coffee & Dining"
    ],
    "id": "godrej-interio-milee-coffee-table",
    "cod_enabled": false,
    "variantLabel": "Select Variant",
    "singleDimension": true,
    "variants": [
      {
        "label": "Standard",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-milee-coffee-table.webp",
        "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Coffee & Dining",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-milee-coffee-dining-coffee-table.webp",
        "summary": "Smart Godrej Interio lift-top coffee table that doubles as a handy dining or laptop table right in front of your sofa.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      }
    ]
  },
  {
    "name": "Axil Coffee Table",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-axil-coffee-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "summary": "Sturdy Godrej Interio centre coffee table with a clean finish for serving tea, snacks, and keeping living-room essentials handy.",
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
    "name": "Opulent V2 Display Unit",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-opulent-v2-display-unit.webp",
    "price": 0,
    "stock": 6,
    "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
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
    "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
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
    "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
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
    "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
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
    "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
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
    "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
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
    "name": "Display Expo Unit",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-display-expo-small.webp",
    "price": 0,
    "stock": 6,
    "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Small",
      "Large"
    ],
    "id": "godrej-interio-display-expo",
    "cod_enabled": false,
    "variantLabel": "Select Size",
    "singleDimension": true,
    "variants": [
      {
        "label": "Small",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-display-expo-small.webp",
        "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Large",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-display-expo-large.webp",
        "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      }
    ]
  },
  {
    "name": "Display Media Unit",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-display-media-unit-1.webp",
    "price": 0,
    "stock": 6,
    "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Unit 1",
      "Unit 2"
    ],
    "id": "godrej-interio-display-media-unit",
    "cod_enabled": false,
    "variantLabel": "Select Variant",
    "singleDimension": true,
    "variants": [
      {
        "label": "Unit 1",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-display-media-unit-1.webp",
        "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Unit 2",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-display-media-unit-2.webp",
        "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      }
    ]
  },
  {
    "name": "Sienna Display Unit",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-sienna-display-unit.webp",
    "price": 0,
    "stock": 6,
    "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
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
    "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard",
      "Series Set"
    ],
    "id": "godrej-interio-alessa-display-unit",
    "cod_enabled": false,
    "variantLabel": "Select Variant",
    "singleDimension": true,
    "variants": [
      {
        "label": "Standard",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-alessa-display-unit.webp",
        "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Series Set",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-alessa-series-display-unit.webp",
        "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      }
    ]
  },
  {
    "name": "Osiris Display Unit",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-osiris-display-unit.webp",
    "price": 0,
    "stock": 6,
    "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
    "specs": {
      "Collection": "Godrej Interio Living Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard",
      "Series Set"
    ],
    "id": "godrej-interio-osiris-display-unit",
    "cod_enabled": false,
    "variantLabel": "Select Variant",
    "singleDimension": true,
    "variants": [
      {
        "label": "Standard",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-osiris-display-unit.webp",
        "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Series Set",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-osiris-series-display-unit.webp",
        "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      }
    ]
  },
  {
    "name": "Senate Display Unit",
    "brand": "Godrej Interio",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-full-gi-senate-display-unit.webp",
    "price": 0,
    "stock": 6,
    "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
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
    "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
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
    "summary": "Neat Godrej Interio TV and display unit with shelves and closed cabinets to keep your TV, set-top box, books, and decor organised.",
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
    "name": "Wardrobe H1",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-wardrobe-h1.webp",
    "price": 0,
    "stock": 6,
    "summary": "Strong Godrej steel wardrobe with spacious shelves, hanging rod, and secure lock to keep family clothes and valuables neatly organised.",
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
    "name": "Aceline Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-aceline-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "Strong Godrej steel wardrobe with spacious shelves, hanging rod, and secure lock to keep family clothes and valuables neatly organised.",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard",
      "Premium",
      "Digital Printed"
    ],
    "id": "godrej-interio-aceline-wardrobe",
    "cod_enabled": false,
    "variantLabel": "Select Edition",
    "singleDimension": true,
    "variants": [
      {
        "label": "Standard",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-aceline-wardrobe.webp",
        "summary": "Strong Godrej steel wardrobe with spacious shelves, hanging rod, and secure lock to keep family clothes and valuables neatly organised.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Premium",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-aceline-premium-wardrobe.webp",
        "summary": "Strong Godrej steel wardrobe with spacious shelves, hanging rod, and secure lock to keep family clothes and valuables neatly organised.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Digital Printed",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-digital-printed-range-aceline-wardrobe.webp",
        "summary": "Strong Godrej steel wardrobe with decorative printed doors, spacious shelves, and secure locking to brighten up your bedroom.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      }
    ]
  },
  {
    "name": "Neolite Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-neolite-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "Strong Godrej steel wardrobe with spacious shelves, hanging rod, and secure lock to keep family clothes and valuables neatly organised.",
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
    "summary": "Classic heavy-duty Godrej steel almirah built to hold heavy clothes and sarees easily, with a secure inside key locker.",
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
    "summary": "Strong Godrej steel wardrobe with spacious shelves, hanging rod, and secure lock to keep family clothes and valuables neatly organised.",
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
    "name": "Orane Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-orane-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "Strong Godrej steel wardrobe with spacious shelves, hanging rod, and secure lock to keep family clothes and valuables neatly organised.",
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
    "summary": "Modern Godrej Interio modular wardrobe with organised hanging space, shelves, drawers, and clean finishes for tidy bedroom storage.",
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
    "summary": "Safe, colourful kids wardrobe by Godrej Interio with easy-to-reach shelves for school uniforms, toys, and books.",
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
    "summary": "Space-saving sliding-door Godrej wardrobe with neat shelves and drawers. Doors slide smoothly without needing extra room to open.",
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
    "name": "Slimline Steel Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-slimline-2sh.webp",
    "price": 0,
    "stock": 6,
    "summary": "Strong Godrej steel wardrobe with spacious shelves, hanging rod, and secure lock to keep family clothes and valuables neatly organised.",
    "specs": {
      "Collection": "Godrej Interio Home Storage Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "2SH (2-Door)",
      "4SH (4-Shelf)",
      "Blend",
      "Dual",
      "Minor 2S",
      "XL 2-Door",
      "Digital Printed",
      "With Dresser"
    ],
    "id": "godrej-interio-slimline-wardrobe",
    "cod_enabled": false,
    "variantLabel": "Select Configuration",
    "singleDimension": true,
    "variants": [
      {
        "label": "2SH (2-Door)",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-2sh.webp",
        "summary": "Strong Godrej steel wardrobe with spacious shelves, hanging rod, and secure lock to keep family clothes and valuables neatly organised.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "4SH (4-Shelf)",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-4sh.webp",
        "summary": "Strong Godrej steel wardrobe with spacious shelves, hanging rod, and secure lock to keep family clothes and valuables neatly organised.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Blend",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-blend.webp",
        "summary": "Strong Godrej steel wardrobe with a full-length outside mirror, spacious hanging area, shelves, and a secure inside locker.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Dual",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-dual.webp",
        "summary": "Strong Godrej steel wardrobe with a full-length outside mirror, spacious hanging area, shelves, and a secure inside locker.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Minor 2S",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-minor-2s.webp",
        "summary": "Strong Godrej steel wardrobe with spacious shelves, hanging rod, and secure lock to keep family clothes and valuables neatly organised.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "XL 2-Door",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-xl-2-door.webp",
        "summary": "Strong Godrej steel wardrobe with spacious shelves, hanging rod, and secure lock to keep family clothes and valuables neatly organised.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Digital Printed",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-digital-printed-range-slimline.webp",
        "summary": "Strong Godrej steel wardrobe with decorative printed doors, spacious shelves, and secure locking to brighten up your bedroom.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "With Dresser",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-dresser.webp",
        "summary": "Strong Godrej steel wardrobe with a full-length outside mirror, spacious hanging area, shelves, and a secure inside locker.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      }
    ]
  },
  {
    "name": "Slideo Wardrobe",
    "brand": "Godrej Interio",
    "category": "storage",
    "image": "assets/img/catalogue/cat-full-gi-slideo-wardrobe.webp",
    "price": 0,
    "stock": 6,
    "summary": "Space-saving sliding-door Godrej wardrobe with neat shelves and drawers. Doors slide smoothly without needing extra room to open.",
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
    "name": "Looper Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-looper-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Round Godrej Interio dining table that saves space and makes family conversations comfortable during everyday meals.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "name": "Trento 46 Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-trento-46-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "name": "Lyon Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-lyon-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "name": "Atlanta Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-atlanta-excel-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Atlanta Excel",
      "Atlanta Plus"
    ],
    "id": "godrej-interio-atlanta-dining-table",
    "cod_enabled": false,
    "variantLabel": "Select Variant",
    "singleDimension": true,
    "variants": [
      {
        "label": "Atlanta Excel",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-atlanta-excel-dining-table.webp",
        "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
        "specs": {
          "Collection": "Godrej Interio Dining Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Atlanta Plus",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-atlanta-plus-dining-table.webp",
        "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
        "specs": {
          "Collection": "Godrej Interio Dining Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      }
    ]
  },
  {
    "name": "Cilantro Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-cilantro-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Warm solid wood Godrej Interio dining table with natural wood grain and a strong base built for daily family dining.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "name": "Onyx Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-onyx-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Warm solid wood Godrej Interio dining table with natural wood grain and a strong base built for daily family dining.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Elegant spacious Godrej Interio marble-top dining table with rounded child-safe corners and a strong base for family meals.",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard",
      "Franky 24"
    ],
    "id": "godrej-interio-franky-dining-table",
    "cod_enabled": false,
    "variantLabel": "Select Variant",
    "singleDimension": true,
    "variants": [
      {
        "label": "Standard",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-franky-dining-table.webp",
        "summary": "Elegant spacious Godrej Interio marble-top dining table with rounded child-safe corners and a strong base for family meals.",
        "specs": {
          "Collection": "Godrej Interio Dining Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Franky 24",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-franky-24-dining-table.webp",
        "summary": "Smart extendable Godrej Interio dining table with a glossy tempered glass top that easily expands from a 4-seater to a 6-seater when guests visit.",
        "specs": {
          "Collection": "Godrej Interio Dining Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      }
    ]
  },
  {
    "name": "Upmods Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-upmods-dining-balance-style-with-functionality.webp",
    "price": 0,
    "stock": 6,
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
    "specs": {
      "Collection": "Godrej Interio Dining Room Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Rectangular",
      "Circular"
    ],
    "id": "godrej-interio-aclectic-dining-table",
    "cod_enabled": false,
    "variantLabel": "Select Shape",
    "singleDimension": true,
    "variants": [
      {
        "label": "Rectangular",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-aclectic-dining-table.webp",
        "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
        "specs": {
          "Collection": "Godrej Interio Dining Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Circular",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-aclectic-circular-dining-table.webp",
        "summary": "Round Godrej Interio dining table that saves space and makes family conversations comfortable during everyday meals.",
        "specs": {
          "Collection": "Godrej Interio Dining Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      }
    ]
  },
  {
    "name": "Pedestal Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-pedestal-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "name": "Aspen Dining Table",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-aspen-dining-table.webp",
    "price": 0,
    "stock": 6,
    "summary": "Elegant spacious Godrej Interio marble-top dining table with rounded child-safe corners and a strong base for family meals.",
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
    "summary": "Sturdy, easy-to-clean Godrej Interio dining table built for comfortable everyday family meals and hosting guests.",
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
    "summary": "Comfortable Godrej Interio dining chair with good back support and a sturdy frame made for everyday family meals.",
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
    "summary": "Comfortable Godrej Interio dining chair with good back support and a sturdy frame made for everyday family meals.",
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
    "summary": "Comfortable Godrej Interio dining chair with good back support and a sturdy frame made for everyday family meals.",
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
    "summary": "Comfortable Godrej Interio dining chair with good back support and a sturdy frame made for everyday family meals.",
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
    "summary": "Tidy entryway Godrej Interio shoe cabinet that stores family footwear neatly out of sight and keeps your doorway clean and organised.",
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
    "summary": "Tidy entryway Godrej Interio shoe cabinet that stores family footwear neatly out of sight and keeps your doorway clean and organised.",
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
    "name": "Godrej Steel Shoe Cabinet",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-shoe-cabinet-202m-advance.webp",
    "price": 0,
    "stock": 6,
    "summary": "Tidy entryway Godrej Interio shoe cabinet that stores family footwear neatly out of sight and keeps your doorway clean and organised.",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "202M Advance",
      "203M"
    ],
    "id": "godrej-interio-shoe-cabinet-200m",
    "cod_enabled": false,
    "variantLabel": "Select Model",
    "singleDimension": true,
    "variants": [
      {
        "label": "202M Advance",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-shoe-cabinet-202m-advance.webp",
        "summary": "Tidy entryway Godrej Interio shoe cabinet that stores family footwear neatly out of sight and keeps your doorway clean and organised.",
        "specs": {
          "Collection": "Godrej Interio Occasional & Office Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "203M",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-shoe-cabinet-203m.webp",
        "summary": "Tidy entryway Godrej Interio shoe cabinet that stores family footwear neatly out of sight and keeps your doorway clean and organised.",
        "specs": {
          "Collection": "Godrej Interio Occasional & Office Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      }
    ]
  },
  {
    "name": "Cinq Shoe Cabinet",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-cinq-shoe-cabinet.webp",
    "price": 0,
    "stock": 6,
    "summary": "Tidy entryway Godrej Interio shoe cabinet that stores family footwear neatly out of sight and keeps your doorway clean and organised.",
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
    "summary": "Tidy entryway Godrej Interio shoe cabinet that stores family footwear neatly out of sight and keeps your doorway clean and organised.",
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
    "summary": "Compact, sturdy Godrej Interio study and work-from-home table with a smooth durable top and plenty of legroom for daily work or study.",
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
    "summary": "Compact, sturdy Godrej Interio study and work-from-home table with a smooth durable top and plenty of legroom for daily work or study.",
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
    "summary": "Sturdy Godrej Interio gaming and computer desk with generous tabletop space for monitors, keyboard, and neat cable management.",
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
    "summary": "Comfortable Godrej Interio office and study chair with good lower-back support, height adjustment, and smooth rolling wheels for long work hours.",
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
    "summary": "Compact cushioned swivel stool that moves easily around your study or living room for handy extra seating.",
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
    "summary": "Stylish single-seater Godrej Interio accent chair with soft cushioning. Great for living-room corners, bedrooms, or reading nooks.",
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
    "summary": "Stylish single-seater Godrej Interio accent chair with soft cushioning. Great for living-room corners, bedrooms, or reading nooks.",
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
    "summary": "Stylish single-seater Godrej Interio accent chair with soft cushioning. Great for living-room corners, bedrooms, or reading nooks.",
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
    "summary": "Stylish single-seater Godrej Interio accent chair with soft cushioning. Great for living-room corners, bedrooms, or reading nooks.",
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
    "summary": "Stylish single-seater Godrej Interio accent chair with soft cushioning. Great for living-room corners, bedrooms, or reading nooks.",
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
    "summary": "Stylish single-seater Godrej Interio accent chair with soft cushioning. Great for living-room corners, bedrooms, or reading nooks.",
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
    "summary": "Stylish single-seater Godrej Interio accent chair with soft cushioning. Great for living-room corners, bedrooms, or reading nooks.",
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
    "summary": "Stylish single-seater Godrej Interio accent chair with soft cushioning. Great for living-room corners, bedrooms, or reading nooks.",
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
    "summary": "Stylish single-seater Godrej Interio accent chair with soft cushioning. Great for living-room corners, bedrooms, or reading nooks.",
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
    "summary": "Stylish single-seater Godrej Interio accent chair with soft cushioning. Great for living-room corners, bedrooms, or reading nooks.",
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
    "summary": "Stylish single-seater Godrej Interio accent chair with soft cushioning. Great for living-room corners, bedrooms, or reading nooks.",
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
    "summary": "Comfortable Godrej Interio office and study chair with good lower-back support, height adjustment, and smooth rolling wheels for long work hours.",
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
    "name": "Tufty Chair",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-tufty-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "Comfortable Godrej Interio office and study chair with good lower-back support, height adjustment, and smooth rolling wheels for long work hours.",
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
    "summary": "Comfortable Godrej Interio office and study chair with good lower-back support, height adjustment, and smooth rolling wheels for long work hours.",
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
    "summary": "Comfortable Godrej Interio office and study chair with good lower-back support, height adjustment, and smooth rolling wheels for long work hours.",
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
    "summary": "Comfortable Godrej Interio office and study chair with good lower-back support, height adjustment, and smooth rolling wheels for long work hours.",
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
    "name": "Companion Advance Work Chair",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-companion-c2-advance-work-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "Comfortable Godrej Interio office and study chair with good lower-back support, height adjustment, and smooth rolling wheels for long work hours.",
    "specs": {
      "Collection": "Godrej Interio Occasional & Office Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "C2 Advance",
      "C9 Advance",
      "C10 Advance",
      "C11 Advance",
      "C13"
    ],
    "id": "godrej-interio-companion-work-chair",
    "cod_enabled": false,
    "variantLabel": "Select Model",
    "singleDimension": true,
    "variants": [
      {
        "label": "C2 Advance",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-companion-c2-advance-work-chair.webp",
        "summary": "Comfortable Godrej Interio office and study chair with good lower-back support, height adjustment, and smooth rolling wheels for long work hours.",
        "specs": {
          "Collection": "Godrej Interio Occasional & Office Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "C9 Advance",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-companion-c9-advance-work-chair.webp",
        "summary": "Comfortable Godrej Interio office and study chair with good lower-back support, height adjustment, and smooth rolling wheels for long work hours.",
        "specs": {
          "Collection": "Godrej Interio Occasional & Office Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "C10 Advance",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-companion-c10-advance-work-chair.webp",
        "summary": "Comfortable Godrej Interio office and study chair with good lower-back support, height adjustment, and smooth rolling wheels for long work hours.",
        "specs": {
          "Collection": "Godrej Interio Occasional & Office Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "C11 Advance",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-companion-c11-advance-work-chair.webp",
        "summary": "Comfortable Godrej Interio office and study chair with good lower-back support, height adjustment, and smooth rolling wheels for long work hours.",
        "specs": {
          "Collection": "Godrej Interio Occasional & Office Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "C13",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-companion-c13-work-chair.webp",
        "summary": "Comfortable Godrej Interio office and study chair with good lower-back support, height adjustment, and smooth rolling wheels for long work hours.",
        "specs": {
          "Collection": "Godrej Interio Occasional & Office Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      }
    ]
  },
  {
    "name": "Buddy Work Chair",
    "brand": "Godrej Interio",
    "category": "office",
    "image": "assets/img/catalogue/cat-full-gi-buddy-work-chair.webp",
    "price": 0,
    "stock": 6,
    "summary": "Comfortable Godrej Interio office and study chair with good lower-back support, height adjustment, and smooth rolling wheels for long work hours.",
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
    "summary": "Comfortable Godrej Interio office and study chair with good lower-back support, height adjustment, and smooth rolling wheels for long work hours.",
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
    "summary": "Two-in-one usable Godrej Interio mattress with a firm side and a softer side. Flip it anytime to match the comfort you like. Comes with 3-year Godrej Interio warranty.",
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
    "summary": "Comfortable Godrej Interio mattress with balanced body support and soft breathable fabric for peaceful sleep every night. Comes with 3-year Godrej Interio warranty.",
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
    "name": "Spinefine Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-spinefine-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Soft memory foam Godrej Interio mattress with firm back support that gently takes the shape of your body and eases shoulder and back strain. Comes with 5-year Godrej Interio warranty.",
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
    "name": "Ultima Plus Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-ultima-plus-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Soft memory foam Godrej Interio mattress that gently takes the shape of your body and eases shoulder and back strain. Comes with 7-year Godrej Interio warranty.",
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
    "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 5-year Godrej Interio warranty.",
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
    "summary": "Comfortable Godrej Interio mattress with balanced body support and soft breathable fabric for peaceful sleep every night. Comes with 4-year Godrej Interio warranty.",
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
    "summary": "Comfortable Godrej Interio mattress with balanced body support and soft breathable fabric for peaceful sleep every night. Comes with 3-year Godrej Interio warranty.",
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
    "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 7-year Godrej Interio warranty.",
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
    "name": "Springomatic Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-springomatic-pocket-spring-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Bouncy spring Godrej Interio mattress with a soft pillow-top feel that stays airy and gives comfortable full-body support for everyday family sleep. Comes with 5-year Godrej Interio warranty.",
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
    "id": "godrej-interio-springomatic-mattress",
    "cod_enabled": false,
    "variantLabel": "Select Spring Type",
    "singleDimension": false,
    "variants": [
      {
        "label": "Pocket Spring",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-springomatic-pocket-spring-mattress.webp",
        "summary": "Hotel-style pocket spring Godrej Interio mattress that stops partner movement from disturbing your sleep. Soft, airy, and comfortable all night. Comes with 5-year Godrej Interio warranty.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "5 Years"
        }
      },
      {
        "label": "Bonnell Spring",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-springomatic-bonnell-spring-mattress.webp",
        "summary": "Bouncy spring Godrej Interio mattress with a soft pillow-top feel that stays airy and gives comfortable full-body support for everyday family sleep. Comes with 5-year Godrej Interio warranty.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "5 Years"
        }
      }
    ]
  },
  {
    "name": "Expressiv Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-expressiv-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Soft memory foam Godrej Interio mattress that gently takes the shape of your body and eases shoulder and back strain. Comes with 10-year Godrej Interio warranty.",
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
    "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 5-year Godrej Interio warranty.",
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
    "summary": "Natural rubberised coir Godrej Interio mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 5-year Godrej Interio warranty.",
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
    "summary": "Natural rubberised coir Godrej Interio mattress that gives firm back support and stays cool and breathable in warm weather. Comes with 4-year Godrej Interio warranty.",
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
    "name": "Freshca Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-freshca-dual-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 5-year Godrej Interio warranty.",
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
    "id": "godrej-interio-freshca-mattress",
    "cod_enabled": false,
    "variantLabel": "Select Variant",
    "singleDimension": false,
    "variants": [
      {
        "label": "Dual",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-freshca-dual-mattress.webp",
        "summary": "Two-in-one usable Godrej Interio mattress with a firm side and a softer side. Flip it anytime to match the comfort you like. Comes with 5-year Godrej Interio warranty.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "5 Years"
        }
      },
      {
        "label": "Memory",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-freshca-memory-mattress.webp",
        "summary": "Soft memory foam Godrej Interio mattress that gently takes the shape of your body and eases shoulder and back strain. Comes with 5-year Godrej Interio warranty.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "5 Years"
        }
      },
      {
        "label": "Lux",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-freshca-lux-mattress.webp",
        "summary": "Natural latex Godrej Interio mattress that feels comfortable and stays naturally cool in Indian summers. Gives soft, bouncy full-body comfort for peaceful sleep every night. Comes with 5-year Godrej Interio warranty.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "5 Years"
        }
      }
    ]
  },
  {
    "name": "Accupadic Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-accupadic-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 10-year Godrej Interio warranty.",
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
    "name": "Aqmatic Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-aqmatic-pocket-spring-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 5-year Godrej Interio warranty.",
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
    "id": "godrej-interio-aqmatic-mattress",
    "cod_enabled": false,
    "variantLabel": "Select Spring Type",
    "singleDimension": false,
    "variants": [
      {
        "label": "Pocket Spring",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-aqmatic-pocket-spring-mattress.webp",
        "summary": "Hotel-style pocket spring Godrej Interio mattress that stops partner movement from disturbing your sleep. Soft, airy, and comfortable all night. Comes with 5-year Godrej Interio warranty.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "5 Years"
        }
      },
      {
        "label": "Bonnell Spring",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-aqmatic-bonnell-spring-mattress.webp",
        "summary": "Bouncy spring Godrej Interio mattress that stays airy and gives comfortable full-body support for everyday family sleep. Comes with 5-year Godrej Interio warranty.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "5 Years"
        }
      }
    ]
  },
  {
    "name": "Neofeel Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-neofeel-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Soft memory foam Godrej Interio mattress that gently takes the shape of your body and eases shoulder and back strain. Comes with 5-year Godrej Interio warranty.",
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
    "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 10-year Godrej Interio warranty.",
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
    "cod_enabled": false,
    "variantLabel": "Select Variant",
    "singleDimension": false,
    "variants": [
      {
        "label": "Standard",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-ortho-plus-mattress.webp",
        "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 10-year Godrej Interio warranty.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "10 Years"
        }
      },
      {
        "label": "Nx",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-ortho-plus-nx-mattress.webp",
        "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 10-year Godrej Interio warranty.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "10 Years"
        }
      }
    ]
  },
  {
    "name": "Dr. Jogy Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-dr-jogy-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 7-year Godrej Interio warranty.",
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
    "name": "Sleepsy Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-sleepsy-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 4-year Godrej Interio warranty.",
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
    "summary": "Natural latex Godrej Interio mattress that feels comfortable and stays naturally cool in Indian summers. Gives soft, bouncy full-body comfort for peaceful sleep every night. Comes with 5-year Godrej Interio warranty.",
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
    "summary": "Soft memory foam Godrej Interio mattress with firm back support that gently takes the shape of your body and eases shoulder and back strain. Comes with 5-year Godrej Interio warranty.",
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
    "name": "Superbond NX Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-superbond-nx-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 5-year Godrej Interio warranty.",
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
    "summary": "Bouncy spring Godrej Interio mattress that stays airy and gives comfortable full-body support for everyday family sleep. Comes with 5-year Godrej Interio warranty.",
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
    "name": "SleepCot ET Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-sleepcot-et-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Comfortable Godrej Interio mattress with balanced body support and soft breathable fabric for peaceful sleep every night. Comes with 3-year Godrej Interio warranty.",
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
    "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 3-year Godrej Interio warranty.",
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
    "name": "Bravo Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-bravo-soft-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Comfortable Godrej Interio mattress with balanced body support and soft breathable fabric for peaceful sleep every night. Comes with 4-year Godrej Interio warranty.",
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
    "id": "godrej-interio-bravo-mattress",
    "cod_enabled": false,
    "variantLabel": "Select Firmness",
    "singleDimension": false,
    "variants": [
      {
        "label": "Soft",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-bravo-soft-mattress.webp",
        "summary": "Comfortable Godrej Interio mattress with balanced body support and soft breathable fabric for peaceful sleep every night. Comes with 4-year Godrej Interio warranty.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "4 Years"
        }
      },
      {
        "label": "Firm",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-bravo-firm-mattress.webp",
        "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 4-year Godrej Interio warranty.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "4 Years"
        }
      },
      {
        "label": "Hard",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-bravo-hard-mattress.webp",
        "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 4-year Godrej Interio warranty.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "4 Years"
        }
      }
    ]
  },
  {
    "name": "Dual Delite Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-dual-delite-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Two-in-one usable Godrej Interio mattress with a firm side and a softer side. Flip it anytime to match the comfort you like. Comes with 5-year Godrej Interio warranty.",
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
    "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 5-year Godrej Interio warranty.",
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
    "cod_enabled": false,
    "variantLabel": "Select Variant",
    "singleDimension": false,
    "variants": [
      {
        "label": "Standard",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-hyrise-mattress.webp",
        "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 5-year Godrej Interio warranty.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "5 Years"
        }
      },
      {
        "label": "Memory",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-hyrise-memory-mattress.webp",
        "summary": "Soft memory foam Godrej Interio mattress that gently takes the shape of your body and eases shoulder and back strain. Comes with 5-year Godrej Interio warranty.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "5 Years"
        }
      },
      {
        "label": "Fusion",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-hyrise-fusion-mattress.webp",
        "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 5-year Godrej Interio warranty.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "5 Years"
        }
      }
    ]
  },
  {
    "name": "Ace Pro Mattress",
    "brand": "Godrej Interio",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-gi-ace-pro-mattress.webp",
    "price": 0,
    "stock": 6,
    "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Comes with 2-year Godrej Interio warranty.",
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
    "summary": "Firm back-support Godrej Interio mattress that keeps your spine straight and prevents sagging. Great for people who prefer firm, healthy sleep. Backed by official Godrej Interio warranty.",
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
    "summary": "Comfortable Godrej Interio mattress with balanced body support and soft breathable fabric for peaceful sleep every night. Comes with 10-year Godrej Interio warranty.",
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
    "summary": "Everyday value Godrej Interio mattress with comfortable cushioning and steady support for daily family use. Comes with 10-year Godrej Interio warranty.",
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
    "summary": "Comfortable Godrej Interio mattress with balanced body support and soft breathable fabric for peaceful sleep every night. Comes with 5-year Godrej Interio warranty.",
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
    "summary": "Comfortable Godrej Interio mattress with balanced body support and soft breathable fabric for peaceful sleep every night. Comes with 3-year Godrej Interio warranty.",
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
    "summary": "Soft, lightweight Godrej Interio pillow that keeps its fluffiness and gives gentle head and neck comfort for daily sleep.",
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
    "summary": "Supportive sloped wedge pillow by Godrej Interio, great for propping up your back while reading, resting, or elevating legs.",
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
    "summary": "Soft, lightweight Godrej Interio pillow that keeps its fluffiness and gives gentle head and neck comfort for daily sleep.",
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
    "summary": "Soft everyday cushion by Godrej Interio that adds extra back comfort and colour to your sofa, chair, or bed.",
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
    "summary": "Waterproof, breathable Godrej Interio mattress protector that shields your mattress from spills, sweat, dust, and stains while keeping sleep cool.",
    "specs": {
      "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
      "Warranty": "Official Godrej Interio Warranty"
    },
    "sizes": [
      "Standard"
    ],
    "id": "godrej-interio-neon",
    "cod_enabled": false
  },
  {
    "id": "at-hard-shell-trolley",
    "name": "Hard Shell Spinner Trolley",
    "brand": "American Tourister",
    "category": "travel",
    "image": "assets/img/catalogue/cat-travel-trolley.webp",
    "badge": "Bestseller",
    "featured": 8,
    "price": 5900,
    "stock": 12,
    "cod_enabled": true,
    "summary": "Strong, lightweight polycarbonate trolley suitcase with 4 smooth 360-degree spinner wheels and built-in number lock. Available in Cabin, Medium, and Large sizes for weekend trips and family travel.",
    "specs": {
      "Shell": "Lightweight Polycarbonate",
      "Wheels": "4 Smooth Spinner Wheels",
      "Lock": "Built-in Number Lock",
      "Warranty": "Official Brand Warranty"
    },
    "sizes": [
      "Cabin (55 cm)",
      "Medium (68 cm)",
      "Large (79 cm)"
    ],
    "singleDimension": true,
    "variantLabel": "Select Size",
    "variants": [
      {
        "id": "at-hard-shell-trolley-cabin",
        "label": "Cabin (55 cm)",
        "price": 5900,
        "summary": "Compact cabin-size hard shell spinner trolley that fits airline overhead bins easily.",
        "specs": {
          "Shell": "Lightweight Polycarbonate",
          "Size": "55 cm (Cabin)",
          "Wheels": "4 Smooth Spinner Wheels",
          "Lock": "Built-in Number Lock",
          "Warranty": "Official Brand Warranty"
        }
      },
      {
        "id": "at-hard-shell-trolley-medium",
        "label": "Medium (68 cm)",
        "price": 6900,
        "summary": "Medium check-in hard shell trolley with spacious dual compartments for 4 to 7 day trips.",
        "specs": {
          "Shell": "Lightweight Polycarbonate",
          "Size": "68 cm (Medium Check-in)",
          "Wheels": "4 Smooth Spinner Wheels",
          "Lock": "Built-in Number Lock",
          "Warranty": "Official Brand Warranty"
        }
      },
      {
        "id": "at-hard-shell-trolley-large",
        "label": "Large (79 cm)",
        "price": 8400,
        "summary": "Large family-size hard shell spinner suitcase built for long holidays and international travel.",
        "specs": {
          "Shell": "Lightweight Polycarbonate",
          "Size": "79 cm (Large Check-in)",
          "Wheels": "4 Smooth Spinner Wheels",
          "Lock": "Built-in Number Lock",
          "Warranty": "Official Brand Warranty"
        }
      }
    ]
  },
  {
    "id": "at-everyday-backpack",
    "name": "Everyday & Laptop Backpack",
    "brand": "American Tourister",
    "category": "travel",
    "image": "assets/img/catalogue/cat-travel-backpack.webp",
    "featured": 9,
    "price": 2290,
    "stock": 15,
    "cod_enabled": true,
    "summary": "Durable everyday backpack with padded laptop sleeve, multiple organizer pockets, and comfortable shoulder straps. Ideal for school, college, office commute, and short trips.",
    "specs": {
      "Material": "Water-resistant Polyester",
      "Use": "School, College, Office & Travel",
      "Storage": "Multi-compartment + Laptop Sleeve",
      "Warranty": "Official Brand Warranty"
    },
    "sizes": [
      "Standard (28 L)",
      "Large (34 L)"
    ],
    "singleDimension": true,
    "variantLabel": "Select Capacity",
    "variants": [
      {
        "id": "at-everyday-backpack-std",
        "label": "Standard (28 L)",
        "price": 2290,
        "summary": "Slim 28-litre daily backpack with padded laptop compartment and side bottle pockets.",
        "specs": {
          "Material": "Water-resistant Polyester",
          "Capacity": "28 Litres",
          "Use": "School, College & Office",
          "Warranty": "Official Brand Warranty"
        }
      },
      {
        "id": "at-everyday-backpack-lg",
        "label": "Large (34 L)",
        "price": 2790,
        "summary": "Roomy 34-litre travel and college backpack with extra front organizer and cushioned back panel.",
        "specs": {
          "Material": "Water-resistant Polyester",
          "Capacity": "34 Litres",
          "Use": "Office, College & Overnight Travel",
          "Warranty": "Official Brand Warranty"
        }
      }
    ]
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
