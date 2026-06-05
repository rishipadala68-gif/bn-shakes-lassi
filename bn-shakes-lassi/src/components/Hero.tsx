"use client";

import Image from "next/image";
import { motion, useTransform } from "framer-motion";
import { useHeroParallax } from "@/hooks/useParallax";
import FloatingProduce from "./effects/FloatingProduce";
import MilkSplash, { MilkSplashSmall } from "./effects/MilkSplash";

export default function Hero() {
  const {
    ref,
    scrollYProgress,
    imageY,
    imageScale,
    textY,
    textOpacity,
    bgY,
    splashRotate,
  } = useHeroParallax();

  const headlineScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.92]);
  const productRotateY = useTransform(scrollYProgress, [0, 1], [0, 8]);
  const productRotateX = useTransform(scrollYProgress, [0, 1], [0, -5]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-[130vh] overflow-hidden bg-[#050505] pt-20"
    >
      {/* Cinematic background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#111] to-[#1a1008]" />
        <div className="absolute top-0 left-1/2 h-[80vh] w-[120vw] -translate-x-1/2 rounded-full bg-mango/15 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-[50vh] w-[60vw] rounded-full bg-berry/10 blur-[100px]" />
        <div className="absolute bottom-0 left-0 h-[40vh] w-[50vw] rounded-full bg-mango/10 blur-[80px]" />
      </motion.div>

      <FloatingProduce />

      {/* Milk splashes */}
      <MilkSplash
        rotate={splashRotate}
        className="top-[15%] -left-[10%] h-[500px] w-[500px] opacity-40 md:h-[700px] md:w-[700px]"
      />
      <MilkSplash
        className="top-[30%] -right-[15%] h-[400px] w-[400px] opacity-30 md:h-[600px] md:w-[600px]"
      />
      <MilkSplashSmall className="absolute top-[60%] left-[30%] h-32 w-32" />
      <MilkSplashSmall className="absolute top-[20%] right-[25%] h-24 w-24" />

      {/* Hero content */}
      <div className="relative z-20 mx-auto flex max-w-7xl flex-col items-center px-4 pt-8 pb-32 sm:px-6 lg:px-8">
        {/* Headline — Apple style centered */}
        <motion.div
          style={{ y: textY, opacity: textOpacity, scale: headlineScale }}
          className="text-center"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm font-semibold tracking-[0.3em] text-mango uppercase"
          >
            BN Shakes & Lassi
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-5xl font-bold tracking-tight text-cream sm:text-7xl md:text-8xl lg:text-9xl"
          >
            Fresh.
            <br />
            <span className="bg-gradient-to-r from-mango via-mango-light to-mango bg-clip-text text-transparent">
              Cold.
            </span>
            <br />
            Delicious.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mx-auto mt-6 max-w-xl text-lg text-cream/50 md:text-xl"
          >
            Premium beverages & snacks. Crafted to make you crave every sip.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href="#mango-lassi"
              className="group relative overflow-hidden rounded-full bg-mango px-10 py-4 text-base font-semibold text-charcoal shadow-2xl shadow-mango/30 transition-all hover:scale-105 hover:shadow-mango/50"
            >
              <span className="relative z-10">Explore Collection</span>
            </a>
            <a
              href="#contact"
              className="rounded-full border border-cream/20 px-10 py-4 text-base font-semibold text-cream backdrop-blur-sm transition-all hover:border-mango/50 hover:bg-mango/10"
            >
              Visit Store
            </a>
          </motion.div>
        </motion.div>

        {/* Giant 3D product hero */}
        <motion.div
          style={{
            y: imageY,
            scale: imageScale,
            rotateY: productRotateY,
            rotateX: productRotateX,
          }}
          className="relative mt-12 w-full max-w-5xl perspective-[1400px] md:mt-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotateY: -12, rotateX: 8 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0, rotateX: 0 }}
            transition={{
              duration: 1.4,
              delay: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Multi-layer glow */}
            <div className="absolute inset-0 -m-16 rounded-full bg-mango/25 blur-[80px]" />
            <div className="absolute inset-0 -m-8 rounded-full bg-berry/15 blur-[60px]" />

            {/* Ground reflection */}
            <div
              className="absolute -bottom-8 left-1/2 h-12 w-2/3 -translate-x-1/2 rounded-[100%] bg-mango/20 blur-2xl"
              style={{ transform: "translateX(-50%) scaleY(0.4)" }}
            />

            {/* Main product */}
            <div className="relative aspect-square w-full max-w-3xl mx-auto md:max-w-4xl lg:max-w-5xl">
              <Image
                src="https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=1600&q=90"
                alt="Giant Royal Mango Lassi"
                fill
                priority
                className="object-contain drop-shadow-[0_60px_120px_rgba(255,159,28,0.35)]"
                sizes="(max-width: 768px) 100vw, 80vw"
              />
            </div>

            {/* Floating product labels */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[10%] -left-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-xl md:left-0"
            >
              <p className="text-xs text-cream/50">Signature</p>
              <p className="font-display text-lg font-bold text-mango">Royal Mango Lassi</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-[20%] -right-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-xl md:right-0"
            >
              <p className="text-2xl">🥭</p>
              <p className="text-xs font-semibold text-cream/70">Real Alphonso</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-mango px-6 py-2.5 shadow-lg shadow-mango/40"
            >
              <p className="text-sm font-bold text-charcoal">Starting at ₹89</p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <a
            href="#mango-lassi"
            className="flex flex-col items-center gap-3 text-cream/30 transition-colors hover:text-mango"
          >
            <span className="text-[10px] font-medium tracking-[0.3em] uppercase">
              Scroll to explore
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="h-10 w-[1px] bg-gradient-to-b from-transparent via-mango to-transparent"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
