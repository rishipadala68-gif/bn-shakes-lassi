"use client";

import ScrollReveal from "./ScrollReveal";

interface SectionHeaderProps {
  badge: string;
  title: string;
  subtitle: string;
  align?: "left" | "center";
  variant?: "light" | "dark";
}

export default function SectionHeader({
  badge,
  title,
  subtitle,
  align = "center",
  variant = "dark",
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  const isLight = variant === "light";

  return (
    <ScrollReveal className={`mb-12 md:mb-16 max-w-2xl ${alignClass}`}>
      <span
        className={`inline-block rounded-full px-4 py-1.5 text-sm font-semibold tracking-wide uppercase ${
          isLight
            ? "bg-mango/20 text-mango"
            : "bg-mango/15 text-mango-dark"
        }`}
      >
        {badge}
      </span>
      <h2
        className={`mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl ${
          isLight ? "text-cream" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      <p
        className={`mt-4 text-base leading-relaxed md:text-lg ${
          isLight ? "text-cream/70" : "text-charcoal/70"
        }`}
      >
        {subtitle}
      </p>
    </ScrollReveal>
  );
}
