// Northmade catalog — static data, no build step.
// Each product: id, name, price, category, gender, sizes (with soldOut flags),
// colorways (name + hex), svg illustration key, rating, reviewCount, isNew, materials, care.

const PRODUCTS = [
  {
    id: "essential-crew-tee",
    name: "Essential Crew Tee",
    price: 38,
    category: "tees",
    gender: "unisex",
    svg: "tee",
    rating: 4.7,
    reviewCount: 214,
    isNew: false,
    materials: "100% organic cotton, 180 gsm jersey",
    care: "Machine wash cold, tumble dry low. Warm iron if needed.",
    sizes: [
      { size: "XS", soldOut: false },
      { size: "S", soldOut: false },
      { size: "M", soldOut: false },
      { size: "L", soldOut: false },
      { size: "XL", soldOut: false }
    ],
    colorways: [
      { name: "Bone", hex: "#F0EDE6" },
      { name: "Olive", hex: "#6B7C5E" },
      { name: "Charcoal", hex: "#3A3835" }
    ]
  },
  {
    id: "relaxed-hoodie",
    name: "Relaxed Hoodie",
    price: 68,
    category: "sweatshirts",
    gender: "unisex",
    svg: "hoodie",
    rating: 4.8,
    reviewCount: 189,
    isNew: false,
    materials: "80% organic cotton, 20% recycled polyester, 380 gsm loopback",
    care: "Machine wash cold, hang dry. Do not bleach.",
    sizes: [
      { size: "XS", soldOut: false },
      { size: "S", soldOut: false },
      { size: "M", soldOut: false },
      { size: "L", soldOut: false },
      { size: "XL", soldOut: true }
    ],
    colorways: [
      { name: "Oat", hex: "#E8E4D8" },
      { name: "Clay", hex: "#B5856F" },
      { name: "Slate", hex: "#6B7280" }
    ]
  },
  {
    id: "tapered-chinos",
    name: "Tapered Chinos",
    price: 88,
    category: "trousers",
    gender: "men",
    svg: "chinos",
    rating: 4.6,
    reviewCount: 156,
    isNew: false,
    materials: "98% organic cotton, 2% elastane, 280 gsm twill",
    care: "Machine wash cold, tumble dry low. Warm iron if needed.",
    sizes: [
      { size: "28", soldOut: false },
      { size: "30", soldOut: false },
      { size: "32", soldOut: false },
      { size: "34", soldOut: false },
      { size: "36", soldOut: true }
    ],
    colorways: [
      { name: "Stone", hex: "#C4BAA8" },
      { name: "Navy", hex: "#2C3E50" },
      { name: "Olive", hex: "#6B7C5E" }
    ]
  },
  {
    id: "oversized-oxford-shirt",
    name: "Oversized Oxford Shirt",
    price: 72,
    category: "shirts",
    gender: "unisex",
    svg: "shirt",
    rating: 4.5,
    reviewCount: 98,
    isNew: true,
    materials: "100% organic cotton oxford, 140 gsm",
    care: "Machine wash cold, hang dry. Cool iron if needed.",
    sizes: [
      { size: "XS", soldOut: false },
      { size: "S", soldOut: false },
      { size: "M", soldOut: false },
      { size: "L", soldOut: false },
      { size: "XL", soldOut: false }
    ],
    colorways: [
      { name: "White", hex: "#FAFAF8" },
      { name: "Sky", hex: "#B8C9D9" },
      { name: "Sage", hex: "#9CAF88" }
    ]
  },
  {
    id: "ribbed-knit-beanie",
    name: "Ribbed Knit Beanie",
    price: 28,
    category: "accessories",
    gender: "unisex",
    svg: "beanie",
    rating: 4.9,
    reviewCount: 312,
    isNew: false,
    materials: "100% merino wool",
    care: "Hand wash cold, lay flat to dry. Do not wring.",
    sizes: [
      { size: "One Size", soldOut: false }
    ],
    colorways: [
      { name: "Charcoal", hex: "#3A3835" },
      { name: "Oat", hex: "#E8E4D8" },
      { name: "Rust", hex: "#B85C38" }
    ]
  },
  {
    id: "classic-canvas-sneakers",
    name: "Classic Canvas Sneakers",
    price: 95,
    category: "footwear",
    gender: "unisex",
    svg: "sneakers",
    rating: 4.4,
    reviewCount: 167,
    isNew: false,
    materials: "Organic cotton canvas upper, natural rubber sole",
    care: "Spot clean with damp cloth. Air dry only.",
    sizes: [
      { size: "7", soldOut: false },
      { size: "8", soldOut: false },
      { size: "9", soldOut: false },
      { size: "10", soldOut: false },
      { size: "11", soldOut: false },
      { size: "12", soldOut: true }
    ],
    colorways: [
      { name: "White", hex: "#FAFAF8" },
      { name: "Black", hex: "#1C1B19" },
      { name: "Bone", hex: "#F0EDE6" }
    ]
  },
  {
    id: "lightweight-field-jacket",
    name: "Lightweight Field Jacket",
    price: 148,
    category: "outerwear",
    gender: "men",
    svg: "jacket",
    rating: 4.7,
    reviewCount: 87,
    isNew: false,
    materials: "100% organic cotton waxed canvas, 320 gsm",
    care: "Spot clean only. Do not wash or dry clean.",
    sizes: [
      { size: "S", soldOut: false },
      { size: "M", soldOut: false },
      { size: "L", soldOut: false },
      { size: "XL", soldOut: false }
    ],
    colorways: [
      { name: "Olive", hex: "#6B7C5E" },
      { name: "Sand", hex: "#D4C5A8" },
      { name: "Charcoal", hex: "#3A3835" }
    ]
  },
  {
    id: "merino-wool-socks",
    name: "Merino Wool Socks (3-Pack)",
    price: 42,
    category: "accessories",
    gender: "unisex",
    svg: "socks",
    rating: 4.8,
    reviewCount: 243,
    isNew: false,
    materials: "70% merino wool, 25% nylon, 5% elastane",
    care: "Machine wash cold, tumble dry low.",
    sizes: [
      { size: "S (3-5)", soldOut: false },
      { size: "M (6-9)", soldOut: false },
      { size: "L (10-13)", soldOut: false }
    ],
    colorways: [
      { name: "Neutral", hex: "#E8E4D8" },
      { name: "Charcoal", hex: "#3A3835" }
    ]
  },
  {
    id: "cropped-cardigan",
    name: "Cropped Cardigan",
    price: 98,
    category: "knitwear",
    gender: "women",
    svg: "cardigan",
    rating: 4.6,
    reviewCount: 73,
    isNew: true,
    materials: "60% organic cotton, 40% recycled acrylic",
    care: "Hand wash cold, lay flat to dry.",
    sizes: [
      { size: "XS", soldOut: false },
      { size: "S", soldOut: false },
      { size: "M", soldOut: false },
      { size: "L", soldOut: false }
    ],
    colorways: [
      { name: "Oat", hex: "#E8E4D8" },
      { name: "Clay", hex: "#B5856F" },
      { name: "Sage", hex: "#9CAF88" }
    ]
  },
  {
    id: "wide-leg-trousers",
    name: "Wide-Leg Trousers",
    price: 118,
    category: "trousers",
    gender: "women",
    svg: "trousers",
    rating: 4.5,
    reviewCount: 124,
    isNew: false,
    materials: "55% linen, 45% organic cotton, 220 gsm",
    care: "Machine wash cold, hang dry. Warm iron if needed.",
    sizes: [
      { size: "XS", soldOut: false },
      { size: "S", soldOut: false },
      { size: "M", soldOut: false },
      { size: "L", soldOut: false },
      { size: "XL", soldOut: false }
    ],
    colorways: [
      { name: "Stone", hex: "#C4BAA8" },
      { name: "Black", hex: "#1C1B19" },
      { name: "Navy", hex: "#2C3E50" }
    ]
  },
  {
    id: "boxy-tee",
    name: "Boxy Tee",
    price: 42,
    category: "tees",
    gender: "women",
    svg: "tee",
    rating: 4.4,
    reviewCount: 156,
    isNew: false,
    materials: "100% organic cotton slub jersey, 160 gsm",
    care: "Machine wash cold, tumble dry low.",
    sizes: [
      { size: "XS", soldOut: false },
      { size: "S", soldOut: false },
      { size: "M", soldOut: false },
      { size: "L", soldOut: false }
    ],
    colorways: [
      { name: "White", hex: "#FAFAF8" },
      { name: "Rust", hex: "#B85C38" },
      { name: "Slate", hex: "#6B7280" }
    ]
  },
  {
    id: "quilted-liner-jacket",
    name: "Quilted Liner Jacket",
    price: 168,
    category: "outerwear",
    gender: "unisex",
    svg: "jacket",
    rating: 4.8,
    reviewCount: 92,
    isNew: true,
    materials: "Recycled nylon shell, recycled polyester fill",
    care: "Machine wash cold, tumble dry low with dryer balls.",
    sizes: [
      { size: "XS", soldOut: false },
      { size: "S", soldOut: false },
      { size: "M", soldOut: false },
      { size: "L", soldOut: false },
      { size: "XL", soldOut: false }
    ],
    colorways: [
      { name: "Olive", hex: "#6B7C5E" },
      { name: "Black", hex: "#1C1B19" },
      { name: "Clay", hex: "#B5856F" }
    ]
  },
  {
    id: "ribbed-tank",
    name: "Ribbed Tank",
    price: 32,
    category: "tees",
    gender: "women",
    svg: "tank",
    rating: 4.3,
    reviewCount: 201,
    isNew: false,
    materials: "95% organic cotton, 5% elastane rib",
    care: "Machine wash cold, hang dry.",
    sizes: [
      { size: "XS", soldOut: false },
      { size: "S", soldOut: false },
      { size: "M", soldOut: false },
      { size: "L", soldOut: false }
    ],
    colorways: [
      { name: "Bone", hex: "#F0EDE6" },
      { name: "Black", hex: "#1C1B19" },
      { name: "Sage", hex: "#9CAF88" }
    ]
  },
  {
    id: "wool-overcoat",
    name: "Wool Overcoat",
    price: 248,
    category: "outerwear",
    gender: "men",
    svg: "coat",
    rating: 4.9,
    reviewCount: 45,
    isNew: true,
    materials: "80% wool, 20% recycled polyester, unlined",
    care: "Dry clean only. Spot clean minor spills.",
    sizes: [
      { size: "S", soldOut: false },
      { size: "M", soldOut: false },
      { size: "L", soldOut: false },
      { size: "XL", soldOut: true }
    ],
    colorways: [
      { name: "Charcoal", hex: "#3A3835" },
      { name: "Camel", hex: "#C4A574" },
      { name: "Navy", hex: "#2C3E50" }
    ]
  },
  {
    id: "canvas-tote",
    name: "Canvas Tote",
    price: 48,
    category: "accessories",
    gender: "unisex",
    svg: "tote",
    rating: 4.7,
    reviewCount: 178,
    isNew: false,
    materials: "100% organic cotton canvas, 16 oz",
    care: "Spot clean or machine wash cold, hang dry.",
    sizes: [
      { size: "One Size", soldOut: false }
    ],
    colorways: [
      { name: "Natural", hex: "#E8E4D8" },
      { name: "Black", hex: "#1C1B19" }
    ]
  },
  {
    id: "slim-fit-tee",
    name: "Slim-Fit Tee",
    price: 36,
    category: "tees",
    gender: "men",
    svg: "tee",
    rating: 4.2,
    reviewCount: 134,
    isNew: false,
    materials: "100% organic cotton jersey, 150 gsm",
    care: "Machine wash cold, tumble dry low.",
    sizes: [
      { size: "XS", soldOut: false },
      { size: "S", soldOut: false },
      { size: "M", soldOut: false },
      { size: "L", soldOut: false },
      { size: "XL", soldOut: false }
    ],
    colorways: [
      { name: "Charcoal", hex: "#3A3835" },
      { name: "Navy", hex: "#2C3E50" },
      { name: "Olive", hex: "#6B7C5E" }
    ]
  },
  {
    id: "pleated-skirt",
    name: "Pleated Midi Skirt",
    price: 108,
    category: "bottoms",
    gender: "women",
    svg: "skirt",
    rating: 4.6,
    reviewCount: 67,
    isNew: true,
    materials: "100% recycled polyester, satin weave",
    care: "Hand wash cold, hang dry. Cool iron if needed.",
    sizes: [
      { size: "XS", soldOut: false },
      { size: "S", soldOut: false },
      { size: "M", soldOut: false },
      { size: "L", soldOut: false }
    ],
    colorways: [
      { name: "Stone", hex: "#C4BAA8" },
      { name: "Black", hex: "#1C1B19" },
      { name: "Sage", hex: "#9CAF88" }
    ]
  },
  {
    id: "leather-belt",
    name: "Leather Belt",
    price: 68,
    category: "accessories",
    gender: "unisex",
    svg: "belt",
    rating: 4.5,
    reviewCount: 89,
    isNew: false,
    materials: "Full-grain leather, brass buckle",
    care: "Wipe with damp cloth. Condition leather annually.",
    sizes: [
      { size: "S (28-32)", soldOut: false },
      { size: "M (34-38)", soldOut: false },
      { size: "L (40-44)", soldOut: false }
    ],
    colorways: [
      { name: "Tan", hex: "#C4A574" },
      { name: "Black", hex: "#1C1B19" }
    ]
  }
];

// Helper functions
function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}

function getProductsByCategory(category) {
  return PRODUCTS.filter(p => p.category === category);
}

function getNewArrivals() {
  return PRODUCTS.filter(p => p.isNew);
}

function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}
