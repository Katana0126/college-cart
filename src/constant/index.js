// ── Emoji list for product icon picker ────────────────────────────────────────
export const EMOJIS = [
  "🍅", "🥦", "🥕", "🧅", "🧄", "🫑", "🥑", "🍋", "🍌", "🍎",
  "🍇", "🥝", "🥬", "🫛", "🌽", "🥒", "🍓", "🫐", "🥭", "🥔",
  "🧀", "🥚", "🥛", "🧈", "🍞", "🫙", "🥜", "🍳", "🧃", "🧊",
  "🫗", "🍫", "🥤", "🧂", "🛢️", "🍜", "🥣", "🧆", "🍿", "🧋",
];

// ── Category list ──────────────────────────────────────────────────────────────
export const CATEGORIES = [
  "All",
  "Fruits",
  "Vegetables",
  "Dairy & Eggs",
  "Snacks",
  "Beverages",
  "Bakery",
  "Staples",
];

// ── Category → emoji map ───────────────────────────────────────────────────────
export const CAT_EMOJI = {
  All:          "🛒",
  Fruits:       "🍎",
  Vegetables:   "🥦",
  "Dairy & Eggs": "🥛",
  Snacks:       "🍿",
  Beverages:    "🧃",
  Bakery:       "🍞",
  Staples:      "🛢️",
};

// ── Valid promo codes ──────────────────────────────────────────────────────────
export const PROMO_CODES = {
  QUICK10: 0.10, // 10% discount
};

// ── Delivery fee threshold & amount ───────────────────────────────────────────
export const FREE_DELIVERY_THRESHOLD = 199;
export const DELIVERY_FEE = 29;

// ── Order ID prefix ────────────────────────────────────────────────────────────
export const ORDER_ID_PREFIX = "QM-";

// ── Toast auto-dismiss duration (ms) ──────────────────────────────────────────
export const TOAST_DURATION = 2500;

// ── Initial product catalogue ──────────────────────────────────────────────────
export const INITIAL_PRODUCTS = [
  { id: 1,  name: "Cherry Tomatoes",     cat: "Vegetables",   price: 49,  original: 69,  qty: "500g",       emoji: "🍅", stock: true  },
  { id: 2,  name: "Fresh Broccoli",      cat: "Vegetables",   price: 79,  original: null,qty: "400g",       emoji: "🥦", stock: true  },
  { id: 3,  name: "Alphonso Mangoes",    cat: "Fruits",       price: 199, original: 249, qty: "1kg",        emoji: "🥭", stock: true  },
  { id: 4,  name: "Farm Fresh Eggs",     cat: "Dairy & Eggs", price: 89,  original: null,qty: "Pack of 12", emoji: "🥚", stock: true  },
  { id: 5,  name: "Full Cream Milk",     cat: "Dairy & Eggs", price: 65,  original: null,qty: "1L",         emoji: "🥛", stock: true  },
  { id: 6,  name: "Salted Butter",       cat: "Dairy & Eggs", price: 55,  original: 65,  qty: "100g",       emoji: "🧈", stock: true  },
  { id: 7,  name: "Amul Cheddar Cheese", cat: "Dairy & Eggs", price: 120, original: null,qty: "200g",       emoji: "🧀", stock: false },
  { id: 8,  name: "Strawberries",        cat: "Fruits",       price: 149, original: 199, qty: "250g",       emoji: "🍓", stock: true  },
  { id: 9,  name: "Banana Bunch",        cat: "Fruits",       price: 39,  original: null,qty: "6 pcs",      emoji: "🍌", stock: true  },
  { id: 10, name: "Avocado",             cat: "Fruits",       price: 129, original: null,qty: "2 pcs",      emoji: "🥑", stock: true  },
  { id: 11, name: "Pringles Original",   cat: "Snacks",       price: 149, original: null,qty: "107g",       emoji: "🍿", stock: true  },
  { id: 12, name: "Dark Chocolate",      cat: "Snacks",       price: 99,  original: 129, qty: "75g",        emoji: "🍫", stock: true  },
  { id: 13, name: "Mixed Nuts",          cat: "Snacks",       price: 299, original: null,qty: "200g",       emoji: "🥜", stock: true  },
  { id: 14, name: "Sparkling Water",     cat: "Beverages",    price: 45,  original: null,qty: "500ml",      emoji: "🧊", stock: true  },
  { id: 15, name: "Mango Juice",         cat: "Beverages",    price: 85,  original: 99,  qty: "1L",         emoji: "🧃", stock: true  },
  { id: 16, name: "Sourdough Bread",     cat: "Bakery",       price: 129, original: null,qty: "400g",       emoji: "🍞", stock: true  },
  { id: 17, name: "Basmati Rice",        cat: "Staples",      price: 249, original: null,qty: "2kg",        emoji: "🍜", stock: true  },
  { id: 18, name: "Himalayan Pink Salt", cat: "Staples",      price: 59,  original: null,qty: "500g",       emoji: "🧂", stock: true  },
];