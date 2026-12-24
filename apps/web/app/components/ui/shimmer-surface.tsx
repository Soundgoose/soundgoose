"use client";

import { cn } from "../../lib/utils";

interface ShimmerSurfaceProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Inspired by MagicUI Shimmer Button (https://magicui.design/docs/components/shimmer-button).
 * Hover-triggered sweep so it adds tactile polish without perpetual background loops.
 */
export function ShimmerSurface({ children, className }: ShimmerSurfaceProps) {
  return (
    <div className={cn("group relative overflow-hidden rounded-lg", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
