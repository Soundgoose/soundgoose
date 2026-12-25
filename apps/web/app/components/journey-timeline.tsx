"use client";

import { motion, useReducedMotion } from "motion/react";

const STAGES = [
  {
    index: "01",
    label: "Capture the spark",
    detail: "Post rough demos, voice memos, and early verses before they are polished.",
  },
  {
    index: "02",
    label: "Frame your story",
    detail: "Keep bio, press photos, and featured tracks ready in one live EPK link.",
  },
  {
    index: "03",
    label: "Meet the right people",
    detail: "Let collaborators, producers, and independent labels find your real work.",
  },
  {
    index: "04",
    label: "Step into release",
    detail: "Organize credits, masters, and assets cleanly ahead of distribution.",
  },
];

export function JourneyTimeline() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative">
      {/* Animated horizontal track on desktop */}
      <div
        aria-hidden="true"
        className="mb-8 hidden h-[2px] w-full overflow-hidden bg-border-token lg:block"
      >
        <motion.div
          className="h-full origin-left bg-signal"
          initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {STAGES.map((stage, i) => (
          <motion.div
            key={stage.index}
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: 18 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.45,
              delay: shouldReduceMotion ? 0 : i * 0.09,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group space-y-2.5 border-t border-border-token pt-4 lg:border-t-0 lg:pt-0"
          >
            <div className="flex items-center gap-2.5">
              <span className="font-display text-sm font-bold tabular-nums text-signal">
                {stage.index}
              </span>
              <span className="h-[1px] flex-1 bg-border-token transition-colors duration-300 group-hover:bg-signal/50" />
            </div>
            <h3 className="font-display text-lg font-bold text-ink">
              {stage.label}
            </h3>
            <p className="text-sm leading-relaxed text-ink-muted">
              {stage.detail}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
