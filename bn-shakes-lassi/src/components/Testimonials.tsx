"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/lib/data";
import SectionHeader from "./ui/SectionHeader";
import ScrollReveal from "./ui/ScrollReveal";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-gradient-to-br from-berry/5 via-cream to-mango/10 py-20 md:py-28"
    >
      <div className="absolute -top-20 -left-20 h-60 w-60 rounded-full bg-berry/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Testimonials"
          title="What Our Customers Say"
          subtitle="Don't just take our word for it — hear from the people who keep coming back for more."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((item, index) => (
            <ScrollReveal key={item.id} delay={index * 0.1}>
              <motion.article
                whileHover={{ y: -6 }}
                className="flex h-full flex-col rounded-3xl bg-white p-6 shadow-lg shadow-charcoal/5 ring-1 ring-charcoal/5"
              >
                <div className="mb-4 flex gap-0.5">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <svg
                      key={i}
                      className="h-5 w-5 text-mango"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <p className="flex-1 text-sm leading-relaxed text-charcoal/80">
                  &ldquo;{item.text}&rdquo;
                </p>

                <div className="mt-6 flex items-center gap-3 border-t border-charcoal/5 pt-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-mango to-berry text-sm font-bold text-white">
                    {item.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-charcoal">
                      {item.name}
                    </p>
                    <p className="text-xs text-charcoal/50">{item.role}</p>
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
