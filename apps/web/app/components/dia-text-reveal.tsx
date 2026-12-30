"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimate, useInView, useReducedMotion } from "motion/react";

export interface DiaTextRevealProps {
  /** Single phrase or array of phrases to reveal with the sweeping gradient band. */
  text: string | string[];
  /** Gradient color stops swept across the text before settling on `textColor`. */
  colors?: string[];
  /** Settled text color (defaults to inheriting the parent color). */
  textColor?: string;
  /** Duration of each sweep in seconds. */
  duration?: number;
  /** Initial delay before the first sweep in seconds. */
  delay?: number;
  /** Whether to repeat the sweep (cycles phrases when an array is provided). */
  repeat?: boolean;
  /** Pause between repeated sweeps in seconds. */
  repeatDelay?: number;
  /** Trigger reveal when scrolled into view. */
  startOnView?: boolean;
  /** Optional wrapper class name. */
  className?: string;
  /** Preserve italic styling for serif accents. */
  italic?: boolean;
}

const DEFAULT_COLORS = ["#008fc8", "#5ec4ee", "#a4b3ec", "#006a96"];

function buildGradient(colors: string[], textColor: string) {
  const stops = colors.join(", ");
  return `linear-gradient(90deg, ${textColor} 0%, ${textColor} 38%, ${stops}, ${textColor} 62%, ${textColor} 100%)`;
}

export function DiaTextReveal({
  text,
  colors = DEFAULT_COLORS,
  textColor = "var(--ink)",
  duration = 1.45,
  delay = 0.08,
  repeat = false,
  repeatDelay = 1.6,
  startOnView = false,
  className = "",
  italic = false,
}: DiaTextRevealProps) {
  const phrases = Array.isArray(text) ? text : [text];
  const [index, setIndex] = useState(0);
  const [settled, setSettled] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.4 });
  const canStart = startOnView ? isInView : true;

  useEffect(() => {
    if (shouldReduceMotion || !canStart) {
      return;
    }

    let cancelled = false;

    async function run() {
      if (delay > 0 && index === 0) {
        await new Promise((r) => setTimeout(r, delay * 1000));
      }

      while (!cancelled) {
        setSettled(false);
        if (!scope.current) break;

        // Sweep the horizontal color band from right-offscreen across the glyphs
        await animate(
          scope.current,
          { backgroundPosition: ["100% 50%", "0% 50%"] },
          {
            duration,
            ease: [0.22, 1, 0.36, 1],
          },
        );

        if (cancelled) break;
        setSettled(true);

        if (!repeat) break;

        await new Promise((r) => setTimeout(r, repeatDelay * 1000));
        if (cancelled) break;

        if (phrases.length > 1) {
          setIndex((prev) => (prev + 1) % phrases.length);
          break;
        }
      }
    }

    void run();

    return () => {
      cancelled = true;
    };
  }, [
    animate,
    canStart,
    delay,
    duration,
    index,
    phrases.length,
    repeat,
    repeatDelay,
    scope,
    shouldReduceMotion,
  ]);

  const currentPhrase = phrases[index] ?? phrases[0] ?? "";

  if (shouldReduceMotion) {
    return (
      <span
        className={className}
        style={{
          color: textColor,
          fontStyle: italic ? "italic" : undefined,
        }}
      >
        {currentPhrase}
      </span>
    );
  }

  return (
    <span ref={containerRef} className={`relative inline-block ${className}`}>
      <motion.span
        ref={scope}
        initial={{ opacity: 0, y: 12 }}
        animate={canStart ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{
          duration: 0.65,
          delay: index === 0 ? delay : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="inline-block will-change-[background-position,transform,opacity]"
        style={{
          fontStyle: italic ? "italic" : undefined,
          backgroundImage: settled
            ? undefined
            : buildGradient(colors, textColor),
          backgroundSize: settled ? undefined : "320% 100%",
          backgroundPosition: settled ? undefined : "100% 50%",
          backgroundClip: settled ? undefined : "text",
          WebkitBackgroundClip: settled ? undefined : "text",
          color: settled ? textColor : "transparent",
          transition: settled ? "color 0.25s ease" : undefined,
        }}
      >
        {currentPhrase}
      </motion.span>
    </span>
  );
}
