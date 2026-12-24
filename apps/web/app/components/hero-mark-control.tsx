"use client";

import { useState } from "react";
import { BrandMark } from "./brand-logo";

export function HeroMarkControl() {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative flex aspect-square w-60 items-center justify-center rounded-2xl border border-border-token bg-surface-secondary p-6 sm:w-72 md:w-80">
        <BrandMark
          size={280}
          animated={isPlaying}
          priority
          className="h-full w-full"
        />
      </div>

      <button
        type="button"
        onClick={() => setIsPlaying((prev) => !prev)}
        aria-pressed={!isPlaying}
        aria-label={
          isPlaying ? "Pause waveform animation" : "Play waveform animation"
        }
        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border-token bg-surface px-4 text-xs font-medium text-ink-muted transition-colors hover:bg-surface-secondary hover:text-ink"
      >
        {isPlaying ? (
          <>
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="currentColor"
              aria-hidden="true"
            >
              <rect x="2" y="1.5" width="3" height="9" rx="0.8" />
              <rect x="7" y="1.5" width="3" height="9" rx="0.8" />
            </svg>
            <span>Pause animation</span>
          </>
        ) : (
          <>
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M2.5 1.8a.6.6 0 0 1 .9-.52l7 4.2a.6.6 0 0 1 0 1.04l-7 4.2a.6.6 0 0 1-.9-.52V1.8Z" />
            </svg>
            <span>Play animation</span>
          </>
        )}
      </button>
    </div>
  );
}
