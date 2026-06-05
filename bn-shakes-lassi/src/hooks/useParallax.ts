"use client";

import { useRef } from "react";
import { useScroll, useTransform, type MotionValue } from "framer-motion";

interface ParallaxOptions {
  offset?: [string, string];
  yRange?: [number, number];
  scaleRange?: [number, number];
  opacityRange?: [number, number];
  rotateRange?: [number, number];
}

export function useParallax({
  offset = ["start end", "end start"],
  yRange = [0, -120],
  scaleRange = [1, 1.08],
  opacityRange = [1, 0.6],
  rotateRange = [0, 0],
}: ParallaxOptions = {}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: offset as ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const scale = useTransform(scrollYProgress, [0, 1], scaleRange);
  const opacity = useTransform(scrollYProgress, [0, 1], opacityRange);
  const rotate = useTransform(scrollYProgress, [0, 1], rotateRange);

  return { ref, scrollYProgress, y, scale, opacity, rotate };
}

export function useHeroParallax() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const splashRotate = useTransform(scrollYProgress, [0, 1], [0, 25]);

  return {
    ref,
    scrollYProgress,
    imageY,
    imageScale,
    textY,
    textOpacity,
    bgY,
    splashRotate,
  };
}

export type { MotionValue };
