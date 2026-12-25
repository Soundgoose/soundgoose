"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SITE_FEATURES, type FeatureItem } from "../lib/content";
import { SpotlightCard } from "./ui/spotlight-card";
import { cn } from "../lib/utils";

const EPK_WAVE_BARS = [
  28, 44, 62, 38, 70, 50, 82, 56, 36, 68, 48, 76, 40, 58, 30, 52, 64, 34,
];

const FEED_WAVE_BARS = [
  20, 34, 48, 66, 52, 30, 42, 74, 58, 28, 46, 60, 36, 22,
];

function InteractiveWaveform({
  bars,
  initialActive,
  heightScale,
  label,
}: {
  bars: number[];
  initialActive: number;
  heightScale: number;
  label: string;
}) {
  const [activeIndex, setActiveIndex] = useState(initialActive);

  return (
    <div
      className="flex items-end gap-1"
      role="group"
      aria-label={label}
    >
      {bars.map((h, idx) => {
        const isPlayed = idx <= activeIndex;
        const isCurrent = idx === activeIndex;
        return (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveIndex(idx)}
            onMouseEnter={() => setActiveIndex(idx)}
            aria-label={`Jump preview to bar ${idx + 1} of ${bars.length}`}
            className="flex h-10 flex-1 items-end rounded-sm focus-visible:outline-2"
          >
            <span
              className={cn(
                "block w-full rounded-sm transition-all duration-200",
                isCurrent
                  ? "bg-signal"
                  : isPlayed
                    ? "bg-signal/55"
                    : "bg-border-token hover:bg-signal/40",
              )}
              style={{
                height: `${Math.max(8, Math.round(h * heightScale))}px`,
              }}
            />
          </button>
        );
      })}
    </div>
  );
}

/**
 * Honest structural preview diagrams for each Soundgoose feature.
 * Contains no invented statistics, testimonials, or fake artist names.
 */
