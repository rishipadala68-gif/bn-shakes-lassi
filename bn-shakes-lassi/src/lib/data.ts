export interface ShowcaseItem {
  id: string;
  eyebrow: string;
  title: string;
  tagline: string;
  headline: string;
  description: string;
  price: string;
  image: string;
  features: string[];
  stats: { value: string; label: string }[];
  theme: "dark" | "light";
  bgClass: string;
  glowClass: string;
  accentClass: string;
  badgeClass: string;
  ctaClass: string;
}

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Lassi", href: "#mango-lassi" },
  { label: "Shakes", href: "#milkshakes" },
  { label: "Juices", href: "#juices" },
  { label: "Fries", href: "#fries" },
  { label: "Ice Cream", href: "#ice-cream" },
  { label: "Contact", href: "#contact" },
];

export const showcases: ShowcaseItem[] = [
  {
    id: "mango-lassi",
    eyebrow: "Introducing",
    title: "Mango Lassi",
    tagline: "The crown jewel of Indian refreshment. Reimagined.",
    headline: "Alphonso mango. Farm-fresh yogurt. Pure bliss.",
    description:
      "Every sip is a journey to mango orchards — thick, velvety, and impossibly refreshing. Made with real Alphonso mangoes and cultured yogurt, blended to silky perfection.",
    price: "₹89",
    image:
      "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=1400&q=90",
    features: [
      "100% real Alphonso mangoes",
      "Thick & creamy texture",
      "No artificial flavors",
      "Served ice-cold",
    ],
    stats: [
      { value: "4.9★", label: "Rating" },
      { value: "100%", label: "Real Fruit" },
      { value: "0g", label: "Artificial" },
      { value: "#1", label: "Bestseller" },
    ],
    theme: "dark",
    bgClass: "bg-[#0d0d0d]",
    glowClass: "bg-mango/40",
    accentClass: "text-mango",
    badgeClass: "bg-mango/20 text-mango",
    ctaClass:
      "bg-mango text-charcoal shadow-lg shadow-mango/30 hover:shadow-xl hover:shadow-mango/40",
  },
  {
    id: "milkshakes",
    eyebrow: "Premium Collection",
    title: "Milkshakes",
    tagline: "Indulgence, elevated. One sip at a time.",
    headline: "Rich. Decadent. Unforgettable.",
    description:
      "Handcrafted milkshakes that redefine indulgence. From classic chocolate to loaded Oreo — each shake is a masterpiece of flavor, texture, and pure joy.",
    price: "₹129",
    image:
      "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=1400&q=90",
    features: [
      "Premium ice cream base",
      "Real cookie & chocolate chunks",
      "Whipped to perfection",
      "Generous portions",
    ],
    stats: [
      { value: "12+", label: "Flavors" },
      { value: "4.8★", label: "Rating" },
      { value: "500ml", label: "Serving" },
      { value: "Top 3", label: "Ordered" },
    ],
    theme: "dark",
    bgClass: "bg-[#1a0a12]",
    glowClass: "bg-berry/30",
    accentClass: "text-berry-light",
    badgeClass: "bg-berry/20 text-berry-light",
    ctaClass:
      "bg-berry text-white shadow-lg shadow-berry/30 hover:shadow-xl hover:shadow-berry/40",
  },
  {
    id: "juices",
    eyebrow: "Fresh Pressed",
    title: "Fruit Juices",
    tagline: "Nature's energy. Bottled at peak freshness.",
    headline: "Vibrant. Pure. Alive.",
    description:
      "Cold-pressed from the finest seasonal fruits. No added sugar, no preservatives — just pure, vibrant juice that bursts with natural flavor and nutrients.",
    price: "₹79",
    image:
      "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=1400&q=90",
    features: [
      "Cold-pressed daily",
      "Zero added sugar",
      "Seasonal fruit selection",
      "Packed with vitamins",
    ],
    stats: [
      { value: "100%", label: "Natural" },
      { value: "0g", label: "Added Sugar" },
      { value: "8+", label: "Varieties" },
      { value: "Daily", label: "Fresh Press" },
    ],
    theme: "light",
    bgClass: "bg-cream",
    glowClass: "bg-fresh/25",
    accentClass: "text-fresh-dark",
    badgeClass: "bg-fresh/15 text-fresh-dark",
    ctaClass:
      "bg-fresh text-white shadow-lg shadow-fresh/30 hover:shadow-xl hover:shadow-fresh/40",
  },
  {
    id: "fries",
    eyebrow: "Crispy Perfection",
    title: "French Fries",
    tagline: "Golden. Crispy. Addictively good.",
    headline: "Crunch that speaks for itself.",
    description:
      "Twice-fried to golden perfection with a shatteringly crisp exterior and fluffy interior. Seasoned with our signature spice blend — the ultimate sidekick to any drink.",
    price: "₹99",
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=1400&q=90",
    features: [
      "Twice-fried technique",
      "Signature spice blend",
      "Peri Peri & Cheese options",
      "Served piping hot",
    ],
    stats: [
      { value: "2×", label: "Fried" },
      { value: "4.9★", label: "Rating" },
      { value: "5", label: "Flavors" },
      { value: "Hot", label: "Always Fresh" },
    ],
    theme: "dark",
    bgClass: "bg-[#141008]",
    glowClass: "bg-mango/25",
    accentClass: "text-mango-light",
    badgeClass: "bg-mango/20 text-mango-light",
    ctaClass:
      "bg-mango text-charcoal shadow-lg shadow-mango/30 hover:shadow-xl hover:shadow-mango/40",
  },
  {
    id: "ice-cream",
    eyebrow: "Sweet Escape",
    title: "Ice Cream",
    tagline: "Scoops of happiness. Sundaes of dreams.",
    headline: "Creamy clouds of pure delight.",
    description:
      "Artisan ice creams and extravagant sundaes crafted with premium ingredients. From classic vanilla to royal falooda — every scoop is a celebration.",
    price: "₹149",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=1400&q=90",
    features: [
      "Premium dairy base",
      "Real fruit & nut inclusions",
      "Falooda & sundae specials",
      "Made fresh daily",
    ],
    stats: [
      { value: "10+", label: "Flavors" },
      { value: "4.9★", label: "Rating" },
      { value: "Premium", label: "Dairy" },
      { value: "Daily", label: "Fresh Made" },
    ],
    theme: "light",
    bgClass: "bg-gradient-to-b from-[#fff5f8] to-cream",
    glowClass: "bg-berry/20",
    accentClass: "text-berry-dark",
    badgeClass: "bg-berry/15 text-berry-dark",
    ctaClass:
      "bg-berry text-white shadow-lg shadow-berry/30 hover:shadow-xl hover:shadow-berry/40",
  },
];

