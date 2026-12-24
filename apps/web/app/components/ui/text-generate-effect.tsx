"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "../../lib/utils";

interface TextGenerateEffectProps {
  words: string;
  className?: string;
  highlightWords?: string[];
}

/**
 * Inspired by Aceternity UI TextGenerateEffect (https://ui.aceternity.com/components/text-generate-effect).
 * Staggers hero headline words into crisp view on first load.
 */
export function TextGenerateEffect({
  words,
  className,
  highlightWords = [],
}: TextGenerateEffectProps) {
  const shouldReduceMotion = useReducedMotion();
  const wordList = words.split(" ");
  const highlightSet = new Set(highlightWords.map((w) => w.toLowerCase()));

  return (
    <h1 className={cn(className)}>
      {wordList.map((word, index) => {
        const cleanWord = word.toLowerCase().replace(/[^a-z0-9]/g, "");
        const isHighlighted = highlightSet.has(cleanWord);

        if (shouldReduceMotion) {
          return (
            <span
              key={`${word}-${index}`}
              className={cn(
                "inline-block mr-[0.26em] last:mr-0",
                isHighlighted && "text-signal",
              )}
            >
              {word}
            </span>
          );
        }

        return (
          <motion.span
            key={`${word}-${index}`}
            initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.5,
              delay: 0.06 * index,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
              "inline-block mr-[0.26em] last:mr-0",
              isHighlighted && "text-signal",
            )}
          >
            {word}
          </motion.span>
        );
      })}
    </h1>
  );
}
