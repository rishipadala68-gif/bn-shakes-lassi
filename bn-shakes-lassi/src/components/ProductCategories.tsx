"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { categories } from "@/lib/data";
import SectionHeader from "./ui/SectionHeader";
import ScrollReveal from "./ui/ScrollReveal";

export default function ProductCategories() {
  return (
    <section id="categories" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Our Menu"
          title="Something for Every Craving"
          subtitle="From traditional lassi to loaded fries — explore our vibrant menu crafted with love and the finest ingredients."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <ScrollReveal key={category.id} delay={index * 0.1}>
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden rounded-3xl bg-cream shadow-lg shadow-charcoal/5"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-60 mix-blend-multiply`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 text-3xl drop-shadow-lg">
                    {category.emoji}
                  </span>
                  <h3 className="absolute bottom-4 left-4 font-display text-2xl font-bold text-white">
                    {category.name}
                  </h3>
                </div>

                <div className="p-5">
                  <p className="text-sm leading-relaxed text-charcoal/70">
                    {category.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-white px-3 py-1 text-xs font-medium text-charcoal/80 shadow-sm ring-1 ring-charcoal/5 transition-colors group-hover:bg-mango/10 group-hover:text-mango-dark"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