export const categories = [
  {
    id: "lassi",
    name: "Lassi",
    emoji: "🥭",
    description: "Thick, creamy & refreshingly traditional",
    image:
      "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=800&q=80",
    color: "from-mango to-mango-dark",
    items: ["Mango Lassi", "Rose Lassi", "Salted Lassi", "Kesar Lassi"],
  },
  {
    id: "shakes",
    name: "Shakes",
    emoji: "🥤",
    description: "Rich milkshakes blended to perfection",
    image:
      "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&q=80",
    color: "from-berry to-berry-dark",
    items: ["Chocolate Shake", "Oreo Shake", "Strawberry Shake", "Cold Coffee"],
  },
  {
    id: "juices",
    name: "Juices",
    emoji: "🍊",
    description: "Fresh-pressed fruit juices, no added sugar",
    image:
      "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=800&q=80",
    color: "from-fresh to-fresh-dark",
    items: ["Orange Juice", "Watermelon", "Pomegranate", "Mixed Fruit"],
  },
  {
    id: "ice-creams",
    name: "Ice Creams",
    emoji: "🍦",
    description: "Creamy scoops & sundaes to die for",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&q=80",
    color: "from-berry-light to-berry",
    items: ["Vanilla Scoop", "Mango Sundae", "Chocolate Dip", "Falooda"],
  },
  {
    id: "fries",
    name: "Fries",
    emoji: "🍟",
    description: "Crispy golden fries with bold flavors",
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=80",
    color: "from-mango-light to-mango",
    items: ["Classic Fries", "Peri Peri", "Cheese Fries", "Loaded Fries"],
  },
  {
    id: "snacks",
    name: "Snacks",
    emoji: "🥪",
    description: "Quick bites for every craving",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800&q=80",
    color: "from-fresh-light to-fresh",
    items: ["Sandwich", "Samosa", "Paneer Wrap", "Veg Burger"],
  },
];

export const bestSellers = [
  {
    id: 1,
    name: "Royal Mango Lassi",
    price: "₹89",
    rating: 4.9,
    tag: "Signature",
    image:
      "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=800&q=90",
  },
  {
    id: 2,
    name: "Oreo Monster Shake",
    price: "₹129",
    rating: 4.8,
    tag: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&q=90",
  },
  {
    id: 3,
    name: "Fresh Watermelon Juice",
    price: "₹79",
    rating: 4.7,
    tag: "Refreshing",
    image:
      "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=800&q=90",
  },
  {
    id: 4,
    name: "Mango Falooda",
    price: "₹149",
    rating: 4.9,
    tag: "Premium",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&q=90",
  },
];

export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=600&q=80",
    alt: "Mango lassi in glass",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&q=80",
    alt: "Chocolate milkshake",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=600&q=80",
    alt: "Fresh fruit juice",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80",
    alt: "Ice cream sundae",
    span: "col-span-1 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80",
    alt: "Crispy french fries",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80",
    alt: "Grilled sandwich",
    span: "col-span-2 row-span-1",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Regular Customer",
    avatar: "PS",
    rating: 5,
    text: "The mango lassi here is absolutely divine! Thick, creamy, and tastes like real Alphonso mangoes. My go-to spot every weekend.",
  },
  {
    id: 2,
    name: "Rahul Mehta",
    role: "Food Blogger",
    avatar: "RM",
    rating: 5,
    text: "BN Shakes & Lassi nails the perfect balance — premium quality without the premium price. Their Oreo shake is legendary!",
  },
  {
    id: 3,
    name: "Ananya Patel",
    role: "College Student",
    avatar: "AP",
    rating: 5,
    text: "Love the vibe and the variety! From fresh juices to loaded fries, everything is made fresh. The staff is super friendly too.",
  },
  {
    id: 4,
    name: "Vikram Singh",
    role: "Local Guide",
    avatar: "VS",
    rating: 5,
    text: "Hidden gem in the neighborhood. The falooda is a must-try — layers of flavor in every spoon. Highly recommend!",
  },
];

export const contactInfo = {
  phone: "+91 98765 43210",
  email: "hello@bnshakeslassi.com",
  address: "123 Flavor Street, Foodie Lane, Mumbai 400001",
  hours: "Mon – Sun: 10:00 AM – 11:00 PM",
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    whatsapp: "https://wa.me/919876543210",
  },
};
