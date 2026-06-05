"use client";

import { motion } from "framer-motion";

const items = [
  "🥭 Mango Lassi",
  "🥤 Premium Shakes",
  "🍊 Fresh Juices",
  "🍟 Crispy Fries",
  "🍦 Ice Cream",
  "✨ Made Fresh Daily",
  "🌿 100% Real Ingredients",
  "❄️ Served Ice Cold",
];

export default function MarqueeBanner() {
  return (
    <div className="overflow-hidden border-y border-charcoal/5 bg-charcoal py-4">
      <motion.div
        animate={{ x: [0, -1920] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="flex w-max gap-12"
      >
        {[...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className="whitespace-nowrap text-sm font-semibold tracking-wide text-cream/70"
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
