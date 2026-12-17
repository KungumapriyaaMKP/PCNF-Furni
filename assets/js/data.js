/* ==========================================================================
   Site configuration and 2026 official PDF catalogue data
   Source: assets/Product Catalogue (Sleepwell, Peps, Cirrus, Kurlon,
   Godrej Security Solutions Home Lockers, Godrej Interio)
   ========================================================================== */

window.CATALOG_VERSION = "2026-pdf-variants-v4";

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
    "summary": "Recommended by the Indian Academy of Orthopaedic Surgeons (IAOS), combining purest natural latex with deep orthopedic spine support.",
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
        "summary": "Orthopaedic latex mattress designed for natural spine alignment, breathable coolness, and long-term pressure point relief.",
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
        "summary": "Recommended by the Indian Academy of Orthopaedic Surgeons (IAOS), combining purest natural latex with deep orthopedic spine support.",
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
        "summary": "Official 2026 Sleepwell Pro Spinetech Classic SE featuring Profiled Orthopedic Latex construction for restorative sleep, available in all standard and custom cot sizes.",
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
    ],
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Standard",
        "price": 22359,
        "image": "assets/img/catalogue/cat-sw-springfresh.webp",
        "summary": "Hotel-style individually wrapped pocket spring mattress that isolates partner movement while delivering responsive bounce and airflow.",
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
        "summary": "Official 2026 Sleepwell Springfresh Pocket Spring Classic featuring Pocket Spring + Soft Quiltec construction for restorative sleep, available in all standard and custom cot sizes.",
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
    ],
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Luxury SE",
        "price": 23720,
        "image": "assets/img/catalogue/cat-sw-nexa-plus.webp",
        "summary": "Engineered with Sleepwell Nexa responsive foam for effortless body contouring, rapid airflow, and deep uninterrupted sleep.",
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
        "summary": "Official 2026 Sleepwell Nexa Plus Premium featuring Pro Nexa Responsive Foam construction for restorative sleep, available in all standard and custom cot sizes.",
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
    ],
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Luxury",
        "price": 17587,
        "image": "assets/img/catalogue/cat-sw-durafirm.webp",
        "summary": "Firm everyday back support engineered to resist sagging and maintain healthy spinal posture night after night.",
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
        "summary": "Official 2026 Sleepwell Durafirm Classic SE featuring Firm Everyday Back Support construction for restorative sleep, available in all standard and custom cot sizes.",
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
        "summary": "Official 2026 Sleepwell Durafirm Classic (C) SE featuring Rubberised Coir Firm Mattress construction for restorative sleep, available in all standard and custom cot sizes.",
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
        "summary": "Official 2026 Sleepwell Durafirm Premium SE featuring Firm Orthopedic Support construction for restorative sleep, available in all standard and custom cot sizes.",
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
        "summary": "Official 2026 Sleepwell Durafirm Premium (C) SE featuring Rubberised Coir + Ortho Foam construction for restorative sleep, available in all standard and custom cot sizes.",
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
        "summary": "Official 2026 Sleepwell Durafirm Latex featuring Natural Latex + Firm Support construction for restorative sleep, available in all standard and custom cot sizes.",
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
    ],
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Luxury",
        "price": 16715,
        "image": "assets/img/catalogue/cat-sw-fitrest.webp",
        "summary": "Built for active lifestyles with ergonomic muscle recovery support, profiled airflow channels, and soft knitted upholstery.",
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
        "summary": "Official 2026 Sleepwell FitRest Plus Premium SE featuring Ergonomic Active Recovery Foam construction for restorative sleep, available in all standard and custom cot sizes.",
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
    ],
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Ortho SE",
        "price": 8657,
        "image": "assets/img/catalogue/cat-sw-utsav-ortho.webp",
        "summary": "Dependable family orthopedic mattress offering balanced firm support and Neem Fresche anti-microbial protection at a sensible MRP.",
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
        "summary": "Official 2026 Sleepwell Utsav Comfort Regular SE featuring Everyday Value Foam Mattress construction for restorative sleep, available in all standard and custom cot sizes.",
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
        "summary": "Official 2026 Sleepwell Utsav Comfort Classic SE featuring Balanced Comfort PU Foam construction for restorative sleep, available in all standard and custom cot sizes.",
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
        "summary": "Official 2026 Sleepwell Utsav Comfort Premium S featuring Quiltec Comfort Everyday Foam construction for restorative sleep, available in all standard and custom cot sizes.",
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
    ],
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Standard Plush",
        "price": 16149,
        "image": "assets/img/catalogue/cat-peps-ardene.webp",
        "summary": "Restonic pocketed spring mattress paired with plush memory foam top in Normal, Pillow Top, and Euro Top configurations.",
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
        "summary": "Individually pocketed Restonic spring mattress with memory foam top for zero partner disturbance.",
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
    ],
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Couples Luxury",
        "price": 45112,
        "image": "assets/img/catalogue/cat-peps-vivah.webp",
        "summary": "Opulent couples mattress crafted in 8, 10, and 12 inch profiles for deep plush luxury and zero motion transfer.",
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
        "summary": "Luxury couple's spring mattress crafted for undisturbed sleep and grand bedroom elegance.",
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
    "image": "assets/img/catalogue/cat-full-cirrus-cirrus-bond-plus-regular.webp",
    "badge": "Patented",
    "price": 12697,
    "stock": 10,
    "cod_enabled": false,
    "firmness": "firm",
    "type": "foam",
    "summary": "Patented 100% rubberised coir mattress topped with memory foam pillow-top quilt and rebonded foam for sag-resistant support.",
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
        "image": "assets/img/catalogue/cat-full-cirrus-cirrus-bond-plus-regular.webp",
        "summary": "High-density rubberised coir mattress engineered for dependable everyday spinal alignment.",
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
        "summary": "Patented 100% rubberised coir mattress topped with memory foam pillow-top quilt and rebonded foam for sag-resistant support.",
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
        "image": "assets/img/catalogue/cat-full-cirrus-cirrus-bond-plus-memory.webp",
        "summary": "Patented rubberised coir and memory foam hybrid mattress for balanced orthopedic support.",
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
    ],
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Plush Euro Top",
        "price": 11438,
        "image": "assets/img/catalogue/cat-cirrus-eco-plush.webp",
        "summary": "Hypoallergenic rubberised coir mattress with plush Euro-top PU foam cushioning and breathable knitted cover.",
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
        "summary": "Patented Euro-top rubberised coir mattress delivering natural airflow and firm posture support.",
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
    ],
    "variantLabel": "Select Core Type",
    "singleDimension": false,
    "variants": [
      {
        "label": "Memory Foam",
        "price": 9954,
        "image": "assets/img/catalogue/cat-cirrus-inspree-mf.webp",
        "summary": "Premium memory foam mattress from House of Peps available in Normal and Euro Top profiles across 5, 6, and 8 inch heights.",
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
        "summary": "Natural latex comfort layer over resilient foam base for buoyant support, cool airflow, and lasting shape retention.",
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
        "summary": "Premium multi-layer PU foam mattress available in Normal and Euro Top finishes.",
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
    ],
    "variantLabel": "Select Tier",
    "singleDimension": false,
    "variants": [
      {
        "label": "Elite",
        "price": 24900,
        "image": "assets/img/catalogue/cat-kurlon-orthomagic.webp",
        "summary": "Natural latex construction with breathable cotton-linen fabric and Smart Grid Coir support for restorative pressure relief.",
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
        "summary": "Enhanced natural latex delivers responsive comfort and adaptive support while helping relieve pressure points, improve body relaxation and create a naturally restorative sleep experience inspired by the benefits of nature.",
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
        "summary": "Crafted with natural latex comfort and responsive support layers, it helps promote healthier spinal alignment, ease pressure points and create a naturally restorative sleep environment that supports overall sleep wellness.",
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
    ],
    "variantLabel": "Select Tier",
    "singleDimension": false,
    "variants": [
      {
        "label": "Elite",
        "price": 21500,
        "image": "assets/img/catalogue/cat-kurlon-spinekare.webp",
        "summary": "Adaptive Body Zone HR foam with 100% pure cotton pillow-top finish for effortless spinal alignment and anti-skid base.",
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
        "summary": "Enhanced comfort layers and adaptive Body Zone support help distribute body weight evenly, reduce pressure points and promote balanced spinal alignment, helping you enjoy healthier posture and more comfortable sleep.",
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
        "summary": "Naturally soft bamboo fabric, gentle pressure relief and targeted Body Zone support work together to help maintain proper spinal alignment, encourage healthier posture and deliver comfortable, supportive.",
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
    ],
    "variantLabel": "Select Spring & Tier",
    "singleDimension": false,
    "variants": [
      {
        "label": "Pocket Premium",
        "price": 26400,
        "image": "assets/img/catalogue/cat-kurlon-springrest.webp",
        "summary": "Zero-disturbance pocket springs combined with memory foam, organic latex, and Body Zone HR foam under a plush top quilt.",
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
        "summary": "Pocket springs deliver targeted body support with zero partner disturbance, while a soft cushioned top quilt and high resilience foam keep every night comfortable, without the sinking feeling.",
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
        "summary": "Bonnell springs and organic latex give ultimate, responsive bounce, while memory foam relieves pressure, sidewall support helps the mattress retain its shape and high resilience foam prevents sinking, under.",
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
        "summary": "Bonnell springs provide ultimate bounce, while sidewall support helps the mattress retain its shape and high resilience foam prevents a sinking feeling, all beneath a soft cushioned top quilt.",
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
    ],
    "variantLabel": "Select Tier",
    "singleDimension": false,
    "variants": [
      {
        "label": "Premium",
        "price": 16800,
        "image": "assets/img/catalogue/cat-kurlon-duorest.webp",
        "summary": "Cloud-soft quilted memory foam paired with HR and rebonded foam for anti-sagging posture support.",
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
        "summary": "Natural latex comfort and resilient support layers work together to ease pressure points, improve comfort and provide responsive support, helping create a healthier and more comfortable sleep experience.",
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
        "summary": "A cloud-soft quilted top and resilient comfort that adapts to your body come together with balanced back support, delivering anti-sagging, long-lasting comfort for everyday sleep.",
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
        "summary": "A soft quilted top and resilient comfort that adapts to your body provide balanced back support, with anti-sagging construction that keeps comfort long-lasting, night after night.",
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
    "name": "Orthomatic Mattress",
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
    ],
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Deluxe",
        "price": 18900,
        "image": "assets/img/catalogue/cat-interio-orthomatic.webp",
        "summary": "Research-backed dual-side orthopedic mattress built with high-density bonded foam for firm spinal alignment.",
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
        "summary": "The Orthomatic Dlx NX mattress is designed to feel dependable from the first night. Its high-density bonded foam core offers firm, steady support that helps your body stay well aligned.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "10 Years"
        }
      },
      {
        "label": "Max",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-orthomatic-max-mattress.webp",
        "summary": "The Orthomatic Max is more than just a mattress; it's an investment in your sleep and well-being. Convoluted foam top layer provides optimal airflow and pressure relief for a cool and comfortable sleep.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "10 Years"
        }
      },
      {
        "label": "Super",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-orthomatic-super-mattress.webp",
        "summary": "The Orthomatic Super mattress is designed for ultimate comfort. Its breathable design and advanced technology provide a cool and restful sleep. Convoluted foam enhances airflow and pressure relief.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "7 Years"
        }
      },
      {
        "label": "Premium",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-orthomatic-premium-mattress.webp",
        "summary": "The Orthomatic Premium offers superior comfort for a restful night's sleep. High-density bonded foam core ensures long-lasting support and optimal body alignment.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "5 Years"
        }
      },
      {
        "label": "Care PT",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-orthomatic-care-pt-mattress.webp",
        "summary": "The Orthomatic Care PT is ideal for orthopedic support. Plush pillow top adds an extra layer of comfort for an inviting sleeping surface.",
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
    "summary": "Compact 300X extreme burglary-resistant safe delivering 59L storage and 160 kg solid protection with high-security key lock.",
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
        "summary": "Compact 300X extreme burglary-resistant safe delivering 59L storage and 160 kg solid protection with high-security key lock.",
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
        "summary": "Godrej Matrix 1814 (Digi) (59 L, 160 kg) with 300X Extreme Strength protection and Digital Lock, backed by official Godrej Security Solutions warranty.",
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
        "summary": "Godrej Matrix 2414 (KL) (78 L, 190 kg) with 300X Extreme Strength protection and Key Lock, backed by official Godrej Security Solutions warranty.",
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
        "summary": "Godrej Matrix 2414 (Digi+KL) (78 L, 190 kg) with 300X Extreme Strength protection and Digital + Key Lock, backed by official Godrej Security Solutions warranty.",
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
        "summary": "Godrej Matrix 3016 (KL) (112 L, 255 kg) with 300X Extreme Strength protection and Key Lock, backed by official Godrej Security Solutions warranty.",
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
        "summary": "Godrej Matrix 3016 (Digi+KL) (112 L, 255 kg) with 300X Extreme Strength protection and Digital + Key Lock, backed by official Godrej Security Solutions warranty.",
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
        "summary": "Godrej Matrix 3620 (KL) (215 L, 365 kg) with 300X Extreme Strength protection and Key Lock, backed by official Godrej Security Solutions warranty.",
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
        "summary": "Heavy-duty 300X burglary-resistant home safe with dual Digital + Key Lock, 215L capacity, and 365 kg reinforced steel build.",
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
    ],
    "variantLabel": "Select Capacity",
    "singleDimension": true,
    "variants": [
      {
        "label": "160L",
        "price": 130299,
        "image": "assets/img/catalogue/cat-hl-nx-adv-160l.webp",
        "summary": "200X high-strength smart safe with triple Digital + Biometric + Key Lock security and 160L capacity for homes and offices.",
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
        "summary": "Godrej NX Advanced V2 210L (Digi+Bio+KL) (210 L, 145 kg) with 200X High Strength protection and Digital + Biometric + Key Lock, backed by official Godrej Security Solutions warranty.",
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
        "summary": "Godrej NX Advanced V2 370L (Digi+Bio+KL) (370 L, 205 kg) with 200X High Strength protection and Digital + Biometric + Key Lock, backed by official Godrej Security Solutions warranty.",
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
        "summary": "Godrej NX Advanced V2 560L (Digi+Bio+KL) (560 L, 275 kg) with 200X High Strength protection and Digital + Biometric + Key Lock, backed by official Godrej Security Solutions warranty.",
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
    "summary": "Trusted 100X strength 55L home safe with signature yellow steel door and high-security Godrej key lock.",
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
        "summary": "Trusted 100X strength 55L home safe with signature yellow steel door and high-security Godrej key lock.",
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
        "summary": "Godrej Rhino (Digi) (55 L, 35 kg) with 100X Moderate Strength protection and Digital Lock, backed by official Godrej Security Solutions warranty.",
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
        "summary": "Godrej Rhino Advanced (KL) (79 L, 51 kg) with 100X Moderate Strength protection and Key Lock, backed by official Godrej Security Solutions warranty.",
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
        "summary": "Godrej Rhino Advanced (Digi) (79 L, 52 kg) with 100X Moderate Strength protection and Digital Lock, backed by official Godrej Security Solutions warranty.",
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
        "summary": "100X burglary-resistant 100L steel safe in refined regal tones with heavy-duty key locking mechanism.",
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
    "id": "godrej-nx-pro-15l-digi",
    "name": "NX Pro Home Safe",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-nx-pro-15l-kl.webp",
    "price": 10049,
    "stock": 12,
    "cod_enabled": false,
    "summary": "Compact 15L digital locker built for jewellery, passports, and everyday valuables inside home cupboards.",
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
        "image": "assets/img/catalogue/cat-full-hl-nx-pro-15l-kl.webp",
        "summary": "Godrej NX Pro 15L (KL) (15 L, 9 kg) with 10X Standard Strength protection and Key Lock (Ebony & Ivory), backed by official Godrej Security Solutions warranty.",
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
        "summary": "Godrej NX Pro 8L (Digi) (8 L, 5 kg) with 10X Standard Strength protection and Digital Lock (Ebony & Ivory), backed by official Godrej Security Solutions warranty.",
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
        "summary": "Compact 15L digital locker built for jewellery, passports, and everyday valuables inside home cupboards.",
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
        "image": "assets/img/catalogue/cat-full-hl-nx-pro-33l-kl.webp",
        "summary": "Godrej NX Pro 33L (KL) (33 L, 14.5 kg) with 10X Standard Strength protection and Key Lock (Ebony & Ivory), backed by official Godrej Security Solutions warranty.",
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
        "summary": "Godrej NX Pro 25L (Digi) (25 L, 11 kg) with 10X Standard Strength protection and Digital Lock (Ebony & Ivory), backed by official Godrej Security Solutions warranty.",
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
        "image": "assets/img/catalogue/cat-hl-nx-pro-30l.webp",
        "summary": "Popular 30L digital home locker compatible with I-buzz alarm, ideal for wardrobes in Ivory and Ebony finishes.",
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
        "image": "assets/img/catalogue/cat-hl-nx-pro-30l.webp",
        "summary": "Godrej NX Pro 40L (Digi) (40 L, 16 kg) with 10X Standard Strength protection and Digital Lock (Ebony & Ivory), backed by official Godrej Security Solutions warranty.",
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
    "image": "assets/img/catalogue/cat-full-hl-centiguard-445-fire-resistant-kl.webp",
    "badge": "120 Min Fire",
    "price": 55799,
    "stock": 5,
    "cod_enabled": false,
    "summary": "ECBS-certified 120-minute fire-resistant safe protecting critical property deeds, cash, and documents in 89L volume.",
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
        "image": "assets/img/catalogue/cat-full-hl-centiguard-445-fire-resistant-kl.webp",
        "summary": "Godrej Centiguard 445 Fire Resistant (KL) (49 L, 118 kg) with 120 Min Fire Resistant (ECB-S) protection and Key Lock, backed by official Godrej Security Solutions warranty.",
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
        "summary": "ECBS-certified 120-minute fire-resistant safe protecting critical property deeds, cash, and documents in 89L volume.",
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
        "image": "assets/img/catalogue/cat-full-hl-centiguard-1060-fire-resistant.webp",
        "summary": "Godrej Centiguard 1060 Fire Resistant (169 L, 236 kg) with 90 Min Fire Resistant (ECB-S) protection and KL Rs. 1,04,149 / Digi Rs. 1,21,499, backed by official Godrej Security Solutions warranty.",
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
    "name": "Dreambox Personal Safe",
    "brand": "Godrej",
    "category": "lockers-locks",
    "image": "assets/img/catalogue/cat-full-hl-dreambox-kl.webp",
    "badge": "Gift Ready",
    "price": 3999,
    "stock": 14,
    "cod_enabled": false,
    "summary": "Compact 4.5L personal digital safe in stylish pastel colourways, ideal for bedside storage and thoughtful gifting.",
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
        "image": "assets/img/catalogue/cat-full-hl-dreambox-kl.webp",
        "summary": "Godrej Dreambox (KL) (4.5 L, 2.4 kg) with Personal Gift Safe protection and Key Lock, backed by official Godrej Security Solutions warranty.",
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
        "summary": "Compact 4.5L personal digital safe in stylish pastel colourways, ideal for bedside storage and thoughtful gifting.",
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
        "summary": "Single-seater one-touch power recliner with adjustable lumbar and headrest support plus integrated USB-A and USB-C charging.",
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
        "summary": "The single-seater Tune-In Recliner Chair offers one-touch personalised comfort with easy reclining, lumbar, and headrest adjustments. Integrated USB-A and C ports keep your devices charged, while its sleek dual-tone design adds modern elegance.",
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
    "summary": "Premium modular CRCA steel wardrobe with 3-point locking, numeric locker, interior LED lights, dual bottom drawers, and footwear drawer.",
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
        "summary": "Premium modular CRCA steel wardrobe with 3-point locking, numeric locker, interior LED lights, dual bottom drawers, and footwear drawer.",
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
        "summary": "Godrej Interio Auraline Standard. Designed for organised home storage with durable construction and sleek finishes, backed by official Godrej Interio manufacturer warranty and showroom support.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Auraline Ele",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-auraline-ele-wardrobe.webp",
        "summary": "The Auraline Ele offers a roomy hanging space with a lowered, easy-to-access rod. Modular design with double-walled doors and premium steel construction provides secure, durable, and expandable storage.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Digital Printed",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-digital-printed-range-auraline-wardrobe.webp",
        "summary": "Godrej Interio Digital Printed Range - Auraline Wardrobe from the official 2026 Home Storage Collection, backed by manufacturer warranty and showroom support.",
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
    "summary": "Heavy-duty CRCA steel almirah featuring high-security non-duplicable EXS lock, pull-out hanger, and velvet-lined jewellery vault.",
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
        "summary": "Heavy-duty CRCA steel almirah featuring high-security non-duplicable EXS lock, pull-out hanger, and velvet-lined jewellery vault.",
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
        "summary": "A modern version of the almirah, the Centurion Plus is masterfully crafted to meet today's needs. Ample space for shirts, blazers, and coats on the retractable, pull-out hanger. Adjustable shelves for custom setup.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Centurion Plus with Mirror",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-centurion-plus-with-mirror-wardrobe.webp",
        "summary": "A modern version of the almirah, the Centurion Plus is masterfully crafted to meet today's needs. Ample space for shirts, blazers, and coats on the retractable, pull-out hanger. Adjustable shelves for custom setup.",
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
    "name": "Slimline Steel Locker",
    "brand": "Godrej Interio",
    "category": "lockers-locks",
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
        "summary": "Sleek 3-door steel wardrobe combining spacious categorized shelving, secure internal locker, and optional full-length mirror.",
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
        "summary": "A mini locker wardrobe meant to store valuable items and accessories. Ideal for small offices and even homes where you can safely keep your important documents, files and jewellery.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "2 Door",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-2-door-locker.webp",
        "summary": "A steel wardrobe with a minimal design and ample storage space. Comes with an internal locker for safely storing valuables, and variety of colour options.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "2 Door + Drawer",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-2-door-locker-drawer.webp",
        "summary": "This wardrobe is a 2-door compact variant of the Slimline family. Fits easily into any corner of a room, and is available in a wide range of colours.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "3 Door + Drawer",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-3-door-locker-drawer.webp",
        "summary": "Wardrobe with internal double drawers to store important documents and accessories. Comes equipped with a locker to keep your valuables safe.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "XL 3 Door",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-xl-3-door-locker.webp",
        "summary": "With spacious shelves and different zones for hangers the Slimline XL - 3 Door has ample space for storing and categorising clothing and other items. Includes a locker for storing valuables safely.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "XL 3 Door + Drawer",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-xl-3-door-locker-drawer.webp",
        "summary": "The Slimline XL 3 Door has separate zones for His and Hers, with storage space, stacking space, a locker, a secret locker, a vanity drawer, and 2 drawers. The sleek design and streamlined aesthetics cater to the space constraints of urban households.",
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
    "name": "Sleepwell Mattress Protector",
    "brand": "Sleepwell",
    "category": "home-essentials",
    "image": "assets/img/catalogue/cat-pillow-studio.webp",
    "price": 1099,
    "stock": 18,
    "cod_enabled": false,
    "summary": "Waterproof breathable Sleepwell LuxeShield mattress protector in Beige and Grey, protecting against spills and allergens.",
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
        "image": "assets/img/catalogue/cat-pillow-studio.webp",
        "summary": "Essential waterproof mattress protector guarding against spills, dust, and allergens in Beige & Grey.",
        "specs": {
          "Brand": "Sleepwell Home Comfort",
          "Availability": "In-showroom & online"
        }
      },
      {
        "label": "LuxeShield",
        "price": 1869,
        "image": "assets/img/catalogue/cat-mattress-latex.webp",
        "summary": "Waterproof breathable Sleepwell LuxeShield mattress protector in Beige and Grey, protecting against spills and allergens.",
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
      "Standard",
      "Ortho Contour"
    ],
    "variantLabel": "Select Style",
    "singleDimension": true,
    "variants": [
      {
        "label": "Standard",
        "price": 3549,
        "image": "assets/img/catalogue/cat-pillow-studio.webp",
        "summary": "Responsive Sleepwell Pro Nexa foam pillow (58 x 38 x 12.5 cm) supplied with primary cover for cool cervical comfort.",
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
        "image": "assets/img/catalogue/cat-pillow-studio.webp",
        "summary": "Contoured cervical ortho pillow with Pro Nexa foam (60 x 36 x 11/9 cm) for neck pain relief.",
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
    "name": "NX Pro Luxe (Digi+Bio)",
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
        "image": "assets/img/catalogue/cat-full-hl-nx-pro-luxe-30l-digi-bio.webp",
        "summary": "Godrej NX Pro Luxe 30L (Digi+Bio) (30 L, 20.9 kg) with 10X Standard Strength protection and Digital + Biometric, backed by official Godrej Security Solutions warranty.",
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
        "image": "assets/img/catalogue/cat-full-hl-nx-pro-luxe-48l-digi-bio.webp",
        "summary": "Godrej NX Pro Luxe 48L (Digi+Bio) (48 L, 29.5 kg) with 10X Standard Strength protection and Digital + Biometric, backed by official Godrej Security Solutions warranty.",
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
    "name": "NX Pro Plus (Digi+Bio)",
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
        "summary": "Godrej NX Pro Plus 15L (Digi+Bio) (15 L, 8.7 kg) with 10X Standard Strength protection and Digital + Biometric, backed by official Godrej Security Solutions warranty.",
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
        "summary": "Godrej NX Pro Plus 30L (Digi+Bio) (30 L, 15.8 kg) with 10X Standard Strength protection and Digital + Biometric, backed by official Godrej Security Solutions warranty.",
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
        "summary": "Godrej NX Pro Plus 45L (Digi+Bio) (45 L, 20.9 kg) with 10X Standard Strength protection and Digital + Biometric, backed by official Godrej Security Solutions warranty.",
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
        "summary": "Godrej NX Pro Plus 70L (Digi+Bio) (70 L, 27.1 kg) with 10X Standard Strength protection and Digital + Biometric, backed by official Godrej Security Solutions warranty.",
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
    "name": "Myst Book Safe (Combination Lock)",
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
        "summary": "Godrej Myst Small Book Safe (Combination Lock) (0.7 L, 0.5 kg) with Personal Gift Safe protection and Combination Lock (5 Book Covers), backed by official Godrej Security Solutions warranty.",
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
        "summary": "Godrej Myst Big Book Safe (Combination Lock) (1.4 L, 0.78 kg) with Personal Gift Safe protection and Combination Lock (5 Book Covers), backed by official Godrej Security Solutions warranty.",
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
    "name": "Champ",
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
    "id": "sleepwell-champ-classic-se",
    "cod_enabled": false,
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Lite SE",
        "price": 8187,
        "image": "assets/img/catalogue/cat-full-sw-champ-lite-se.webp",
        "summary": "Official 2026 Sleepwell Champ Lite SE featuring Entry-Level Sleepwell Foam construction for restorative sleep, available in all standard and custom cot sizes.",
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
        "summary": "Official 2026 Sleepwell Champ Regular SE featuring Lightweight Value Mattress construction for restorative sleep, available in all standard and custom cot sizes.",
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
        "summary": "Official 2026 Sleepwell Champ Classic Ortho SE featuring Budget Firm Ortho Mattress construction for restorative sleep, available in all standard and custom cot sizes.",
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
        "summary": "Official 2026 Sleepwell Champ Classic SE featuring Durable Family Comfort Foam construction for restorative sleep, available in all standard and custom cot sizes.",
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
      "Standard",
      "Ortho Contour"
    ],
    "id": "sleepwell-sleepwell-pro-latex-pillow",
    "cod_enabled": false,
    "variantLabel": "Select Style",
    "singleDimension": true,
    "variants": [
      {
        "label": "Standard",
        "price": 2549,
        "image": "assets/img/catalogue/cat-pillow-studio.webp",
        "summary": "Natural latex bouncy comfort pillow (58 x 38 x 12.5 cm) with breathable pin-core airflow.",
        "specs": {
          "Brand": "Sleepwell Home Comfort",
          "Availability": "In-showroom & online"
        }
      },
      {
        "label": "Ortho Contour",
        "price": 3069,
        "image": "assets/img/catalogue/cat-pillow-studio.webp",
        "summary": "Contoured natural latex orthopedic pillow (60 x 36 x 11/9 cm) for cervical spine alignment.",
        "specs": {
          "Brand": "Sleepwell Home Comfort",
          "Availability": "In-showroom & online"
        }
      }
    ]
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
      "Standard",
      "Ortho Contour"
    ],
    "id": "sleepwell-sleepwell-easy-rest-pillow",
    "cod_enabled": false,
    "variantLabel": "Select Style",
    "singleDimension": true,
    "variants": [
      {
        "label": "Standard",
        "price": 1139,
        "image": "assets/img/catalogue/cat-pillow-studio.webp",
        "summary": "Soft supportive everyday Sleepwell pillow (63.5 x 38 x 9 cm) with breathable knitted cover.",
        "specs": {
          "Brand": "Sleepwell Home Comfort",
          "Availability": "In-showroom & online"
        }
      },
      {
        "label": "Ortho Contour",
        "price": 1249,
        "image": "assets/img/catalogue/cat-pillow-studio.webp",
        "summary": "Contoured orthopedic support pillow (61 x 35.5 x 9/7.5 cm) for firm neck alignment.",
        "specs": {
          "Brand": "Sleepwell Home Comfort",
          "Availability": "In-showroom & online"
        }
      }
    ]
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
      "Standard",
      "Premium"
    ],
    "id": "sleepwell-sleepwell-utsav-pillow",
    "cod_enabled": false,
    "variantLabel": "Select Variant",
    "singleDimension": true,
    "variants": [
      {
        "label": "Standard",
        "price": 759,
        "image": "assets/img/catalogue/cat-pillow-studio.webp",
        "summary": "Soft everyday Sleepwell fibre pillow (43 x 69 cm) for reliable daily sleep comfort.",
        "specs": {
          "Brand": "Sleepwell Home Comfort",
          "Availability": "In-showroom & online"
        }
      },
      {
        "label": "Premium",
        "price": 969,
        "image": "assets/img/catalogue/cat-pillow-studio.webp",
        "summary": "Essential comfort plush fibre pillow (42 x 65 cm) for lightweight airy cushioning.",
        "specs": {
          "Brand": "Sleepwell Home Comfort",
          "Availability": "In-showroom & online"
        }
      }
    ]
  },
  {
    "name": "Sleepwell Umang Pillow (Set of 2)",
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
      "L (Set of 2)",
      "XL (Set of 2)"
    ],
    "id": "sleepwell-sleepwell-umang-pillow-set",
    "cod_enabled": false,
    "variantLabel": "Select Size",
    "singleDimension": true,
    "variants": [
      {
        "label": "L (Set of 2)",
        "price": 929,
        "image": "assets/img/catalogue/cat-pillow-studio.webp",
        "summary": "Value pack of two compact everyday fibre pillows (41 x 61 cm).",
        "specs": {
          "Brand": "Sleepwell Home Comfort",
          "Availability": "In-showroom & online"
        }
      },
      {
        "label": "XL (Set of 2)",
        "price": 1179,
        "image": "assets/img/catalogue/cat-pillow-studio.webp",
        "summary": "Value pack of two extra-large soft conjugated fibre pillows (43 x 69 cm).",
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
    "name": "Peps Stargaze Pillow",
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
        "summary": "Conjugate 15D fibre filled pillow with Swiss cotton shell (16x26 in).",
        "specs": {
          "Brand": "Peps Dream Decor",
          "Type": "Official 2026 South Zone MRP"
        }
      },
      {
        "label": "Plus",
        "price": 799,
        "image": "assets/img/catalogue/cat-full-peps-peps-stargaze-plus-pillow.webp",
        "summary": "Conjugate 15D fibre filled pillow with piped Swiss cotton shell (17x27 in).",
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
    "name": "Peps Natural Essense Pillow",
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
        "summary": "Moulded PU foam pin-core pillow engineered for breathable everyday neck support (24x15.4 in).",
        "specs": {
          "Brand": "Peps Dream Decor",
          "Type": "Official 2026 South Zone MRP"
        }
      },
      {
        "label": "Memory Foam",
        "price": 3006,
        "image": "assets/img/catalogue/cat-full-peps-peps-natural-essense-memory-foam-pillow.webp",
        "summary": "100% moulded memory foam pin-core pillow for pressure relief and shape retention (24x15.4 in).",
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
    "name": "Cirrus Nimbo",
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
    "id": "cirrus-nimbo",
    "cod_enabled": false,
    "variantLabel": "Select Edition",
    "singleDimension": false,
    "variants": [
      {
        "label": "Regular",
        "price": 12501,
        "image": "assets/img/catalogue/cat-full-cirrus-cirrus-nimbo-regular.webp",
        "summary": "Value-focused firm coir mattress with breathable quilted outer fabric.",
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
        "summary": "Breathable rubberised coir mattress with plush comfort layer for cool coastal sleep.",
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
    "name": "Cirrus Caprina Latex",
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
    "id": "cirrus-caprina",
    "cod_enabled": false,
    "variantLabel": "Select Core Type",
    "singleDimension": false,
    "variants": [
      {
        "label": "Gel Memory + Latex",
        "price": 25316,
        "image": "assets/img/catalogue/cat-full-cirrus-cirrus-caprina-gel-memory-latex.webp",
        "summary": "Cooling gel memory foam paired with responsive latex foam for temperature-regulated sleep.",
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
        "summary": "Long-life high-resilience foam and natural latex luxury mattress with up to 18+2 year warranty.",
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
    "name": "Kurlon Activ 5 Zone",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-activ-5-zone.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "coir",
    "summary": "A 5-zone body adaptive layer delivers targeted support and enhanced spine support, while memory foam relieves pressure and ultra-soft knitted fabric stays naturally cool and breathable, for support that lasts night after night.",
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
    "summary": "Plush memory foam cushioning works together with Smart Grid Coir support to provide enhanced pressure relief, balanced comfort and dependable orthopedic support, delivering a sleep experience designed for everyday comfort and durability.",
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
        "summary": "Natural Smart Grid Coir delivers breathable comfort and dependable orthopedic support, while its durable construction helps maintain shape, stability and performance over time, making it an ideal choice for everyday comfort and support.",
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
        "summary": "Plush memory foam cushioning works together with Smart Grid Coir support to provide enhanced pressure relief, balanced comfort and dependable orthopedic support, delivering a sleep experience designed for everyday comfort and durability.",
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
    "summary": "Memory foam comfort layers combined with Ortho 3D support help reduce pressure points, improve overall sleeping comfort and provide dependable support, creating a sleep experience that feels comfortable.",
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
        "summary": "Thoughtfully designed comfort layers and reliable support come together to deliver consistent sleeping comfort, breathability and durability, making every night more relaxing while ensuring dependable.",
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
        "summary": "Memory foam comfort layers combined with Ortho 3D support help reduce pressure points, improve overall sleeping comfort and provide dependable support, creating a sleep experience that feels comfortable.",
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
    "id": "kurlon-springo",
    "cod_enabled": false,
    "variantLabel": "Select Spring Type",
    "singleDimension": false,
    "variants": [
      {
        "label": "Pocket Spring",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-springo-pocket.webp",
        "summary": "Individually encased pocket springs minimize partner disturbance while providing personalized support and pressure relief, helping each sleeper enjoy greater comfort, improved support and uninterrupted.",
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
        "summary": "Responsive Bonnell springs provide reliable support, lasting resilience and consistent comfort throughout the mattress, helping maintain shape over time while delivering a comfortable and refreshing sleep.",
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
    "summary": "Natural rubberised coir keeps the mattress cool and breathable while providing balanced back support, topped with an ultra-soft quilt for long-lasting, anti-sagging comfort every night.",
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
    "summary": "A premium gentle feel meets enhanced back support, as high resilience foam prevents a sinking feeling and breathable knitted fabric keeps you comfortable, with anti-skid fabric on the base.",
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
    "name": "Kurlon Pure Coir",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-pure-coir-essential.webp",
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
    "id": "kurlon-pure-coir",
    "cod_enabled": false,
    "variantLabel": "Select Tier",
    "singleDimension": false,
    "variants": [
      {
        "label": "Essential",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-pure-coir-essential.webp",
        "summary": "Firm Back Support, Naturally Cooler Cozy comfort with Soft Foam quilt Firmness & Support with Rubberized Coir Firm Support with STR8 Coir Pad Soft foam quilt Natural airflow for cooler sleep Firm Coir.",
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
        "summary": "Natural Airflow, Consistent Back Support Cozy comfort with Soft Foam quilt Breathable & Cool with Natural Rubberized Coir Posture maintainance with Rebonded Foam Soft foam quilt Natural airflow for cooler.",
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
    "name": "Kurlon Easy Plus",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-easy-plus-essential.webp",
    "price": 0,
    "stock": 8,
    "firmness": "soft",
    "type": "foam",
    "summary": "Designed with dual-side usability and balanced comfort layers, it offers versatility, dependable support and lasting comfort, allowing you to enjoy a sleep surface that adapts to your changing preferences.",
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
    "variantLabel": "Select Tier",
    "singleDimension": false,
    "variants": [
      {
        "label": "Essential",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-easy-plus-essential.webp",
        "summary": "A premium cushioning top and lightweight, durable construction make this mattress easy to handle, offering dual side usage along with anti-microbial and hypoallergenic protection.",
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
        "summary": "Designed with dual-side usability and balanced comfort layers, it offers versatility, dependable support and lasting comfort, allowing you to enjoy a sleep surface that adapts to your changing preferences.",
        "specs": {
          "Feel": "Medium Soft",
          "Construction": "Foam",
          "Warranty": "10 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      }
    ]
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
    "summary": "Soft, breathable fabric and a lightweight, durable build offer dual side usage, while anti-microbial and hypoallergenic properties help keep your sleep space fresh.",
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
    "name": "Kurlon Ortho Plus",
    "brand": "Kurlon",
    "category": "mattresses",
    "image": "assets/img/catalogue/cat-full-kurlon-kurlon-ortho-plus.webp",
    "price": 0,
    "stock": 8,
    "firmness": "medium",
    "type": "foam",
    "summary": "Smart Support, Lasting Comfort Polycoton knitted Fabric Body Zone Profiled High Resilience Foam High Resilience foam Airmesh botom fabric Natural & Breathable Fabric Long lasting support Body zone support.",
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
    "variantLabel": "Select Variant",
    "singleDimension": false,
    "variants": [
      {
        "label": "Standard",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-kurlon-kurlon-ortho-plus.webp",
        "summary": "Smart Support, Lasting Comfort Polycoton knitted Fabric Body Zone Profiled High Resilience Foam High Resilience foam Airmesh botom fabric Natural & Breathable Fabric Long lasting support Body zone support.",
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
        "summary": "Firm Support That Breathes Naturally Cozy comfort with Soft Foam quilt Smart Grid Coir Soft High Resilience foam High Resilience foam Airmesh botom fabric Natural Smart Grid Coir Adaptive Back Support.",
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
        "summary": "A pocket spring core responds independently to every movement, isolating motion so partners sleep undisturbed, while ergonomic support, beter pressure relief and optimal airflow keep the medium firm comfort.",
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
        "summary": "A natural latex layer provides responsive bounce, pressure relief and body contouring, while ergonomic support, enhanced airflow and motion isolation deliver a medium firm feel that supports every inch of you.",
        "specs": {
          "Feel": "medium firm",
          "Construction": "Foam",
          "Warranty": "10 Years",
          "Catalogue": "Kurlon 2026 South Zone"
        }
      }
    ]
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
    "summary": "Flip It, Sleep Your Way Polycoton knitted Fabric Soft PU Foam Body Zone Profiled High Resilience Foam High Resilience foam Polycoton knitted Fabric Natural & Breathable Fabric Be er Airflow Dual Side Usage.",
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
    "summary": "Balanced Comfort For Everyday Sleep Polycoton knitted Fabric Body Zone Profiled High Resilience Foam High Resilience foam Airmesh botom fabric Natural & Breathable Fabric Enhanced Airflow Perfect Spine.",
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
    "summary": "Firm high resilience foam delivers lasting orthopedic support for proper spine alignment, while soft knitted fabric keeps the surface fresh and airy, giving you a medium firm feel for restful sleep.",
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
    "summary": "One mattress, Two Comfort Levels knitted Fabric Soft PU Foam High Resilience foam knitted Fabric Soft Knitted Fabric Dual Side Comfort Strong Core Support Soft PU Foam.",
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
    "name": "Grande Advance Bed",
    "brand": "Godrej Interio",
    "category": "beds",
    "image": "assets/img/catalogue/cat-full-gi-grande-advance-bed.webp",
    "price": 0,
    "stock": 6,
    "summary": "Part of the Dura-wood (Sheesham) range series consisting of solid wood products. The bed has a sturdy look with classic vintage aesthetics, and a linear design wood cut that is the signature of this product family.",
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
    "summary": "The bed is well supported by a metal frame structure that makes this bed super strong and durable. The 2-drawer table offers enough storage for small daily-use items.",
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
    "summary": "Stylishly designed headboard with a contrasting and curved white panel adds elegance to your bedroom setting. When paired with the Genesys Series wardrobes, it offers a variety of customizable options to perfectly suit your storage needs.",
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
    "summary": "A very simple design that also gives priority to comfort, thanks to a completely cushioned headboard. The large storage underneath is separated into a drawer with box compartments, for ease of storing things depending on their frequency of usage.",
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
    "summary": "The sturdy Sheesham wood with its natural wood grain ensures durability and a warm, inviting look. The upholstered headboard (synthetic leather) with a sleek design provides a comfortable backrest.",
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
    "summary": "The Goldust V2 is an exciting mix of rustic charm and contemporary elegance. The set is crafted from high-quality Sheesham wood, ensuring durability and a natural, warm finish. Full pneumatic storage makes it easy to access the storage.",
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
    "summary": "Designed to grace contemporary interiors with clean, minimal aesthetics. The CNC pattern is an abstract representation of ripples dispersing from a triangle (apex) in the centre.",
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
    "summary": "The bed set comes in different variants of Queen and Single bed to cater to different needs. The understructure is made of steel channels that gives it strength and longevity.",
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
    "summary": "Great style and functionality blend together in the Alina Nx bed with its warm, Walnut finish and spacious storage. The tufted V-shape headboard creates visual interest and is upholstered in synthetic leather for easy cleaning.",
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
    "summary": "The Doze V3 bed makes a plush statement with its wide headboard accentuated by an open shelf nestled between two tufted cushions. The cushions can be dropped down revealing closed storage space. The wide ledge is handy for storing books, devices, or d\u00e9cor items.",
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
    "summary": "The contemporary design of the Zion bed, finished in Walnut, adds an indulgent warmth to any bedroom. Spacious storage compartments under the bed include hydraulic and manual type openings.",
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
    "summary": "An elegant bed that comes with clean edges and a minimalistic headboard, which efficiently uses space without compromising on function. Bed structure consists of a metal frame that provides strength and stability.",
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
    "summary": "The Oaklyn Bed brings a sense of warmth and order to your bedroom. Rich wood tones create a restful setting, while the dual-tone headboard and clean lines keep the look fresh and uncluttered.",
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
    "summary": "The Cove Bed welcomes you with a feeling of comfort the moment you walk in. Made from high-quality rubberwood, it feels solid and reassuring, built for everyday living.",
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
    "summary": "The Sketch bed is charming and durable, with beautifully carved designs on the head and tailboards. Made from solid rubber wood, ensuring strength and resistance to fungus, moulding, and bacteria.",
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
    "summary": "The Zyne series brings calm, minimalist elegance to any bedroom. The dresser features clean lines, a subtle finish, and generous storage that maintains visual openness.",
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
    "summary": "The Conflux is a harmonious fusion of aesthetics and functionality. The stylish headboard with twin cushions makes sitting more comfortable while watching TV or reading.",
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
    "summary": "The impressive design of the Elys bed with its warm wood- like finish adds warmth and style to the bedroom. The headboard has convenient storage with two shelves and a top ledge for organizing books, phones, and personal items.",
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
    "summary": "The Stud bed is an attention- grabbing design that adds a touch of sophistication to any bedroom setting. An ergonomically-designed headboard with a subtle incline and cushioning offers optimal comfort in a sitting position.",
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
    "summary": "With its sleek and modern design, the Chime bed adds elegance to your bedroom. The PVC foiled headboard in a neutral shade features vertical lines resembling a flute wind chime.",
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
    "summary": "Experience comfort with the Solara Nx Bed's plush quilted headboard, thoughtfully inclined to support your back while sitting up. The headboard is elegantly upholstered in soft synthetic leather with piping details.",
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
    "summary": "The Zenith Bed features a robust low-profile, flat-panel design that fits seamlessly into compact spaces, studios, or guest rooms. Its open headboard includes two compartments ideal for books, d\u00e9cor, or everyday essentials.",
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
    "summary": "A simple and minimal look for those who want their bedroom space to be more open and decluttered. Metal structure provides durability while making it super easy to maintain.",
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
    "summary": "Lumin is designed to brighten your everyday living with light, comfort, and smart functionality. With wireless charging side tables, Lumin transforms your bedroom into a serene, intelligently designed retreat.",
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
    "summary": "Godrej Interio Kyro Bed. Engineered for lasting bedroom comfort and sturdy structural support, backed by official Godrej Interio manufacturer warranty and showroom support.",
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
    "summary": "This bed combines comfort and elegance with fully upholstered panels and a petal-inspired silhouette on the headboard and tailboard. Complete the bedroom with matching wardrobe, dresser, and bedside table options.",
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
    "summary": "The Muse bed blends comfort and style with a quilted upholstered headboard and tailboard, creating a cosy, inviting look. It features lift-up or pull-out storage for practical organisation, and distinctive rounded corners for a softer aesthetic.",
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
    "summary": "The Elio Bed brings together lightness and comfort in a clean, modern design. Its distinctive fully upholstered form feels soft and cohesive, while the base with a 4-inch clearance creates a gentle floating effect that makes the room feel more spacious.",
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
    "summary": "The Summit bed combines contemporary design with practical functionality. Fully upholstered with a soft-touch finish, it features three storage compartments, rounded corners, and a unique quilted headboard with subtle peaks and valleys for a refined, textured look.",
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
    "summary": "The Rubik bed blends style and practicality with a fully upholstered, soft-touch finish. It features three storage compartments, rounded corners, and a unique quilted headboard for a distinctive look.",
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
    "summary": "The Celestia bed combines elegance and functionality with a fully upholstered, soft-touch finish. Featuring three storage compartments, child-friendly rounded corners, and a subtle single-stitch detail on the headboard and tailboard, it offers a minimalist, refined look.",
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
    "summary": "Stylish and functional, the Electra NX headboard seamlessly integrates with contemporary bedrooms, with its twin cushions that neatly conceal storage.",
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
    "summary": "The sleek design of the Stash NX headboard is both stylish and functional. A high-gloss PU frame with soft microfibre cushion provides a comfortable backrest. Wooden accents on the side add warmth. Headboard is tilted and offers a clever pull-down storage option.",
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
    "summary": "The Willow NX headboard has angled soft-foam cushioning that provides a comfortable back support while leaning against it. The Willow NX headboard also has drop-down storage that is a clutter-free option to store items, within easy reach.",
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
    "summary": "Stylish, clean lines of this headboard can fit in any type of interior style. The headboard is upholstered providing cushioned support while leaning back. The open compartments provide storage space for mobiles and accessories.",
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
    "summary": "The Trove NX headboard has grey sliding panels concealing a convenient storage space to store personal belongings as well as an open shelf to keep books and knick-knacks.",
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
    "summary": "The classic design of the Verona NX headboard blends well with contemporary bedroom interiors. The synthetic leatherette cushions in beige exude a sophisticated look, creating a striking contrast with the rich wooden backdrop.",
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
    "summary": "The soothing finish and colour of Sonoma Oak and Cinnamon gives the Eudora NX bed a warm and comfy look. With a matching bedside table and dresser, the set has a timeless appeal that never goes out of style and can go well with a variety of interiors.",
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
    "summary": "The complete set is not only coloured like a chocolate, but the headboard and other pieces are moulded like one too. Pair with a matching wardrobe, dresser, study table, chest of drawers or side tables to give your room personality and to fulfil multiple functions.",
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
    "summary": "The Trio NX headboard features three beautifully coordinated cushions in neutral hues and varying sizes, strategically arranged to create a harmonious blend. The cushions make a comfortable backrest when in sitting position.",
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
    "summary": "Reve is a cosy, imaginative space where children feel safe, confident, and endlessly curious. The Reve bed creates a snug, comforting nook where stories unfold. With rounded edges it offers safety for children to play and move around freely.",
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
    "summary": "The curved edges of the bed not only add to its aesthetics, but also enhance the safety of the bed. Now, your kids can play around without getting wounded on the sharp edges. The smooth finish looks exceedingly classy.",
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
    "summary": "The metallic structure and thin legs come together to form a bed that gives the illusion of space. The Black colour of the bed makes it stand out.",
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
    "summary": "The EQ range of products are inspired from the concept of Emotional Quotient, hence the name 'EQ'. These products are made with a combination of tubular steel, particle board and sheet metal.",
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
    "summary": "A stylish metal bed with tall curving head and footboards. Thick and slender metal rods with curved shapes create a visually pleasing and safe design without sharp edges.",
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
    "summary": "The traditional and evergreen piece of furniture that has been a part of Indian homes for long, now with a touch of minimal design. Ideal for living spaces, guest rooms or other compact spaces, with the option of using it for seating or as bed.",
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
    "summary": "Pure leather upholstery that stretches and moulds to the shape of the individual frame without sagging, losing form, cracking, or peeling. Recron-filled high backrest that supports the entire body along with the shoulder and head for enhanced comfort.",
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
    "summary": "Elevated sofa upholstered in pure leather in prominent touch points. Designed with special attention to ergonomics. Understructure made of a solid wood frame with a plywood cross-section.",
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
    "summary": "The Fluffy is a luxurious sofa crafted with durable materials to ensure long-lasting quality. Broad, rounded armrests with soft foam seating provide ergonomic comfort, perfect for a quick nap.",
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
    "summary": "Distinct-looking mid-back sofa with a curved backrest and angular wooden armrests. Crafted from long-lasting Sheesham wood, making it extremely sturdy and resilient to insects, fungus, and mold.",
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
    "summary": "The Vesta Sofa is imagined as a contemporary hearth, bringing warmth, calm, and connection into modern living spaces. Softly inward cushions create an embracing form, balanced by slim metal legs for a light presence.",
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
    "summary": "The Zenara sofa reimagines the high-back design with a lighter, more open presence. Its full backrest provides steady, supportive comfort, while soft, breathable upholstery creates a welcoming feel for long seating sessions.",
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
    "summary": "The soft, enveloping form with generously curved arms gives the Chubby sofa a sculpted presence. Its high back offers plush comfort with reliable lumbar support, while deep cushioning creates a nest-like feel.",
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
    "summary": "Solid acacia wood and a lifted frame give the Lavana sofa a subtle yet distinctive presence, blending seamlessly into everyday life. A lower backrest invites relaxed, sideways conversations.",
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
    "summary": "The Ristova sofa brings mid- century modern charm into living spaces. Crafted in solid acacia wood with elegant cane detailing, it feels compact, airy, and visually light.",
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
    "summary": "Robust rubberwood frame. Easy-to-maintain PVC upholstery. Demarcated seats with clean stitching lines. Soft foam for sinking feeling.",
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
    "summary": "The Eminent sofa delivers comfort with its high backrest, cushioned Recron fill, and angular lumbar support that gently engulfs the body. Pocket springs and soft foam create a bouncy yet sinking seating feel.",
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
    "summary": "The Celestial sofa surrounds you in deep comfort with its high, Recron-filled backrest that supports the head and body effortlessly. Pocket springs and plush foam create a soft, relaxing sink-in feel.",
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
    "summary": "The Adore sofa offers a minimalistic design with a soft, sinking comfort that gently engulfs the body. Smooth upholstery feels cool to the touch, while demarcated cushions and clean stitching add sophistication.",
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
    "summary": "The Zeftig sofa stands out instantly with its plump, generously cushioned seats and softly sculpted waterfall armrests that flow seamlessly into the frame. Designed for deep, sinking comfort with balanced mid- back support, it invites long hours of relaxation.",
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
    "summary": "High quality multi-step specially-treated plywood sofa frame that is termite and bug-resistant. Contemporary two-tone PVC upholstery that is cool to touch, abrasion resistant, and easy to maintain.",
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
    "summary": "The Paradise sofa with its soft foam cushions offer a plush and relaxing seating experience. The high-backrest provides ergonomic support for your back and body.",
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
    "summary": "Experience luxurious comfort in the generously cushioned and wide-armed Opulence sofa. The high backrest provides good support for you to lean back and relax.",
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
    "summary": "The Lift Up's innovative design with a lift-up mechanism that has storage space inside. An ideal space-saving solution. Portable, self-supporting back cushions allow custom sofa configuration.",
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
    "summary": "The Ecstatic Sofa blends cool comfort with stylish versatility. Smooth, soft upholstery feels refreshing against the skin.",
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
    "summary": "A perfect blend of form and function, the Pebby Sofa offers spacious seating. Wide armrests hold snacks, laptops, or offer extra seating for a kid.",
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
    "summary": "The Canopy Sofa: Where style meets teddy bear comfort. Thick, plush cushions offer a sink-in, cloud-like comfort you'll never want to leave.",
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
    "summary": "Designed to be your favourite unwind spot, the Beaver Sofa's soft wrinkled backrest adds cosy charm to living spaces. Ultra-soft upholstery in soothing shades and versatile layouts, including a chaise, invites long lounging.",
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
    "summary": "The Fleur Sofa is like a warm welcome at the end of a long day. Rolled arms add a classic, elegant touch and extra arm support.",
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
    "summary": "Make room for more with the spacious 5-seater Pinstripe Sofa. Unique self-designed fabric adds exclusive texture and personality.",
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
    "summary": "Meet Bow: two roomy 2-seaters linked by a stylish corner table for flexible lounging and socialising. Soft backrests offer deep relaxation, while pocket springs ensure buoyant comfort in every seat.",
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
    "summary": "The Metosa sofa combines clean, contemporary styling with thoughtful everyday functionality. Designed to pack compactly, it makes transportation, handling, and delivery remarkably easy.",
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
    "summary": "The Sitnix sofa blends plush comfort with practical design for modern homes. Its compact flat-pack construction makes transportation, handling, and assembly simple and efficient.",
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
    "summary": "The dual-toned Rollista sofa balances a light, contemporary look with smart, space-saving functionality. Designed to pack compactly, it is easier to transport, move through tight spaces, and set up at home.",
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
    "summary": "The Epic sofa stands out with its vibrant two-tone blend of fabric and syn- leather, creating a stylish, attention-grabbing look. A cushioned headrest and mid-back design offer comforting support. Soft foam and rounded armrests provide a gentle sink-in feel.",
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
    "summary": "The Solace sofa brings understated elegance to the living room, with neutral tones that complement a variety of interiors. Its mid-height backrest offers support up to the shoulders, while soft foam cushioning across the seat and back creates a comfortable place to unwind.",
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
    "summary": "With its clean lines and boxy silhouette, the Quadrate sofa brings a crisp, contemporary character to the living room. Built on a solid wood frame, the sofa offers dependable sturdiness and durability.",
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
    "summary": "Warm tones and a sophisticated silhouette give the Jive sofa an inviting, contemporary appeal. A mid-height backrest offers shoulder-level support, complemented by soft foam cushioning and flat ergonomic armrests for everyday comfort.",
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
    "summary": "Backrest with a horizontal stitch line gives a comfortable cushioned look. Compact, contemporary design that leaves enough space for other furniture and is easy to maintain.",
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
    "summary": "Crafted with Pinewood obtained from the forests of New Zealand, the frame of the sofa is treated to be knot-free and termite-resistant, increasing its durability. From cosy living rooms to large spaces, the versatile design allows for unique styles and corner arrangements.",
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
    "summary": "Seasoned solid wood frame having undergone multi-step treatment for protection against termites and bugs. High quality synthetic leather upholstery that can be easily cleaned using only a piece of cloth.",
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
    "summary": "Minimal, angular backrest meets eye-catching plump seating with generous back that let you lounge with a bit of support. Sturdy understructure made of pinewood with plywood cross-section.",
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
    "summary": "High-back sofa offering firm lumbar support for comfortable upright or casual seating. Broad seating space plus longer length of the 3-seater makes it ideal for napping or relaxed lounging.",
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
    "summary": "A perfect solution to all types of seating needs. Console is deep enough to store books, remotes, laptop bags etc. 100% polyester fabric with natural linen-like appearance.",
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
    "summary": "Sturdy framework made of solid wood for greater longevity. Generously cushioned backrest with rounded armrests for comfort seating.",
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
    "summary": "Comfortable and stylish, the Glee sofa's compact and contemporary design leaves enough space for other furniture in your living room. Generously cushioned backrest and rounded armrests create a relaxing and inviting experience.",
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
    "summary": "The Aspire sofa's mid-back designer backrest with tufts and clean stitching creates a visually appealing and modern look. Rounded armrests and soft foam seating offer ultimate relaxation and ergonomic support for working on your laptop or chilling.",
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
    "summary": "Aesthetically pleasing, mid-back designer backrest with tufts and clean stitching. Rounded armrests with soft foam seating provide ergonomic comfort.",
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
    "summary": "Fine craftsmanship with pinewood understructure. Attractive form with sleek, soft, waterfall edge armrests. Soft seat and back cushions with fabric upholstery that allows skin to breathe.",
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
    "summary": "The Pangram features dual-toned sofas designed to become the focal point of your living space. Multiple configurations allow custom layouts.",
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
    "summary": "The Vespera sofa's foam-filled cushions provide a soft and plush seating experience. Versatile design allows for multiple configurations, making it easy to customise the sofa to fit your space and preferences.",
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
    "summary": "A combination of geometrical yet curvilinear design, with excellent fit, finish, and aesthetics. Solid rounded armrest facilitating good body posture while sitting.",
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
    "summary": "The Indulge sofa combines style and functionality. Backrest and armrests adjust to preferred position for maximum comfort.",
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
    "summary": "The Olan sofa bed is a stylish, multi-functional solution for modern homes. By day, it's a chic 3-seater sofa with soft fabric comfort and fluted synthetic leather accents; by night, it unfolds easily into a cosy bed for two with mattress-like fabric.",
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
    "summary": "An innovative solution with storage for compact space, and living rooms. Transformation from sofa to bed or bed to sofa is smooth, safe, and requires only a light pull, making it kids- or elder-friendly.",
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
    "summary": "Modern, minimalistic diwan- cum-bed suitable for evolving urban lifestyles. The system effortlessly pulls out rollers. Magnets keep a closed pull-out storage system in place.",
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
    "summary": "The Denite sofa bed is the ultimate solution for compact living, combining style, comfort, and versatility. By day, it's a sleek 3-seater sofa with cosy seating; by night, it transforms into a spacious bed for two with soft, breathable mattress fabric.",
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
    "summary": "When every square foot counts, the Cubed Sofa Bed converts from a chic sofa to a comfy bed in seconds, no tools needed. Cube-shaped cushions offer plush, mattress-like softness with cloud-like sink-in comfort.",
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
    "summary": "The L-shaped design of the Luster recliner offers more seating than most recliners, creating an inviting social space. Easily adjust the motorized recliner with the touch of a button for maximum reclining comfort.",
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
    "summary": "The Swing recliner's contemporary design with elegant lines and recliner functionality offers both comfort and style. Upholstered with superior finishing in a cool-to-touch polyester fabric with soft foam.",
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
    "summary": "Composite leather upholstery with pure leather at touchpoints and synthetic leather at non-touchpoints, making this sofa highly durable, breathable, and aesthetically appealing. The maximum reclining inclination is 140 degrees.",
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
    "summary": "Smooth and noiseless reclining mechanism which can be adjusted at any angle as per the requirement of the user. The maximum reclining inclination is 140 degrees. Rocking and swivel mechanism in one-seater adds to the functionality.",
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
    "summary": "The Ebb recliner's sleek design and high-quality fabric upholstery provide a luxurious seating experience. Power-controlled recliner function allows you to find a comfortable position, watching TV, on your laptop, or reading.",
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
    "summary": "Built for those who take their me-time seriously, the Ohio Recliner is your personal comfort zone. Reclines smoothly from upright to full-flat with a gentle rock for added relaxation.",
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
    "summary": "The Omak Recliner is ideal for those seeking premium comfort. Dual-tone elegance: easy-clean leather headrest + soft velvet body.",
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
    "summary": "The Nurest's stylish design and top-grain soft leather upholstery provide an indulgent seating experience. The recline function adjusts to preferred position, allowing you to relax and unwind after a long day.",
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
        "summary": "The Nurest's stylish design and top-grain soft leather upholstery provide an indulgent seating experience. The recline function adjusts to preferred position, allowing you to relax and unwind after a long day.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Nurest Rocker",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-nurest-rocker.webp",
        "summary": "The Nurest Rocker is made for slow moments, with a plush seat and a generous design that invites you to settle in and stay awhile. A smooth recline, gentle rocking motion and 360\u00b0 swivel let you move effortlessly between sitting, lounging and relaxing.",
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
    "summary": "The Glide recliner combines effortless relaxation with contemporary styling and thoughtful ergonomics. Touch-controlled power reclining and a smooth, noiseless mechanism let you find your preferred lounging angle with ease.",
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
    "summary": "The Slow recliner brings everyday comfort to the forefront with a deep, sink-in seat designed for relaxed lounging. Breathable, twill-textured upholstery adds a soft, tactile finish.",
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
    "summary": "The Raffin Work Desk transforms from a stylish coffee table to an elevated desk, perfect for working from home or casual meals. Circular top suits laptops, coffee, or snacks during breaks.",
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
    "summary": "The Raffin Coffee Table's curves create harmony, making any room feel inviting and relaxed. Sliding circular panel offers versatile surfaces for laptops, drinks, or d\u00e9cor.",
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
    "summary": "Simple yet sleek design that can complement the existing d\u00e9cor of your living space, and blend well with your choice of sofas and couches. Easy access shelf neatly tucks away all your essential titbits like magazines and board games, and maintains the aesthetic of your room.",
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
    "summary": "Ultra-modern combination of wood and glass, specifically shaped and engineered to give it stability. Now, your drinks won't spill as easily in case of accidental tugs and yanks. Good ground clearance enables easy cleaning.",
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
    "summary": "Rubberwood understructure with a 12mm tempered glass top. MS sheet at the base, with a laser-cut floral design, can be used as a display shelf.",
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
    "summary": "Modern enough to give an edge, and subtle enough to blend in seamlessly with modern or traditional d\u00e9cor styles. Crafted with a notch for opening, the drawer is free of protruding handles giving clearance for other furniture.",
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
    "summary": "Rectangular contemporary unit in a solid finish that can pair well with the rest of your furniture, regardless of the style of your home. Added storage with two open shelves, a closed wide shelf with a white cover, and a big closed shelf.",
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
    "summary": "Sturdy Sheesham wood frame, solid wooden legs, and tempered glass top. Luxurious aesthetic that is neatly lined with the form and shape of the table.",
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
    "summary": "Simple is better. It is especially true for this table which stands out due to its simplicity, making for a pleasant addition. There is nothing more fitting than a coffee table in a cappuccino colour. It catches the eye in any space.",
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
    "summary": "Sophisticated walnut finish, neat corners, and curved legs add an ethnic charm to spaces. Sturdy durable rubberwood understructure with HDHMR tabletop.",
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
    "summary": "Made of durable toughened glass, it flaunts a robust structure with a load-bearing capacity of 40 kgs. Inspired by a love for simplicity and the orient, this beautiful piece comes with a side display niche as well as with open storage.",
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
    "summary": "High load-bearing capacity of 40 kgs without compromise on design aesthetics. Minimalistic design with a combination of closed and open storage.",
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
    "summary": "Accord can up the style quotient of any living space. The modern, clean design exudes a fresh and airy ambiance. Versatile large span design in a neutral colour that can be styled with ease.",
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
    "summary": "A sleek table with generous storage space suitable for various storage needs. Storage shelves on each end complement the central display space with toughened glass on top.",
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
    "summary": "Concealed, spacious dual drawer that slides both ways for easy access on either side. Tabletop and drawer panel have similar marble finishes creating a near-monolithic look.",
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
    "summary": "Inspired by the beauty of marble vases, this black-tinted tabletop harmoniously binds with the understructure in a marble finish. The bold use of curves creates interesting spaces for display and storage.",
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
    "summary": "The brown-tinted tabletop made of toughened glass aesthetically overhangs a niche shelf creating a tiered look. The bottom structure flaunts ample storage with concealed drawers and display spaces on both sides.",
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
    "summary": "A unique blend of geometrically-split shelves contrasted with warm, wood-grain and ivory finishes. The minimalistic design inserts into any context and is built with quality craftsmanship to last long.",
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
    "summary": "Using the design principle of repetition, Reson combines the elements of wood and metal and the playful use of curves. Generous open storage space with an asymmetrical bottom shelf adds to the aesthetics.",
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
    "summary": "Garcia beautifully blends the grace of black marble with captivating wood patterns, in a striking high-gloss finish that is easy to maintain. The design is sleek and linear with plenty of shelf storage space. A shelf each is accessible on three sides.",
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
    "summary": "A coffee table that can transform into a dining/ study table. The top panel mounted with table lift-up mechanism allows it to convert into a multi-purpose table.",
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
    "summary": "The tabletop of tinted, toughened glass lends elegance and sophistication to any living setting. The curved wooden edges softly define both ends and act as a safeguard for kids.",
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
    "summary": "Innovative in design, the Jaxon corner table features a removable panel and compartments for cable organization. Keep a clutter-free workspace with all your cords neatly hidden while still easily accessible.",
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
        "summary": "The Jaxon Compact coffee table features a unique extendable tabletop that can be lifted. The walnut finish adds a warm and natural touch to the table, complementing various interior styles.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Standard",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-jaxon-coffee-table.webp",
        "summary": "Innovative in design, the Jaxon corner table features a removable panel and compartments for cable organization. Keep a clutter-free workspace with all your cords neatly hidden while still easily accessible.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Large",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-jaxon-large-coffee-table.webp",
        "summary": "The Jaxon Large coffee table features an innovative lift-top design. Dual tabletops can be easily lifted, providing a versatile surface for two people, whether working, dining, or studying.",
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
    "summary": "The Milee coffee table is a stylish addition to any living room, designed for two users with an extendable lift-up feature. Easily transform the table to a functional surface for dining, working, or studying.",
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
        "summary": "The Milee coffee table is a stylish addition to any living room, designed for two users with an extendable lift-up feature. Easily transform the table to a functional surface for dining, working, or studying.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Coffee & Dining",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-milee-coffee-dining-coffee-table.webp",
        "summary": "The Milee Gazibo convertible coffee table transforms from a sleek coffee table into a spacious four-seater dining table with ease. Whether you need a surface for working, dining, or socializing, this table offers versatility.",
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
    "summary": "The Axil Coffee Table makes a bold statement with its striking circular form, crafted in solid wood and finished in a deep black stain. Sculptural yet versatile, it anchors any room with quiet confidence.",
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
    "summary": "The Elo Coffee Table is crafted from solid mango wood and designed to feel stable, reliable, and visually distinctive. Its bold triangular tabletop adds contemporary character, while the warm brown finish enhances everyday living spaces.",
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
    "summary": "The Aira Coffee Table blends cloud-like lightness with grounded strength. Its sculptural curves create an airy silhouette, while the solid wood base adds warmth and stability.",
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
    "summary": "The Kiva Coffee Table blends modern simplicity with classic ease. Its spacious top, framed by a subtle raised edge, keeps essentials neatly in place, while the lower shelf offers convenient everyday storage.",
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
    "summary": "The Nura Coffee Table is crafted from solid mango wood and finished in a warm, natural shade that feels calm and timeless. Its sculptural panel-style base replaces traditional legs, offering a bold architectural look with stable support.",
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
    "summary": "The Ruvo Coffee Table is crafted from solid mango wood and finished in a deep brown shade that feels refined and contemporary. Its distinctive base combines sculpted wooden panels with slim vertical supports, creating a balanced, architectural look.",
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
    "summary": "The Ember Coffee Table is crafted from solid mango wood and finished in a warm brown tone that feels inviting. Its rounded tabletop and gently curved panel base create a soft, sculptural presence with stable support.",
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
    "summary": "The Eira Coffee Table features a travertine stone top with a refined surface and natural texture that feels timeless. Highly durable, it handles everyday use and spills with ease while remaining naturally cool and heat resistant.",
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
    "summary": "The Liora Coffee Table is crafted to evoke a warm, earthy feel, bringing natural richness into the living space. Its sculptural conical base creates a strong architectural presence while providing stable, dependable support.",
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
    "summary": "The Nami Coffee Table is crafted from solid mango wood with a warm, natural finish. Its asymmetrical base pairs a solid cylindrical support with a slim vertical leg, creating a sculptural yet balanced structure.",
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
    "summary": "The Orrin Coffee Table pairs a dark Emperador marble top with solid mango wood legs. Its low-height design with short, sturdy legs keeps the table close to the seating, making it comfortable for relaxed lounging and easy reach.",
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
    "summary": "The Tessel Coffee Table is a quiet sculpture of balance and connection. Two offset squares support angled lines that rise like woven geometry beneath a clear circular glass top.",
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
    "summary": "The Aspen Coffee table's white porcelain tile top with a soft marble pattern offers a refined look while letting you enjoy everyday moments without worry. From coffee cups to casual snacks, the porcelain surface handles it all, making small spills quick and easy to clean.",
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
    "summary": "The Lumi Coffee Table features a smooth white marble top that offers generous space for books, drinks, and casual hosting. A sculptural mango wood base with curved panels echoes the round silhouette.",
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
    "summary": "Crafted from acacia wood, the rich, deep finish brings warmth and character to the living room. A subtle marble pattern top is complemented by an embedded wooden panel and gold-plated decorative inlays add a refined accent to the table's understated design.",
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
    "summary": "The Tova Corner table is one of those pieces that quietly fits in everywhere. Made from solid acacia wood, it is sturdy and dependable, with a warm, earthy presence.",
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
    "summary": "Sophisticated walnut finish, neat corners, and curved legs add an ethnic charm to spaces. Sturdy durable rubberwood understructure with HDHMR tabletop.",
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
    "summary": "Tall, dark, and handsome- looking corner table with sleek tripod metal legs and a disc-shaped metal top. Ideal beside a sofa for easy access and less ground space, making it a good fit for corners as well.",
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
    "summary": "Troika, which means a team of 3 working together, was the name inspired by the functionality of the tripod legs that join together to support the top. Available in two heights and tabletop widths, that can be used individually or nestled together.",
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
    "summary": "Luxurious aesthetic with clean lines, form, and shape. Versatile glass top in a neutral colour, contrasted with darker legs in Walnut shade.",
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
    "summary": "The Octane Display Unit is designed as a framework for personal expression, where structure meets creativity. Its open, grid-like geometry feels light yet stable, creating visual order without feeling rigid.",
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
    "summary": "Cinq is a modern storage system that shapes your living room with quiet confidence. Its sleek modules, set on airy tubular steel frames, blend function and style effortlessly.",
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
    "summary": "Perfect home for media essentials in the PLT make of the Meraki Display Unit. Cleverly designed with a curved detail at the lower rear side to account for wall skirting.",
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
    "summary": "The Good Charms units feature a marble-patterned top that adds a polished finish, and deep rich wood tones that are beautifully complemented by gold-plated decorative inlays. Gently rounded sides soften the unit's silhouette, lending it a sculptural, contemporary appeal.",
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
    "summary": "The Reve display unit turns everyday essentials into a cheerful, easy-to-reach showcase. Open shelves help children neatly store books, toys, and tiny treasures while encouraging independence.",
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
    "summary": "Durable media unit made from quality materials with excellent fit and finish, in a classic design with contemporary aesthetics. Economical solution for compact as well as large living rooms.",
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
        "summary": "Durable media unit made from quality materials with excellent fit and finish, in a classic design with contemporary aesthetics. Economical solution for compact as well as large living rooms.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Large",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-display-expo-large.webp",
        "summary": "Durable media unit made from quality materials with excellent fit and finish, in a classic design with contemporary aesthetics. Economical solution for compact as well as large living rooms.",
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
    "summary": "Classic design media unit with contemporary aesthetics made from quality materials, and with excellent fit and finish. Durable and economical solution for compact as well as large living rooms.",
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
        "summary": "Classic design media unit with contemporary aesthetics made from quality materials, and with excellent fit and finish. Durable and economical solution for compact as well as large living rooms.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Unit 2",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-display-media-unit-2.webp",
        "summary": "Contemporary media unit in a classic design, made from durable materials with excellent fit and finish. Value-for-money solution for compact as well as large living rooms.",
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
    "summary": "Value for money without compromising on design and build quality. Minimal design with contemporary aesthetics. Thoughtfully-designed proportions, a compact solution for urban homes.",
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
    "summary": "Home entertainment centre ideal for urban homes with a taste for finer things in life, with the promise of Godrej quality and durability. A neo-modernistic product range that truly stands apart, and breaks the modernism trend of straight edges and sharp lines.",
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
        "summary": "Home entertainment centre ideal for urban homes with a taste for finer things in life, with the promise of Godrej quality and durability. A neo-modernistic product range that truly stands apart, and breaks the modernism trend of straight edges and sharp lines.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Series Set",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-alessa-series-display-unit.webp",
        "summary": "Godrej Interio Alessa Series Display Unit from the official 2026 Living Room Collection, backed by manufacturer warranty and showroom support.",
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
    "summary": "All-in-one solution, as a media unit plus display unit with concealed and open storage. Minimal design and details that are timeless, adaptable, and elegant.",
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
        "summary": "All-in-one solution, as a media unit plus display unit with concealed and open storage. Minimal design and details that are timeless, adaptable, and elegant.",
        "specs": {
          "Collection": "Godrej Interio Living Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Series Set",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-osiris-series-display-unit.webp",
        "summary": "Godrej Interio Osiris Series Display Unit from the official 2026 Living Room Collection, backed by manufacturer warranty and showroom support.",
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
    "summary": "Contemporary home entertainment range in a symmetric design, balanced well with material finishes and thoughtfully-placed warm lights. The sturdy TV unit offers concealed wire management that can fit up to a 65-inch TV.",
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
    "summary": "Home entertainment centre designed to cater to the refined aesthetics of urban homes, with the promise of Godrej quality and durability. Add minimal, contemporary aesthetics that combine simple forms that blend into both modern and traditional homes.",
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
    "summary": "The Celestine V2 with its sleek, geometric design and dual-toned wooden finish easily captures visual interest. Beautify the unit with your favourite d\u00e9cor items and tuck knick-knacks away behind closed storage.",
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
    "summary": "This almirah comes with a locker for your important documents, valuables, and things you don't want your kids to stumble upon. The locker also includes a secret compartment for additional safekeeping.",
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
    "summary": "2-door steel wardrobe that has been updated for contemporary homes and needs. The product stands out with its vibrant colours, changing the perception towards steel wardrobes.",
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
        "summary": "2-door steel wardrobe that has been updated for contemporary homes and needs. The product stands out with its vibrant colours, changing the perception towards steel wardrobes.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Premium",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-aceline-premium-wardrobe.webp",
        "summary": "A striking addtion to any space, this classic 2 door steel wardrobe is crafted in premium steel and available in vibrant colours. Slam-shut locking system for convenience and security.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Digital Printed",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-digital-printed-range-aceline-wardrobe.webp",
        "summary": "The Aceline wardrobe brings nature into your bedroom, combining tropical prints with modern aesthetics. Superior quality digital prints for bright colours and a clear and sharp finish.",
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
    "summary": "Sleek design with knock-down construction, Neolite is easy to assemble. It has a flushed handle with a slam-shut locking mechanism and comes with the added benefit of a locker.",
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
    "summary": "The almirah with a clever, slim design that maximises storage using minimum floor space. Seamless integration of extra adjacent units at par with the aesthetics of wooden cabinet carpentry.",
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
    "summary": "The versatile StorEase range of home storage units add style and function to any room. Shelving system allows you to tailor storage to your needs, including hanging rods.",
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
    "summary": "The Orane Wardrobe is a modern storage solution crafted from premium steel for lasting strength and everyday reliability. Designed with multiple shelves, hanging space, and a secure internal locker, it keeps clothing and valuables neatly organised.",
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
    "summary": "Ultraline Wardrobes blend sleek modular design with CRCA steel durability. Secure valuables with an integrated locker. Fixed shelves and hanging space organise essentials.",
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
    "summary": "Sturdy steel children's wardrobe with an enchanting illustrated front. Kid-friendly, low-height hanging rod for easy access and independence.",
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
    "summary": "The Slidease wardrobe has clean lines, streamlined handles, and a modern design making it a stylish addition to any bedroom. Smooth sliding shutters save space while offering easy, hassle-free access.",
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
    "summary": "Steel wardrobe with a contemporary look and feel. Ideal for youngsters who don't need a locker, and only require minimal shelves to organize their belongings.",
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
        "summary": "Steel wardrobe with a contemporary look and feel. Ideal for youngsters who don't need a locker, and only require minimal shelves to organize their belongings.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "4SH (4-Shelf)",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-4sh.webp",
        "summary": "Godrej Interio Slimline Steel Wardrobe 4SH (4-Shelf). Designed for organised home storage with durable construction and sleek finishes, backed by official Godrej Interio manufacturer warranty and showroom support.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Blend",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-blend.webp",
        "summary": "A 3-door wardrobe with an integrated dresser, offering a complete storage and dressing solution for modern homes. Designed for efficiency, it features an all-in-one storage configuration with a locker, removable baskets, and hidden skirting storage.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Dual",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-dual.webp",
        "summary": "This 2\u2011door wardrobe with an integrated dresser provides a complete storage and dressing solution for modern homes. It includes drawers, a full- length mirror, and a well- planned interior with shelves, hanging space, and a locker.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Minor 2S",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-minor-2s.webp",
        "summary": "This variant of Slimline Minor locker keeps your large valuables, items, and boxes safe and secure. Has a compact design that fits into any corner of a room.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "XL 2-Door",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-xl-2-door.webp",
        "summary": "Maximise storage space with the Slimline XL 2 Door welded wardrobe, designed to optimise every inch. Aesthetically appealing and built to last with a locker, ample storage for hanging and stacking.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Digital Printed",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-digital-printed-range-slimline.webp",
        "summary": "The sleek Slimline wardrobe gets a refreshing update with vibrant prints to brighten your bedroom. Superior quality digital prints for bright colours and a clear and sharp finish.",
        "specs": {
          "Collection": "Godrej Interio Home Storage Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "With Dresser",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-slimline-dresser.webp",
        "summary": "A compact storage solution with intelligent design, the Slimline Dresser fits elegantly into any bedroom setting. Wide dresser top, closed cabinet, and two lockable drawers for organised storage.",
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
    "summary": "A sturdy welded steel construction with smooth-sliding shutters and sleek handles lend a clean, contemporary feel while ensuring effortless access. Thoughtfully planned interiors pair a hanging section with multiple shelves to keep clothing and essentials neatly organised.",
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
    "summary": "The Looper dining table is built with a seamless looped base of curved steel tubes that creates a clean, sculptural form, while providing generous legroom. The rounded rectangular glass top and generously spaced frame make it a practical fit for everyday dining.",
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
    "summary": "Modern 6-seater dining table with sleek tempered glass top and chrome-plated steel frame. Transparent glass adds light, making spaces feel open and airy.",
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
    "summary": "The Quenie Dining Table's striking black glass top reflects light, adds depth and drama to dining spaces. Minimalist lines keep the room feeling airy and uncluttered.",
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
    "summary": "The Classy Dining Table's sleek black, tempered glass top enhances light flow, creating a sense of openness in the dining area. Understructure of thick rubber wood ensures durability for daily dining and special occasions.",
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
    "summary": "The sleek Trento 46 Dining Table has a sanded grey tempered glass top and striking criss-cross black powder-coated metal frame. Auto Twist extension mechanism expands both ends smoothly, extending seating from 4 to 6.",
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
    "summary": "The Angelica dining table features a grey sintered stone top that is scratch-, heat-, stain-, and UV-resistant for lasting elegance. Pop-up auto extension at the centre adds instant dining space.",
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
    "summary": "The Balm dining table features a glacier grey sintered stone top that is durable, elegant, and resistant to scratches, heat, stains, and UV rays. Manual twist extension at the centre offers smooth, space- expanding functionality with a secure locking mechanism.",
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
    "summary": "The Leaf dining table features a striking understructure with intersecting angular legs, creating a bold silhouette. The black glass-and-sintered- stone top offers a natural stone look with lasting durability, resisting scratches, heat, stains, and UV rays.",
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
    "summary": "The Leon dining table blends functionality with contemporary aesthetics, offering both comfort and visual appeal. The table features a tempered glass top with a durable wooden understructure.",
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
    "summary": "The Flint dining table pairs a sleek grey sintered-stone top that is highly resistant to scratches, heat, stains, and UV rays. A sturdy black rubberwood understructure and rounded corners add safety. End- placed legs provide generous leg space.",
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
    "summary": "The Aline dining set has a sleek tempered glass top with a walnut-finished rubberwood base, creating a modern, inviting centrepiece. A practical storage space beneath the glass can be used for everyday items.",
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
    "summary": "Silica is an elegant design with a clear toughened-glass tabletop known to be impact- and heat- resistant. The stainless-steel disc holds the table together in form and shape.",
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
    "summary": "Break away from typical designs. Make way for this modish dining table in your dining space. The sleek silver, chrome-plated legs of the table add elegance to the structure, making it a stylish addition to your interiors.",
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
    "summary": "Warm walnut-finished rubber wood brings natural elegance to daily meals. Curved edges and end- positioned tapered legs give guests more legroom and a relaxed dining feel.",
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
    "summary": "The Atlanta Excel dining set gives a calm, inviting aesthetic, blending a light natural wood tone with its solid rubberwood table and chairs. The design features an understructure with a central beam and curved pedestal legs, offering easy movement.",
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
        "summary": "The Atlanta Excel dining set gives a calm, inviting aesthetic, blending a light natural wood tone with its solid rubberwood table and chairs. The design features an understructure with a central beam and curved pedestal legs, offering easy movement.",
        "specs": {
          "Collection": "Godrej Interio Dining Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Atlanta Plus",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-atlanta-plus-dining-table.webp",
        "summary": "The Atlanta Plus dining table blends unique traditional aesthetics with modern techniques. This table has a sleek and compact look, and is available in dark brown wood.",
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
    "summary": "The Cilantro dining table features a sandy white top with a melamine finish for a clean, modern look and everyday durability. Manual butterfly extension in the middle adds convenient extra space.",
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
    "summary": "The Relish dining table in opulent black exudes a warm and inviting elegance. Curved design elements contribute to the visual allure. Sturdy pedestal legs offer ample legroom.",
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
    "summary": "The 8-seater Sheesham wood table with a bench and 4 chairs is a fantastic addition to your dining space. Ideal for big family get-togethers. Part of the solid wood furniture collection and hence sturdy and durable.",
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
    "summary": "The Leo V2 table is made of sturdy rubberwood in a rich mahogany finish and includes two glass accents on the top for an added aesthetic flair. The Lisa V2 chair has clean lines with high backrests and comfortable cushioned seats upholstered in brown polyester fabric.",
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
    "summary": "The Atlantis dining table and chairs, exude a refined, timeless appeal. Meticulous craftsmanship, with curved-in tabletop edges and beautifully tapered, geometrically carved legs.",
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
    "summary": "The Mangum dining table combines quality, style, and functionality. The MDF tabletop features a dark brown wood finish on a high-gloss decorative paper with UV curing.",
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
    "summary": "The space-saving design of the Dinex 68 with easy extension mechanism is ideal for modern homes and flats. HDMR top in a high-gloss patterned finish is scratch- and moisture-resistant.",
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
    "summary": "The Latina 6-seater dining set brings a warm, natural look with its solid rubberwood table and chairs. The tabletop's visible wood grains add an earthy charm, while end-placed legs offer generous leg space.",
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
    "summary": "The black veneered top and sturdy rubberwood frame of the Adonis dining set bring a sense of richness and stability to your dining space. Soft-foam chairs in vibrant pink upholstery and a walnut frame complete this inviting, easy-to-assemble set.",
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
    "summary": "The Auguste dining set brings a sense of warmth and understated elegance with its rich walnut-veneered tabletop and softly curved edges. A sturdy rubberwood understructure with end- placed legs offers generous leg space.",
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
    "summary": "The Marcelli dining table will enhance your dining space with a clean and contemporary look. The table's design and size makes it suitable for large gatherings.",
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
    "summary": "Dining set with classic natural Walnut tones that is cosy and inviting. Combination of table, chair, and bench provides enough space for all family members, young or old.",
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
    "summary": "Lending earthiness to this quintessential-patterned wood tabletop design, are its cappuccino-coloured table legs. Together, they make a potent combination that enhances your d\u00e9cor. The table is durable, sturdy and works well in compact spaces.",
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
    "summary": "The Grande Advance dining table is from our Dura-wood series dedicated to those who love the rustic charm and the warmth of solid wood furniture. The open space below the table facilitates easier cleaning. Chairs are well-cushioned for comfort seating.",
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
    "summary": "The Diner table features a sleek espresso finish and a minimalist design that complements a variety of interior styles. The MDF tabletop with lacquer finish and rubberwood understructure ensures both low maintenance and durability.",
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
    "summary": "The Garnet Dining Set combines warm walnut rubber wood with sleek, modern design. Shelf under tabletop offers a convenient place to stow daily table items.",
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
    "summary": "3-in-1 transformable design shifts from compact sideboard to seating for 2 or 4. Perfect for weekday breakfasts and weekend dinners. Smooth leaf-drop design lets you extend one or both sides with ease.",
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
    "summary": "The Regent dining set pairs a graceful walnut-veneered tabletop with softly curved edges. Both table and chairs have a matching sturdy rubberwood understructure for lasting stability.",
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
    "summary": "Franky offers dining tables in various sizes for compact spaces without compromising on table space needed for Indian meals. Tabletops with marble finishes exude strong character and enhance the simplistic beauty of these tables. They are also easy to clean.",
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
        "summary": "Franky offers dining tables in various sizes for compact spaces without compromising on table space needed for Indian meals. Tabletops with marble finishes exude strong character and enhance the simplistic beauty of these tables. They are also easy to clean.",
        "specs": {
          "Collection": "Godrej Interio Dining Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Franky 24",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-franky-24-dining-table.webp",
        "summary": "The uniquely designed Franky24 Extendable dining table combines style and functionality. Easily shift from a 2- to 3- to a 4-seater while maintaining a compact footprint.",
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
    "summary": "Offering a variety of table sizes, styles, and functions for you to choose from, the Upmods Dining Range is incredibly versatile. It can complement many decor styles and can fit into your home and lifestyle with ease.",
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
    "summary": "Simple, stylish design with tapering metal legs. Attractive high-quality tabletop choices and table patterns. The 4-, 6- and 8-seater configurations can be customised to create your dining ambience by mixing and matching from a variety of seating.",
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
        "summary": "Simple, stylish design with tapering metal legs. Attractive high-quality tabletop choices and table patterns. The 4-, 6- and 8-seater configurations can be customised to create your dining ambience by mixing and matching from a variety of seating.",
        "specs": {
          "Collection": "Godrej Interio Dining Room Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "Circular",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-aclectic-circular-dining-table.webp",
        "summary": "The Aclectic table is available in a circular variant that is perfect for compact spaces, creating a cosy and comfortable ambience. With attractive options for tabletop patterns and finishes, the table would fit in easily with any interior style.",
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
    "summary": "High-gloss tabletop is supported by a bold, wood-grained column aesthetically combining the different finishes. The pedestal table can seat 6 comfortably but can accommodate more for large gatherings.",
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
    "summary": "Geometrics and simplicity come together in this glossy, coloured glass table with a central transparent display storage. Display storage seamlessly serves as functional table space and storage for table knick-knacks.",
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
    "summary": "An eclectic blend of high quality HDMR finishes in warm wood and stone patterns. Value-for-space runner-inspired detail accommodates a spacious storage niche operated from the top with soft hinges.",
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
    "summary": "The Aspen Dining table blends refined elegance with everyday strength. A glossy marble-patterned porcelain tile top brings a clean, elegant look.",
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
    "summary": "Luxurious aesthetic with clean lines, form, and shape. Versatile glass top in a neutral colour, contrasted with darker legs in Walnut shade.",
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
    "summary": "The elegant Bliss V2 bench enhances the look of your dining space and adds to the seating capacity. The foam cushioning is thick and upholstered in a neutral tone. It integrates well with interiors and has tufted accents that add to the design.",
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
    "summary": "The Ingrid V2 dining bench brings style to your diningspace with a clean, neutral tone that suits any interior. The legs are made of solid Sheesham wood with a rich walnut finish. The well-cushioned seat is upholstered in light brown fabric, giving it a warm feel.",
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
    "summary": "The Kalyx dining bench is a versatile addition to your dining table, adding extra seating without the clutter of extra chairs. The dark brown fabric goes well with any interior. It can be used in living rooms, foyers, and dining areas.",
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
    "summary": "The Terra bench is a versatile addition to entryways, dressing areas, balconies and cosy seating corners. Generously sized for two, with a comfortable 46 cm seat height.",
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
    "summary": "This shoe cabinet is big on functionality, and comes with a clean design and minimal details. It also provides ample space for footwear. Part of the Meraki furniture family, it can be used in living spaces to complement other Meraki pieces.",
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
    "summary": "A compact and durable solution for modern homes with little space for a free-standing shoe rack. Made of CRCA steel, it can be wall-mounted using the teardrop holes present in the back. This shoe cabinet is apt for corridors inside a home or places outside like balconies.",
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
    "summary": "A smaller variant of 203M Ind cabinet series, that's perfect for compact rooms and foyer areas. This warm wood-finished product can also be used as a small seating unit in living space, as it comes with a soft cushion on top.",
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
        "summary": "A smaller variant of 203M Ind cabinet series, that's perfect for compact rooms and foyer areas. This warm wood-finished product can also be used as a small seating unit in living space, as it comes with a soft cushion on top.",
        "specs": {
          "Collection": "Godrej Interio Occasional & Office Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "203M",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-shoe-cabinet-203m.webp",
        "summary": "Compact shoe cabinet with a soft cushion top to sit on while wearing or removing shoes. Built with a special Melamine Faced Chipboard that adds to the product's durability.",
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
    "summary": "The Cinq Shoe Rack is designed to keep everyday clutter neatly out of sight while maintaining a clean, modern look. Its compact form and perforated metal shelves allow for breathable storage, while closed compartments discreetly tuck away the not- so-pretty.",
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
    "summary": "A tall, attractive shoe rack that fits into corners or ends of hallways. The storage cabinet at the the top tucks away parcels, umbrellas, and shopping bags.",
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
    "summary": "With an ultra-sleek design, this table can be placed in any corner of the house, be it in your study, bedroom, or home office. Its large tabletop can easily accommodate laptops and accessories, making it an ideal workstation.",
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
    "summary": "The Reve Study Table creates a gentle space where little ideas take flight. Its soft dual-tone finish feels light and comforting, while rounded corners keep it safe and inviting.",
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
    "summary": "The Octane Gaming Table is built for speed, focus, and long sessions. A spacious surface supports multi-monitor setups, while the chamfered front edge offers natural wrist comfort.",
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
    "summary": "Smooth, 360\u00b0 swivel lets you turn effortlessly between work and relaxation. Seamless curved design offers ergonomic mid-back support and plush comfort.",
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
    "summary": "Soft, rounded design offers subtle lumbar support at dining height for comfy meals. Lightweight with an integrated leash, easy to move from dining table to living room for extra seating.",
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
    "summary": "The Darto blends bold style, comfort, and lasting quality. Slim back and angular lines create a modern silhouette, while lean-back ergonomics provide gentle support.",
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
    "summary": "The Squarelinq features a bold, cuboidal design that makes a sophisticated statement. Mid-Walnut-stained acacia wood paired with plush, neutral fabric upholstery creates a warm, inviting appeal.",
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
    "summary": "Graceful curves define the Norso Sofa, from its rounded arms to a gently arched back and plush, curvaceous seat. Wrapped in striking green upholstery, the soft, flowing form creates an inviting silhouette.",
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
    "summary": "The Belbo pairs the natural warmth of acacia wood with soft khaki fabric for a modern yet organic touch. A high, tufted backrest and ergonomic design ensure soothing seating comfort.",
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
    "summary": "The Poddy sofa pairs sculptural character with comfort-focused lounging. Its bold silhouette and fully upholstered form create a plush, seamless aesthetic, perfect for a kid's room.",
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
    "summary": "The Colly sofa blends striking design with ergonomic comfort. Its enveloping form, accented with tucked seam details, invites relaxation.",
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
    "summary": "The Arkoz single-seat chair combines sleek, modern design with exceptional comfort. Ergonomically crafted for relaxed lounging, it features dual-tone leatherette upholstery and premium acacia wood armrests with a mid-walnut finish.",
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
    "summary": "The Parkcity single-seat sofa blends minimalist elegance with practical comfort. Inspired by park benches, its wide seating and relaxed design make unwinding effortless.",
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
    "summary": "The Moon Chair is inspired by the crescent moon, creating a calm, enveloping form that gently wraps around the body. Its softly curved shell offers a sense of personal space without confinement, while generous cushioning and integrated lumbar support ensure lasting comfort.",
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
    "summary": "The Figton chair is available in mid-back and high-back variants to suit different seating needs and preferences. Dual-tone synthetic leather upholstery offers a refined look and is easy to maintain.",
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
    "summary": "With thick cushioning in the seat, this chair gives sofa-like comfort in an ergonomic chair design. Designed specially for WFH environments. The back is designed in a dual finish that not only enhances its aesthetics, but also keeps it breezy.",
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
    "summary": "An adjustable work chair with a tilt mechanism for maximum comfort while being seated. The deep seat provides generous space to sit and work for long hours, while the premium net back gives a snug feel and helps maintain correct posture.",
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
    "summary": "Plush with cushioning on the seat and back, this chair provides the executive office experience at home. Contoured back offers extra lumbar support for long working hours.",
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
    "summary": "The Tecno gaming chair combines ergonomic design with high-performance functionality. Its bucket seat adapts to every movement, keeping you cool during long gaming or study sessions.",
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
    "summary": "The Camo gaming chair delivers ultimate comfort and support for gaming, study, or WFH. Its adaptive seat keeps you cool, while a 108\u00b0 reclining angle and CTS multi-locked mechanism ensure ergonomic alignment.",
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
    "summary": "The Venox gaming chair features a distinctive silhouette that stands out in any space. Its bucket seat and back provide an enveloping, comfortable feel, while magnetic lumbar and head cushions offer personalised support.",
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
    "summary": "A simple and minimal look for those who want their bedroom space to be more open and decluttered. Metal structure provides durability while making it super easy to maintain.",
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
        "summary": "A simple and minimal look for those who want their bedroom space to be more open and decluttered. Metal structure provides durability while making it super easy to maintain.",
        "specs": {
          "Collection": "Godrej Interio Occasional & Office Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "C9 Advance",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-companion-c9-advance-work-chair.webp",
        "summary": "A more open variant of the Companion product family. The table comes with a keyboard or writing shelf on slides, making it ideal for reading and writing.",
        "specs": {
          "Collection": "Godrej Interio Occasional & Office Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "C10 Advance",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-companion-c10-advance-work-chair.webp",
        "summary": "This sleek table is part of the Companion product line, a collection of compact, sophisticated and practical workstations. A space-saving computer table with a built-in keyboard tray and a compact pull-out tray for the mouse.",
        "specs": {
          "Collection": "Godrej Interio Occasional & Office Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "C11 Advance",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-companion-c11-advance-work-chair.webp",
        "summary": "This computer table provides ample workspace, generous storage, and a convenient built-in keyboard tray. The tabletop is designed to accommodate a laptop or monitor, with space for books and papers. The CPU easily fits on the bottom shelf.",
        "specs": {
          "Collection": "Godrej Interio Occasional & Office Collection",
          "Warranty": "Official Godrej Interio Warranty"
        }
      },
      {
        "label": "C13",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-companion-c13-work-chair.webp",
        "summary": "Compact work table with a full side cabinet for maximum storage and tidiness. Available in a Wenge finish, this product can blend with any type of interior style.",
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
    "summary": "A lightweight and compact solution for youngsters and elders alike. Open leg space and a metal understructure makes the table sturdy and comfortable.",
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
    "summary": "Ideal for those who prefer to work/study in the bedroom, and want to have the option of sitting on the bed and working too. Overhead storage with sliding shutter allows you to stow away objects and also display your collection of books, uniquely.",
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
    "summary": "Combination of support foam and comfort foam built for the best sleep. Flexibility of being usable on both sides. The lighter side fabric indicates softer surface while darker side fabric indicates firm surface.",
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
    "summary": "The softer and conforming foam hugs your body while you sleep. The breathable knitted fabric provides better airflow. The unique construction will enable the mattress to stay comfortable for a longer period of time.",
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
    "summary": "Designed to completely offload stress on the back. Body-hugging memory foam cradles the spine and provides customised support and pressure relief. The combination of memory foam on top and bonded foam at the bottom provides the perfect blend of comfort and support.",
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
    "summary": "Premium memory foam top layer which takes the user's body shape and contours itself accordingly. The combination of memory foam on top and bonded foam at the bottom provides the perfect blend of comfort and support.",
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
    "summary": "Supports all sleeping postures by minimising pressure points and allowing you to maintain a suitable posture. Featuring a combination of different types of foam layers to provide the best cushioning.",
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
    "summary": "Innergize mattresses are designed to provide a revitalising sleep experience, ensuring you wake up refreshed and energized. Enhanced restfulness through a blend of superior foam layers.",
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
    "summary": "The Aventura mattress has a plush Euro-top surface with extra cushioning for a truly lavish sleep experience. Wrapped in premium pre-quilted fabric, the Aventura mattress offers superior comfort and lends an opulent aura to the bedroom.",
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
    "summary": "The Mist Pro mattress features a Euro-top design in dual turquoise and grey tones, adding aesthetics and luxurious comfort to your bedroom. Premium fabric quilted with foam and fibre padding in a tag- and-jump style provides a soft, comfortable surface.",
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
    "summary": "The Springomatic mattress offers a deeply satisfying sleep experience, balancing comfort and support. The plush PU foam quilting is a cosy embrace, while the supportive foam layers gently contour to your body.",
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
        "summary": "The Springomatic mattress offers a deeply satisfying sleep experience, balancing comfort and support. The plush PU foam quilting is a cosy embrace, while the supportive foam layers gently contour to your body.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "5 Years"
        }
      },
      {
        "label": "Bonnell Spring",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-springomatic-bonnell-spring-mattress.webp",
        "summary": "The Springomatic mattress offers a deeply satisfying sleep experience, balancing comfort and support. The plush PU foam quilting is a cosy embrace, while the supportive foam layers gently contour to your body.",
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
    "summary": "The Expressiv mattress with its innovative design provides superior support, cushioning, and durability. As you lay down, the high-density memory foam molds to your body's shape, easing pressure points with personalised comfort.",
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
    "summary": "A luxurious sleeping solution, the Superlatx has four premium layers that work together for a truly restorative sleep experience. The Supermax support foam base provides a firm and supportive foundation for your body.",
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
    "summary": "The Vertebro Coir mattress is made for those who feel best on a firmer surface. Natural rubberised coir layers provide steady support and airflow, helping maintain a cooler surface and proper spinal alignment.",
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
    "summary": "The Superb Coir mattress is designed for those who prefer a firmer, more supportive feel. Soft PU foam quilting on both sides adds a touch of comfort while helping the mattress stay breathable.",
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
    "summary": "The Freshca Dual mattress is made for those who like to choose their comfort, with a softer side and a firmer side in one mattress. Softy foam creates a cosy, cushioned surface, while high- density support foam provides a firmer feel and a stable, durable base.",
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
        "summary": "The Freshca Dual mattress is made for those who like to choose their comfort, with a softer side and a firmer side in one mattress. Softy foam creates a cosy, cushioned surface, while high- density support foam provides a firmer feel and a stable, durable base.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "5 Years"
        }
      },
      {
        "label": "Memory",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-freshca-memory-mattress.webp",
        "summary": "The Freshca Memory mattress is designed for those who like a soft, cushioned sleep surface with balanced support. A layer of memory foam gently adapts to the body, while softy foam and a high-density PU foam core create a comfortable yet supportive feel.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "5 Years"
        }
      },
      {
        "label": "Lux",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-freshca-lux-mattress.webp",
        "summary": "Designed for those who like a comfortable, responsive sleep surface with supportive cushioning. A layer of latex foam gently contours to the body, helping distribute weight evenly and relieve pressure points, while softy foam and high-density PU foam provide a balanced feel.",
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
    "summary": "The combination of different foam layers improves weight distribution, corrects sleeping posture, and lessens pressure points. The mattress is built with an airflow feature.",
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
    "summary": "Comes with a combination of convoluted profile foam with different types of cores to best suit your individual body type. These convolutions in the foam also help improve blood circulation, and its varying pressure points help in faster recovery of muscle strain.",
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
        "summary": "Comes with a combination of convoluted profile foam with different types of cores to best suit your individual body type. These convolutions in the foam also help improve blood circulation, and its varying pressure points help in faster recovery of muscle strain.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "5 Years"
        }
      },
      {
        "label": "Bonnell Spring",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-aqmatic-bonnell-spring-mattress.webp",
        "summary": "Comes with a combination of convoluted profile foam with different types of cores to best suit your individual body type. These convolutions in the foam also help improve blood circulation, and its varying pressure points help in faster recovery of muscle strain.",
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
    "summary": "Comes with a memory foam layer that contours to the body and supports all sleeping positions, ensuring a good night's sleep. The mattress provides good support and offers relief to pressure points by distributing body weight evenly.",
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
    "summary": "Comes with a combination of convoluted profile foam with different types of cores to best suit your individual body type. These convolutions in the foam also help improve blood circulation, and its varying pressure points help in faster recovery of muscle strain.",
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
        "summary": "Comes with a combination of convoluted profile foam with different types of cores to best suit your individual body type. These convolutions in the foam also help improve blood circulation, and its varying pressure points help in faster recovery of muscle strain.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "10 Years"
        }
      },
      {
        "label": "Nx",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-ortho-plus-nx-mattress.webp",
        "summary": "The Ortho Plus NX mattress is designed to help your body truly rest and recover. The convoluted foam top layer improves airflow and eases pressure, helping you sleep cooler and more comfortably.",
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
    "summary": "Crafted for optimal body support, prioritising your well-being and spinal health. Crafted with luxurious quilt PU foam on both sides, providing firm support and added plushness.",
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
    "summary": "The Sleepsy mattress is comfortable and supportive for a restful night's sleep. Its bonded foam core provides a firm foundation for proper spinal support.",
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
    "summary": "The Snugly Lux mattress is made to feel comforting the moment you lie down with latex foam that responds gently to your movements, easing pressure and helping you sleep cooler. Soft PU foam quilting creates a welcoming surface.",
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
    "summary": "The Spinemax Memory mattress is designed to help your body truly unwind. From the first touch, the soft pre-quilted fabric feels comforting and inviting.",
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
    "summary": "High-density bonded foam core delivers robust orthopedic support and lasting durability. Dual-side PU foam quilting provides consistent comfort, whichever side you choose.",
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
    "summary": "The core is constructed with cylindrical-shaped springs that makes the mattress softer. Comes with a removable top cover that can be machine washed and dried.",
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
    "summary": "The SleepCot ET mattress offers a superior and cutting-edge sleep solution backed by its solid reputation and popularity. The Euro-top style adds an extra layer of cushioning for enhanced comfort.",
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
    "summary": "The Napster ET mattress combines both comfort and firm support for a rejuvenating sleep. The Euro-top design enhances bedroom aesthetics with an extra layer of plush, luxurious cushioning.",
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
    "summary": "Crafted with a core of high-density soft PU foam and thick quilting on the top, the Bravo Soft delivers a gentle and comfortable sleeping experience. Cradles your body with a soft and cosy surface, while still offering adequate structure and support.",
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
        "summary": "Crafted with a core of high-density soft PU foam and thick quilting on the top, the Bravo Soft delivers a gentle and comfortable sleeping experience. Cradles your body with a soft and cosy surface, while still offering adequate structure and support.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "4 Years"
        }
      },
      {
        "label": "Firm",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-bravo-firm-mattress.webp",
        "summary": "High-density PU foam core provides a firm foundation for proper body support, contributing to a more rejuvenating sleep experience. Top layer of PU foam quilting offers a luxurious sleeping surface for a plush, cushioned feel.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "4 Years"
        }
      },
      {
        "label": "Hard",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-bravo-hard-mattress.webp",
        "summary": "The Bravo Hard mattress provides a firm and supportive sleep surface. The high-density PU foam core provides a stable foundation and proper body support while relieving pressure points.",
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
    "summary": "The Dual Delite mattress adapts to how you like to sleep. One side feels soft and welcoming, with plush PU foam quilting that gently supports your body. Flip it over for firmer support, where Impala PU foam helps maintain proper alignment.",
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
    "summary": "The Hyrise mattress is made for comfortable, everyday sleep that feels supportive without being rigid. Soft quilting on both sides creates a welcoming surface, while a high-resilience foam core responds to your body and helps maintain proper alignment.",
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
        "summary": "The Hyrise mattress is made for comfortable, everyday sleep that feels supportive without being rigid. Soft quilting on both sides creates a welcoming surface, while a high-resilience foam core responds to your body and helps maintain proper alignment.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "5 Years"
        }
      },
      {
        "label": "Memory",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-hyrise-memory-mattress.webp",
        "summary": "The Hyrise Memory mattress is designed to help you settle in comfortably each night. The smooth, breathable high- GSM fabric feels pleasant against the skin, while memory foam gently adapts to your body and eases pressure.",
        "specs": {
          "Collection": "Godrej Interio Interio Mattress & Sleep Collection",
          "Warranty": "5 Years"
        }
      },
      {
        "label": "Fusion",
        "price": 0,
        "image": "assets/img/catalogue/cat-full-gi-hyrise-fusion-mattress.webp",
        "summary": "The Hyrise Fusion mattress is made for sleepers who like having options. A plush quilted top and softy foam create a welcoming, cushioned feel, while HR foam adds responsive support to help maintain posture.",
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
    "summary": "Firm support foam core offers lasting comfort and dependable support. Soft, breathable knitted fabric with dual-side foam quilting that lets you switch between two comfort feels based on your sleeping preference.",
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
    "summary": "The Posture Support Mattress is built using a pressure-neutralising logic - developed through our research - that strategically layers materials to reduce pressure points caused by body contours. Removable top cover made of knitted fabric.",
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
    "summary": "Suited to each body type Lean built (LB), Moderate built (MB) and High built (HB). The white top-cover of the mattress is made of polyester knitted fabric for a tender feel to the body, which can be removed for washing to keep the freshness longer.",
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
    "summary": "Suited to each body type Lean built (LB), Moderate built (MB) and High built (HB). The white top-cover of the mattress is made of polyester knitted fabric for a tender feel to the body, which can be removed for washing to keep the freshness longer.",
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
    "summary": "A 3-zone ergonomic support system provides dedicated support for the head and shoulders, core and legs, helping keep your body comfortably supported through the night. Pressure Neutralising Zones distribute body weight evenly, reducing pressure build-up.",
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
    "summary": "The Breeze Neo is a versatile sofa cum bed designed to maximise functionality in compact living spaces. High-density PU foam offers durable, flexible support that retains its shape over time.",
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
    "summary": "The range is designed for those who prefer softer pillows. It is made of virgin polyester fibre. The inside of it demonstrates clear segmentation of three zones, defined for side and back sleeping.",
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
    "summary": "The Marshmellow Wedge is a versatile pillow for multipurpose use, designed to be effective for work- from-home comfort. Comes with a removable, washable cover.",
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
    "summary": "Box-shaped pillow with side walls and extra filling for premium support. The fibre filling is soft and comfortable. It offers the right amount of support for your head and neck, to ensure a good night's sleep.",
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
    "summary": "Made from fine anti-allergic siliconised microfibres for more softness and low rebound for support. Elegant white polyester fabric to give plush look and feel.",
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
    "summary": "100% polyester fabric keeps the pillow durable, light weight and wrinkle resistant, while also adding a soft, comfortable feel. Sentinel Mattress protector provides the perfect physical layer to protect against bed bugs, dust mites, and allergens.",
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
