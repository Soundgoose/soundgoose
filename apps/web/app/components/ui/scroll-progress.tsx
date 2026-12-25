"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/**
 * Inspired by MagicUI Scroll Progress (https://magicui.design/docs/components/scroll-progress).
 * Hairline Signal Blue timeline bar tracking reading progress down the artist journey.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[3px] origin-left bg-signal"
      style={{ scaleX }}
    />
  );
}
