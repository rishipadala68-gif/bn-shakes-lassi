"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { bestSellers } from "@/lib/data";
import SectionHeader from "./ui/SectionHeader";
import ScrollReveal from "./ui/ScrollReveal";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`h-4 w-4 ${i < Math.floor(rating) ? "text-mango" : "text-charcoal/15"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="ml-1 text-sm font-medium text-charcoal/50">{rating}</span>
    </div>
  );
}

export default function BestSellers() {
  return (
    <section
      id="best-sellers"
      className="relative overflow-hidden bg-charcoal py-24 md:py-32"
    >
      <div className="absolute top-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-mango/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Fan Favorites"
          title="Best Sellers"
          subtitle="The drinks and treats our customers can't stop ordering."
          variant="light"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((item, index) => (
            <ScrollReveal key={item.id} delay={index * 0.1}>
              <motion.article
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10 backdrop-blur-sm"
              >
                <div className="relative h-64 overflow-hidden sm:h-72">
                  <Image
                    src={item.image.replace("w=600", "w=800")}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-mango px-3 py-1 text-xs font-bold text-charcoal">
                    {item.tag}
                  </span>
                  <div className="absolute right-4 bottom-4 left-4">
                    <h3 className="text-lg font-bold text-cream">{item.name}</h3>
                    <div className="mt-1 flex items-center justify-between">
                      <StarRating rating={item.rating} />
                      <span className="text-xl font-bold text-mango">{item.price}</span>
                    </div>
                  </div>
                </div>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
