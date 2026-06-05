"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { contactInfo } from "@/lib/data";
import SectionHeader from "./ui/SectionHeader";
import ScrollReveal from "./ui/ScrollReveal";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Get in Touch"
          title="Visit or Reach Out"
          subtitle="We'd love to hear from you. Drop by our store, give us a call, or send a message — we're always happy to serve."
        />

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal direction="left">
            <div className="space-y-6">
              {[
                {
                  icon: "📍",
                  label: "Address",
                  value: contactInfo.address,
                },
                {
                  icon: "📞",
                  label: "Phone",
                  value: contactInfo.phone,
                  href: `tel:${contactInfo.phone.replace(/\s/g, "")}`,
                },
                {
                  icon: "✉️",
                  label: "Email",
                  value: contactInfo.email,
                  href: `mailto:${contactInfo.email}`,
                },
                {
                  icon: "🕐",
                  label: "Hours",
                  value: contactInfo.hours,
                },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ x: 4 }}
                  className="flex items-start gap-4 rounded-2xl bg-cream p-5 transition-shadow hover:shadow-md"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-charcoal/50">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-0.5 block font-medium text-charcoal transition-colors hover:text-mango-dark"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 font-medium text-charcoal">
                        {item.value}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}

              <div className="flex gap-3 pt-2">
                {[
                  { label: "Instagram", href: contactInfo.social.instagram, icon: "📸" },
                  { label: "Facebook", href: contactInfo.social.facebook, icon: "👍" },
                  { label: "WhatsApp", href: contactInfo.social.whatsapp, icon: "💬" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-mango/10 to-berry/10 text-lg transition-all hover:scale-110 hover:from-mango hover:to-mango-dark hover:shadow-md"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-gradient-to-br from-cream to-mango/5 p-6 shadow-lg shadow-mango/10 ring-1 ring-mango/10 md:p-8"
            >
              <h3 className="font-display text-xl font-bold text-charcoal">
                Send us a Message
              </h3>
              <p className="mt-1 text-sm text-charcoal/60">
                For orders, catering, or feedback
              </p>

              <div className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-charcoal">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full rounded-xl border border-charcoal/10 bg-white px-4 py-3 text-sm text-charcoal outline-none transition-all focus:border-mango focus:ring-2 focus:ring-mango/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-charcoal">
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-charcoal/10 bg-white px-4 py-3 text-sm text-charcoal outline-none transition-all focus:border-mango focus:ring-2 focus:ring-mango/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-charcoal">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@email.com"
                    className="w-full rounded-xl border border-charcoal/10 bg-white px-4 py-3 text-sm text-charcoal outline-none transition-all focus:border-mango focus:ring-2 focus:ring-mango/20"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-charcoal">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell us what you're craving..."
                    className="w-full resize-none rounded-xl border border-charcoal/10 bg-white px-4 py-3 text-sm text-charcoal outline-none transition-all focus:border-mango focus:ring-2 focus:ring-mango/20"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full rounded-full bg-gradient-to-r from-mango to-mango-dark py-3.5 text-sm font-semibold text-white shadow-lg shadow-mango/30 transition-shadow hover:shadow-xl"
                >
                  {submitted ? "Message Sent! ✓" : "Send Message"}
                </motion.button>
              </div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
