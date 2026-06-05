"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { galleryImages } from "@/lib/data";
import SectionHeader from "./ui/SectionHeader";
import ScrollReveal from "./ui/ScrollReveal";

export default function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={ref} id="gallery" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Gallery"
          title="A Feast for the Eyes"
          subtitle="Every pour, scoop, and plate — captured at its most irresistible."
        />

        <motion.div style={{ y: parallaxY }} className="grid auto-rows-[200px] grid-cols-2 gap-3 md:auto-rows-[240px] md:grid-cols-4 md:gap-4">
          {galleryImages.map((image, index) => (
            <ScrollReveal
              key={image.alt}
              delay={index * 0.08}
              className={image.span}
            >
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="group relative h-full w-full overflow-hidden rounded-2xl md:rounded-3xl"
              >
                <Image
                  src={image.src.replace("w=600", "w=1000")}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent opacity-50 transition-opacity group-hover:opacity-70" />
                <p className="absolute bottom-5 left-5 translate-y-3 text-sm font-semibold text-cream opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                  {image.alt}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
