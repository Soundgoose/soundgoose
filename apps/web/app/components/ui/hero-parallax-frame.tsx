"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

interface HeroParallaxFrameProps {
  children: ReactNode;
  className?: string;
}

/**
 * Gentle scroll-linked vertical shift for the hero Brand Kit waveform stage.
 */
export function HeroParallaxFrame({
  children,
  className,
}: HeroParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, scale }}>{children}</motion.div>
    </div>
  );
}
