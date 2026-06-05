"use client";

import { motion } from "framer-motion";
import type { MotionValue } from "framer-motion";

interface MilkSplashProps {
  className?: string;
  rotate?: MotionValue<number>;
}

export default function MilkSplash({ className = "", rotate }: MilkSplashProps) {
  return (
    <motion.div
      className={`pointer-events-none absolute ${className}`}
      style={rotate ? { rotate } : undefined}
      aria-hidden
    >
      <motion.svg
        viewBox="0 0 400 400"
        className="h-full w-full"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <defs>
          <radialGradient id="milkGrad1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="70%" stopColor="#fff8f0" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#ffecd2" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="milkGrad2" cx="40%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#fff5e6" stopOpacity="0" />
          </radialGradient>
          <filter id="milkBlur">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        <motion.ellipse
          cx="200"
          cy="220"
          rx="160"
          ry="140"
          fill="url(#milkGrad1)"
          filter="url(#milkBlur)"
          animate={{ rx: [160, 170, 160], ry: [140, 150, 140] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.path
          d="M120 180 Q80 120 140 80 Q200 40 260 90 Q320 130 280 200 Q240 260 180 240 Q120 220 120 180Z"
          fill="url(#milkGrad2)"
          filter="url(#milkBlur)"
          animate={{ d: [
            "M120 180 Q80 120 140 80 Q200 40 260 90 Q320 130 280 200 Q240 260 180 240 Q120 220 120 180Z",
            "M130 175 Q90 115 150 85 Q205 45 255 95 Q315 135 275 195 Q235 255 175 235 Q125 215 130 175Z",
            "M120 180 Q80 120 140 80 Q200 40 260 90 Q320 130 280 200 Q240 260 180 240 Q120 220 120 180Z",
          ]}}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Droplets */}
        {[
          { cx: 90, cy: 100, r: 18, delay: 0 },
          { cx: 310, cy: 120, r: 14, delay: 0.5 },
          { cx: 340, cy: 200, r: 10, delay: 1 },
          { cx: 70, cy: 250, r: 12, delay: 1.5 },
        ].map((drop, i) => (
          <motion.circle
            key={i}
            cx={drop.cx}
            cy={drop.cy}
            r={drop.r}
            fill="white"
            opacity={0.7}
            filter="url(#milkBlur)"
            animate={{ cy: [drop.cy, drop.cy - 15, drop.cy], opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 3 + i * 0.3, repeat: Infinity, delay: drop.delay }}
          />
        ))}
      </motion.svg>
    </motion.div>
  );
}

export function MilkSplashSmall({ className = "" }: { className?: string }) {
  return (
    <motion.div
      className={`pointer-events-none ${className}`}
      animate={{ scale: [1, 1.05, 1], opacity: [0.4, 0.7, 0.4] }}
      transition={{ duration: 3, repeat: Infinity }}
      aria-hidden
    >
      <div
        className="h-full w-full rounded-full blur-xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,251,245,0.4) 50%, transparent 70%)",
        }}
      />
    </motion.div>
  );
}
