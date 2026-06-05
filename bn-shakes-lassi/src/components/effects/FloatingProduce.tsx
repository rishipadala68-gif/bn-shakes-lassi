"use client";

import { type CSSProperties } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const mangoes = [
  { top: "8%", left: "6%", size: 72, rotate: -15, delay: 0, duration: 5 },
  { top: "18%", right: "8%", size: 56, rotate: 20, delay: 0.8, duration: 4.5 },
  { top: "62%", left: "4%", size: 48, rotate: -8, delay: 1.2, duration: 5.5 },
  { top: "75%", right: "12%", size: 64, rotate: 12, delay: 0.4, duration: 4.8 },
];

const strawberries = [
  { top: "28%", right: "4%", size: 52, rotate: -10, delay: 0.3, duration: 4.2 },
  { top: "48%", left: "10%", size: 44, rotate: 15, delay: 1, duration: 5 },
  { top: "85%", left: "18%", size: 40, rotate: -20, delay: 0.6, duration: 4.6 },
  { top: "12%", left: "22%", size: 36, rotate: 8, delay: 1.5, duration: 5.2 },
];

function FloatingFruit({
  src,
  alt,
  size,
  rotate,
  delay,
  duration,
  style,
}: {
  src: string;
  alt: string;
  size: number;
  rotate: number;
  delay: number;
  duration: number;
  style: CSSProperties;
}) {
  return (
    <motion.div
      className="absolute z-10"
      style={style}
      initial={{ opacity: 0, scale: 0, rotate: rotate - 30 }}
      animate={{ opacity: 1, scale: 1, rotate }}
      transition={{ duration: 0.8, delay, type: "spring", stiffness: 120 }}
    >
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [rotate, rotate + 8, rotate - 4, rotate],
        }}
        transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
        className="relative"
        style={{ width: size, height: size }}
      >
        <div
          className="absolute inset-0 rounded-full opacity-30 blur-xl"
          style={{
            background: "radial-gradient(circle, rgba(255,159,28,0.6) 0%, transparent 70%)",
            transform: "translateY(30%) scale(0.8)",
          }}
        />
        <Image
          src={src}
          alt={alt}
          width={size}
          height={size}
          className="relative drop-shadow-2xl"
          style={{
            filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.25))",
          }}
        />
      </motion.div>
    </motion.div>
  );
}

export default function FloatingProduce() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {mangoes.map((m, i) => (
        <FloatingFruit
          key={`mango-${i}`}
          src="https://images.unsplash.com/photo-1553279768-8650adbb12bf?w=200&q=80"
          alt=""
          size={m.size}
          rotate={m.rotate}
          delay={m.delay}
          duration={m.duration}
          style={{
            top: m.top,
            left: m.left,
            right: (m as { right?: string }).right,
          }}
        />
      ))}
      {strawberries.map((s, i) => (
        <FloatingFruit
          key={`berry-${i}`}
          src="https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=200&q=80"
          alt=""
          size={s.size}
          rotate={s.rotate}
          delay={s.delay}
          duration={s.duration}
          style={{
            top: s.top,
            left: s.left,
            right: (s as { right?: string }).right,
          }}
        />
      ))}
    </div>
  );
}
