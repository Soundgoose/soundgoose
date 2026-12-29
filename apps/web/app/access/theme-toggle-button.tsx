"use client";

import { AnimatedThemeToggler } from "../components/animated-theme-toggler";

export function ThemeToggleButton() {
  return (
    <AnimatedThemeToggler
      className="h-11 w-11 rounded-full transition-opacity hover:opacity-80"
      style={{
        background: "var(--cream)",
        border: "1px solid var(--line)",
        color: "var(--ink)",
      }}
    />
  );
}