function FeaturePreview({ id }: { id: FeatureItem["id"] }) {
  if (id === "epk") {
    return (
      <div className="flex flex-col gap-4 rounded-xl border border-border-token bg-surface p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 border-b border-border-token pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-surface-secondary text-sm font-bold text-ink">
              SG
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">Your Artist Name</p>
              <p className="text-xs text-ink-muted">soundgoose.com/your-name</p>
            </div>
          </div>
          <span className="rounded-md bg-status-approved/12 px-2.5 py-1 text-xs font-semibold text-status-approved">
            Ready to share
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-surface-secondary p-3.5 transition-colors hover:bg-surface-secondary/80">
            <p className="text-xs font-semibold text-ink">Bio & Story</p>
            <p className="mt-1 text-xs text-ink-muted">
              Short press bio, long story, and influences in one view.
            </p>
          </div>
          <div className="rounded-lg bg-surface-secondary p-3.5 transition-colors hover:bg-surface-secondary/80">
            <p className="text-xs font-semibold text-ink">Press Photos</p>
            <p className="mt-1 text-xs text-ink-muted">
              High-resolution photos organized for venues and editors.
            </p>
          </div>
          <div className="rounded-lg bg-surface-secondary p-3.5 sm:col-span-2">
            <div className="mb-1.5 flex items-center justify-between">
              <p className="text-xs font-semibold text-ink">Featured Tracks</p>
              <span className="text-xs text-ink-muted">
                Hover or tap waveform
              </span>
            </div>
            <InteractiveWaveform
              bars={EPK_WAVE_BARS}
              initialActive={10}
              heightScale={0.44}
              label="Featured track waveform preview"
            />
          </div>
        </div>
      </div>
    );
  }

  if (id === "artist-feed") {
    return (
      <div className="flex flex-col gap-3 rounded-xl border border-border-token bg-surface p-5 sm:p-6">
        <div className="rounded-lg border border-border-token bg-surface-secondary p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-ink">
              Voice Memo Draft
            </span>
            <span className="rounded-md bg-status-review/12 px-2 py-0.5 text-xs font-semibold text-status-review">
              In Progress
            </span>
          </div>
          <p className="mt-2 text-sm text-ink-muted">
            Hook idea recorded late at night. Looking for feedback on the tempo
            switch before tracking guitars.
          </p>
          <div className="mt-2">
            <InteractiveWaveform
              bars={FEED_WAVE_BARS}
              initialActive={4}
              heightScale={0.4}
              label="Demo waveform preview"
            />
          </div>
        </div>

        <div className="rounded-lg border border-border-token bg-surface p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-ink">
              Verse Revision
            </span>
            <span className="text-xs text-ink-muted">Lyric notes</span>
          </div>
          <p className="mt-2 text-sm text-ink-muted">
            Second verse tightened up and paired with the live drum bounce.
          </p>
        </div>
      </div>
    );
  }

  if (id === "discover") {
    return (
      <div className="flex flex-col gap-3 rounded-xl border border-border-token bg-surface p-5 sm:p-6">
        <div className="flex flex-wrap gap-2 border-b border-border-token pb-4">
          <span className="rounded-md bg-action-btn px-3 py-1 text-xs font-semibold text-white">
            Artists
          </span>
          <span className="rounded-md border border-border-token bg-surface-secondary px-3 py-1 text-xs font-medium text-ink">
            Labels
          </span>
          <span className="rounded-md border border-border-token bg-surface-secondary px-3 py-1 text-xs font-medium text-ink">
            Demos
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-border-token bg-surface-secondary p-4 transition-colors hover:border-signal/50">
            <p className="text-xs font-semibold text-ink">
              Find collaborators
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              Browse vocalists, producers, and instrumentalists sharing real
              work.
            </p>
          </div>
          <div className="rounded-lg border border-border-token bg-surface-secondary p-4 transition-colors hover:border-signal/50">
            <p className="text-xs font-semibold text-ink">
              Connect with labels
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              Give independent labels a clear window into your catalog and
              direction.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border-token bg-surface p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-border-token pb-3">
        <p className="text-sm font-semibold text-ink">Release Checklist</p>
        <span className="rounded-md bg-status-review/12 px-2.5 py-1 text-xs font-semibold text-status-review">
          Coming soon
        </span>
      </div>
      <ul className="space-y-2.5 text-sm">
        <li className="flex items-center justify-between rounded-lg bg-surface-secondary px-3.5 py-2.5">
          <span className="font-medium text-ink">Audio master & metadata</span>
          <span className="text-xs font-semibold text-status-approved">
            Organized
          </span>
        </li>
        <li className="flex items-center justify-between rounded-lg bg-surface-secondary px-3.5 py-2.5">
          <span className="font-medium text-ink">Credits & split notes</span>
          <span className="text-xs font-semibold text-status-approved">
            Structured
          </span>
        </li>
        <li className="flex items-center justify-between rounded-lg bg-surface-secondary px-3.5 py-2.5">
          <span className="font-medium text-ink">Cover art & EPK sync</span>
          <span className="text-xs font-semibold text-status-review">
            Pre-release
          </span>
        </li>
      </ul>
    </div>
  );
}

export function FeatureShowcase() {
  const [activeId, setActiveId] = useState<string>(SITE_FEATURES[0]!.id);
  const shouldReduceMotion = useReducedMotion();

  const activeFeature =
    SITE_FEATURES.find((f) => f.id === activeId) ?? SITE_FEATURES[0]!;

  return (
    <div className="space-y-10">
      {/* Interactive Aceternity-inspired layoutId tab switcher */}
      <div
        role="tablist"
        aria-label="Soundgoose features"
        className="flex flex-wrap gap-2 border-b border-border-token pb-4"
      >
        {SITE_FEATURES.map((feature) => {
          const isActive = feature.id === activeFeature.id;
          return (
            <button
              key={feature.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`feature-panel-${feature.id}`}
              id={`feature-tab-${feature.id}`}
              onClick={() => setActiveId(feature.id)}
              className={cn(
                "relative inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors",
                isActive
                  ? "text-white"
                  : "text-ink-muted hover:bg-surface-secondary hover:text-ink",
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="activeFeatureTab"
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 380, damping: 32 }
                  }
                  className="absolute inset-0 rounded-lg bg-action-btn"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10 tabular-nums opacity-80">
                {feature.number}
              </span>
              <span className="relative z-10">
                {feature.id === "epk" ? "EPK" : feature.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Featured interactive panel */}
      <SpotlightCard className="rounded-2xl border border-border-token bg-surface-secondary p-6 sm:p-8 lg:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFeature.id}
            role="tabpanel"
            id={`feature-panel-${activeFeature.id}`}
            aria-labelledby={`feature-tab-${activeFeature.id}`}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="grid items-center gap-8 lg:grid-cols-12"
          >
            <div className="space-y-5 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-semibold tabular-nums text-signal">
                  {activeFeature.number}
                </span>
                {activeFeature.statusLabel && (
                  <span className="rounded-md bg-status-review/12 px-2.5 py-1 text-xs font-semibold text-status-review">
                    {activeFeature.statusLabel}
                  </span>
                )}
              </div>

              <h3 className="text-2xl font-bold text-ink sm:text-3xl">
                {activeFeature.title}
              </h3>
              <p className="text-lg font-medium text-ink">
                {activeFeature.summary}
              </p>
              <p className="text-base leading-relaxed text-ink-muted">
                {activeFeature.detail}
              </p>

              <ul className="space-y-2.5 pt-2">
                {activeFeature.highlights.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: shouldReduceMotion ? 0 : 0.06 * i,
                      duration: 0.28,
                    }}
                    className="flex items-start gap-3 text-sm text-ink"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-signal"
                    />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <FeaturePreview id={activeFeature.id} />
            </div>
          </motion.div>
        </AnimatePresence>
      </SpotlightCard>

      {/* Varied editorial index of all 4 features */}
      <div className="divide-y divide-border-token border-t border-border-token">
        {SITE_FEATURES.map((feature) => {
          const isSelected = feature.id === activeFeature.id;
          return (
            <button
              key={feature.id}
              type="button"
              onClick={() => setActiveId(feature.id)}
              className="group flex w-full flex-col gap-2 py-5 text-left transition-all duration-200 hover:pl-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <div className="flex items-baseline gap-4">
                <span className="text-sm font-semibold tabular-nums text-ink-muted transition-colors group-hover:text-signal">
                  {feature.number}
                </span>
                <span
                  className={cn(
                    "font-display text-lg font-semibold transition-colors sm:text-xl",
                    isSelected
                      ? "text-action-link"
                      : "text-ink group-hover:text-action-link",
                  )}
                >
                  {feature.title}
                </span>
                {feature.statusLabel && (
                  <span className="rounded-md bg-status-review/12 px-2 py-0.5 text-xs font-semibold text-status-review">
                    {feature.statusLabel}
                  </span>
                )}
              </div>
              <p className="max-w-md text-sm text-ink-muted sm:text-right">
                {feature.summary}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
