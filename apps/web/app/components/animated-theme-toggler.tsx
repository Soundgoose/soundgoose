"use client";

import { useCallback, useRef, type ButtonHTMLAttributes } from "react";
import { flushSync } from "react-dom";
import { cn } from "../lib/utils";
import { useTheme } from "./theme-provider";

interface AnimatedThemeTogglerProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  duration?: number;
}

/**
 * Animated circular View Transitions theme toggler inspired by Magic UI's
 * animated-theme-toggler, wired to Soundgoose's ThemeProvider (data-theme).
 */
export function AnimatedThemeToggler({
  className,
  duration = 450,
  onClick,
  ...props
}: AnimatedThemeTogglerProps) {
  const { theme, setTheme, mounted } = useTheme();
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const isDark = mounted && theme === "dark";

  const handleToggle = useCallback(
    async (e: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(e);
      if (e.defaultPrevented) return;

      const next = theme === "dark" ? "light" : "dark";
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready: Promise<void>;
        };
      };

      const target = buttonRef.current ?? e.currentTarget;
      if (!doc.startViewTransition || prefersReduced || !target) {
        setTheme(next);
        return;
      }

      const rect = target.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      await doc.startViewTransition(() => {
        flushSync(() => {
          setTheme(next);
        });
      }).ready;

      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    },
    [duration, onClick, setTheme, theme],
  );

  const label = mounted
    ? isDark
      ? "Switch to light mode"
      : "Switch to dark mode"
    : "Toggle color theme";

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className={cn("theme-toggle", className)}
      {...props}
    >
      <span className="theme-toggle-icons" aria-hidden="true">
        <svg
          className={cn("theme-icon theme-icon-sun", isDark && "active")}
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
        <svg
          className={cn("theme-icon theme-icon-moon", !isDark && "active")}
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      </span>
    </button>
  );
}
