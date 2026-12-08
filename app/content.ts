// All copy here comes from the files in /assets (PDF reports, product sheet, radio ad).

export const contact = {
  email: "bananablawsomespiceco@gmail.com",
  phone: "09816521397",
  place: "Central Mindanao University, Musuan, Maramag, Bukidnon",
  facebook: "https://www.facebook.com/people/Banana-Blawsome-Spice-Co/61588135267830/",
};

export const heroIngredients = [
  {
    name: "Puso ng Saging",
    en: "Banana blossom",
    note: "High in fiber with a meaty, fibrous bite. A by-product of banana farming that often goes unused, so every patty puts it to work.",
  },
  {
    name: "Monggo",
    en: "Mung beans",
    note: "Plant-based protein that gives the patty a smooth, creamy center and keeps it filling.",
  },
];

export const ingredients = [
  { name: "Toyo", en: "Soy sauce", role: "Savory depth" },
  { name: "Vinegar", en: "Suka", role: "A bright, clean finish" },
  { name: "Flour", en: "Harina", role: "Binds the mix" },
  { name: "Egg", en: "Itlog", role: "Holds every patty together" },
  { name: "Aksal", en: "Bell pepper", role: "Color and gentle sweetness" },
  { name: "Bombay", en: "Onion", role: "Aroma" },
  { name: "Ahos", en: "Garlic", role: "Aroma and warmth" },
  { name: "Asin", en: "Salt", role: "Seasoning" },
];

export const specs = [
  ["Price", "₱50 per tub"],
  ["Contents", "3 patties"],
  ["Net weight", "67.5 g per tub"],
  ["Packaging", "Eco-friendly reusable tub"],
  ["Storage", "Keep frozen"],
];

export const sensory = [
  { value: 88, label: "would eat it again", sub: "18% definitely, 70% probably" },
  { value: 68, label: "called the blend perfectly balanced", sub: "banana blossom and monggo" },
  { value: 86, label: "said the seasoning blend is just right", sub: "not too weak, not too strong" },
  { value: 76, label: "described it as golden brown and appetizing", sub: "color of the cooked patty" },
];

export const research = [
  { value: "86%", label: "willing to try a barbecue-flavored banana blossom patty" },
  { value: "82%", label: "would buy it instead of a commercial meat patty" },
  { value: "92%", label: "would buy it regularly if the taste, quality and price are right" },
  { value: "₱220", label: "preferred price for a 24-piece, 300 g canister (70% of respondents)" },
];

// The twist in the market research: it tested the next product, not today's tub.
export const twistPacks = [
  { size: "24 pieces", detail: "300 g canister", price: "₱220", pick: "picked by 70% of respondents" },
  { size: "½ kilogram", detail: "family pack", price: "₱320", pick: "picked by 84% of respondents" },
];

export const twistPicks = [
  { value: "46%", label: "chose vacuum-sealed packaging" },
  { value: "42%", label: "would buy it at the public market" },
];

export const swot = [
  {
    key: "S",
    title: "Strengths",
    items: [
      "Made from banana blossom and monggo, both easy to find locally",
      "Affordable, especially for students",
      "Easy to cook, and good with rice, bread or on its own",
      "Turns banana blossoms into food instead of waste",
    ],
  },
  {
    key: "W",
    title: "Weaknesses",
    items: [
      "Not everyone is ready to try banana blossom",
      "Small batches and little equipment so far",
      "Must be kept frozen",
      "A new brand with a small advertising budget",
    ],
  },
  {
    key: "O",
    title: "Opportunities",
    items: [
      "Growing interest in plant-based food",
      "Facebook, TikTok, school bazaars and campus events",
      "Canteens, school stalls and nearby stores",
      "New flavors and partnerships with local farmers",
    ],
  },
  {
    key: "T",
    title: "Threats",
    items: [
      "Many other patties on the market, and some buyers prefer meat",
      "Ingredient and transport prices may go up",
      "Power interruptions put frozen products at risk",
      "Banana blossoms can be hard to find at times",
    ],
  },
];

export const docs = [
  {
    file: "sensory-evaluation",
    title: "Sensory Evaluation",
    desc: "Narrative report on how 50 tasters rated the taste, aroma, texture and appearance of the patty at the CMU Founding Anniversary.",
    pages: 24,
    date: "Oct 1, 2026",
  },
  {
    file: "sales-promotion",
    title: "Sales Promotion Activity",
    desc: "A field guide to 29 kinds of sales promotion, from free samples and raffles to bundles and patronage rewards.",
    pages: 9,
    date: "Oct 26, 2026",
  },
  {
    file: "marketing-mix-4ps",
    title: "Marketing Mix: the 4 P's",
    desc: "Product, price, place and promotion, plus a product life cycle plan from launch to maturity.",
    pages: 7,
    date: "Sep 25, 2026",
  },
  {
    file: "swot-analysis",
    title: "SWOT Analysis",
    desc: "Strengths, weaknesses, opportunities and threats of Banana Blawsome Spice Co.",
    pages: 2,
    date: "Sep 2, 2026",
  },
  {
    file: "market-research",
    title: "Market Research",
    desc: "Market potential of barbecue-flavored banana blossom patties across packaging types and weights. Survey of 50 respondents in Maramag, Bukidnon.",
    pages: 59,
    date: "Dec 11, 2026",
  },
];

export const team = [
  "Skarlet Caburnay",
  "Lurent Nugas",
  "Jamaima Gael Quiamco",
  "Abraham Servigon",
  "John Paul Sopranes",
];

// Scene start times (seconds) in the TV commercial, with a still from each.
export const tvChapters = [
  { t: 8, title: "The market run", img: "/images/tv-8.jpg" },
  { t: 24, title: "Prepping the puso", img: "/images/tv-24.jpg" },
  { t: 36, title: "Into the pan", img: "/images/tv-36.jpg" },
  { t: 52, title: "At the table", img: "/images/tv-52.jpg" },
  { t: 96, title: "The verdict", img: "/images/tv-96.jpg" },
  { t: 104, title: "Get yours", img: "/images/tv-104.jpg" },
];
