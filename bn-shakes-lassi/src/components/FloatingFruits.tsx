"use client";

import { motion } from "framer-motion";

const fruits = [
  { emoji: "🥭", top: "12%", left: "5%", size: "text-4xl", delay: 0 },
  { emoji: "🍓", top: "25%", right: "8%", size: "text-3xl", delay: 0.5 },
  { emoji: "🍊", top: "55%", left: "3%", size: "text-3xl", delay: 1 },
  { emoji: "🍇", top: "70%", right: "5%", size: "text-4xl", delay: 1.5 },
  { emoji: "🍌", top: "40%", right: "3%", size: "text-2xl", delay: 0.8 },
  { emoji: "🫐", top: "85%", left: "10%", size: "text-2xl", delay: 2 },
];

export default function FloatingFruits() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {fruits.map((fruit, i) => (
        <motion.span
          key={i}
          className={`absolute ${fruit.size} opacity-20 select-none`}
          style={{
            top: fruit.top,
            left: fruit.left,
            right: fruit.right,
          }}
          animate={{
            y: [0, -15, 0],
            rotate: [0, 8, -8, 0],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            delay: fruit.delay,
            ease: "easeInOut",
          }}
        >
          {fruit.emoji}
        </motion.span>
      ))}
    </div>
  );
}
