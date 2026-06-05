"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { ShowcaseItem } from "@/lib/data";

interface ProductShowcaseProps {
  item: ShowcaseItem;
  index: number;
}

export default function ProductShowcase({ item, index }: ProductShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isReversed = index % 2 === 1;
  const isDark = item.theme === "dark";

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const imageScale = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0.85, 1, 1, 0.92]);
  const imageRotate = useTransform(
    scrollYProgress,
    [0, 1],
    isReversed ? [3, -3] : [-3, 3]
  );
  const textY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const glowOpacity = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0.3, 0.8, 0.3]);

  return (
    <section
      ref={sectionRef}
      id={item.id}
      className={`relative min-h-screen overflow-hidden py-24 md:py-32 ${item.bgClass}`}
    >
      {/* Ambient glow */}
      <motion.div
        style={{ opacity: glowOpacity }}
        className={`pointer-events-none absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] ${item.glowClass}`}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Apple-style intro line */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center md:mb-24"
        >
          <p className={`text-sm font-semibold tracking-[0.25em] uppercase ${item.accentClass}`}>
            {item.eyebrow}
          </p>
          <h2
            className={`mt-4 font-display text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl ${
              isDark ? "text-cream" : "text-charcoal"
            }`}
          >
            {item.title}
          </h2>
          <p
            className={`mx-auto mt-6 max-w-2xl text-lg leading-relaxed md:text-xl ${
              isDark ? "text-cream/60" : "text-charcoal/60"
            }`}
          >
            {item.tagline}
          </p>
        </motion.div>

        {/* Product reveal */}
        <div
          className={`flex flex-col items-center gap-12 lg:gap-20 ${
            isReversed ? "lg:flex-row-reverse" : "lg:flex-row"
          }`}
        >
          {/* Giant product image */}
          <motion.div
            style={{ y: imageY, scale: imageScale, rotateY: imageRotate }}
            className="relative flex-1 perspective-[1200px]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.7, rotateY: isReversed ? 15 : -15 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-full max-w-xl lg:max-w-2xl xl:max-w-3xl"
            >
              {/* 3D pedestal glow */}
              <div
                className={`absolute -inset-8 rounded-full blur-3xl ${item.glowClass}`}
                style={{ opacity: 0.5 }}
              />
              <div
                className="absolute bottom-0 left-1/2 h-8 w-3/4 -translate-x-1/2 rounded-[100%] bg-black/20 blur-2xl"
                style={{ transform: "translateX(-50%) scaleY(0.3)" }}
              />

              <div className="relative aspect-square">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-contain drop-shadow-[0_40px_80px_rgba(0,0,0,0.35)]"
                  sizes="(max-width: 768px) 90vw, 50vw"
                  priority={index < 2}
                />
              </div>

              {/* Price badge */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className={`absolute -right-2 -bottom-2 rounded-2xl px-5 py-3 backdrop-blur-xl sm:right-0 sm:bottom-4 ${
                  isDark
                    ? "bg-white/10 ring-1 ring-white/20"
                    : "bg-white/80 shadow-xl ring-1 ring-charcoal/5"
                }`}
              >
                <p className={`text-xs font-medium ${isDark ? "text-cream/50" : "text-charcoal/50"}`}>
                  Starting at
                </p>
                <p className={`font-display text-2xl font-bold ${item.accentClass}`}>
                  {item.price}
                </p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Feature copy */}
          <motion.div style={{ y: textY }} className="flex-1 lg:max-w-md">
            <motion.div
              initial={{ opacity: 0, x: isReversed ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3
                className={`font-display text-3xl font-bold tracking-tight md:text-4xl ${
                  isDark ? "text-cream" : "text-charcoal"
                }`}
              >
                {item.headline}
              </h3>
              <p
                className={`mt-4 text-base leading-relaxed md:text-lg ${
                  isDark ? "text-cream/60" : "text-charcoal/60"
                }`}
              >
                {item.description}
              </p>

              <ul className="mt-8 space-y-4">
                {item.features.map((feature, fi) => (
                  <motion.li
                    key={feature}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + fi * 0.1, duration: 0.6 }}
                    className="flex items-center gap-3"
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm ${item.badgeClass}`}
                    >
                      ✓
                    </span>
                    <span
                      className={`text-sm font-medium md:text-base ${
                        isDark ? "text-cream/80" : "text-charcoal/80"
                      }`}
                    >
                      {feature}
                    </span>
                  </motion.li>
                ))}
              </ul>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className={`mt-10 inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold transition-shadow ${item.ctaClass}`}
              >
                Order Now
                <span aria-hidden>→</span>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom spec strip — Apple style */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className={`mt-20 grid grid-cols-2 gap-6 border-t pt-10 md:grid-cols-4 md:gap-8 ${
            isDark ? "border-cream/10" : "border-charcoal/10"
          }`}
        >
          {item.stats.map((stat) => (
            <div key={stat.label} className="text-center md:text-left">
              <p className={`font-display text-2xl font-bold md:text-3xl ${item.accentClass}`}>
                {stat.value}
              </p>
              <p
                className={`mt-1 text-xs tracking-wide uppercase md:text-sm ${
                  isDark ? "text-cream/40" : "text-charcoal/40"
                }`}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
