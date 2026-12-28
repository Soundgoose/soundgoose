"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

type ThemeOption = "light" | "dark";
type LayoutMode = "side-by-side" | "split";

const QUICK_ROUTES = [
  { label: "Home", path: "/" },
  { label: "Waitlist", path: "/waitlist" },
  { label: "Access", path: "/access" },
] as const;

function buildPreviewUrl(path: string, theme: ThemeOption): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(normalized, "http://localhost");
  url.searchParams.set("sg-theme-preview", theme);
  return `${url.pathname}${url.search}${url.hash}`;
}

export function CompareClient() {
  const [mode, setMode] = useState<LayoutMode>("side-by-side");
  const [route, setRoute] = useState("/");
  const [leftTheme, setLeftTheme] = useState<ThemeOption>("light");
  const [rightTheme, setRightTheme] = useState<ThemeOption>("dark");
  const [syncScroll, setSyncScroll] = useState(true);
  const [splitPct, setSplitPct] = useState(50);
  const [dragging, setDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const leftFrameRef = useRef<HTMLIFrameElement | null>(null);
  const rightFrameRef = useRef<HTMLIFrameElement | null>(null);
  const syncingRef = useRef<"left" | "right" | null>(null);
  const syncTimerRef = useRef<number | null>(null);
  const cleanupLeftRef = useRef<(() => void) | null>(null);
  const cleanupRightRef = useRef<(() => void) | null>(null);

  const attachScrollSync = useCallback(
    (sourceSide: "left" | "right") => {
      if (sourceSide === "left") {
        cleanupLeftRef.current?.();
        cleanupLeftRef.current = null;
      } else {
        cleanupRightRef.current?.();
        cleanupRightRef.current = null;
      }

      if (!syncScroll) return;
      const source =
        sourceSide === "left" ? leftFrameRef.current : rightFrameRef.current;
      const target =
        sourceSide === "left" ? rightFrameRef.current : leftFrameRef.current;
      const sourceWin = source?.contentWindow;
      const targetWin = target?.contentWindow;
      if (!sourceWin || !targetWin) return;

      const onScroll = () => {
        if (syncingRef.current && syncingRef.current !== sourceSide) return;
        syncingRef.current = sourceSide;
        targetWin.scrollTo({
          top: sourceWin.scrollY,
          left: sourceWin.scrollX,
          behavior: "instant" as ScrollBehavior,
        });
        if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
        syncTimerRef.current = window.setTimeout(() => {
          syncingRef.current = null;
        }, 60);
      };

      sourceWin.addEventListener("scroll", onScroll, { passive: true });
      const cleanup = () => {
        sourceWin.removeEventListener("scroll", onScroll);
      };
      if (sourceSide === "left") {
        cleanupLeftRef.current = cleanup;
      } else {
        cleanupRightRef.current = cleanup;
      }
    },
    [syncScroll],
  );

  useEffect(() => {
    attachScrollSync("left");
    attachScrollSync("right");
    return () => {
      cleanupLeftRef.current?.();
      cleanupRightRef.current?.();
      if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    };
  }, [attachScrollSync, mode, route, leftTheme, rightTheme]);

  useEffect(() => {
    if (!dragging) return;

    const onMove = (e: PointerEvent) => {
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      setSplitPct(Math.min(95, Math.max(5, pct)));
    };

    const onUp = () => setDragging(false);

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [dragging]);

  const leftSrc = buildPreviewUrl(route, leftTheme);
  const rightSrc = buildPreviewUrl(route, rightTheme);

  const swapThemes = () => {
    setLeftTheme(rightTheme);
    setRightTheme(leftTheme);
  };

  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-zinc-950 text-zinc-100">
      <header className="flex h-13 shrink-0 items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-950/95 px-4 text-xs">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="rounded-md border border-zinc-800 px-2.5 py-1.5 text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-white"
          >
            ← Back
          </Link>
          <span className="hidden font-semibold tracking-tight text-zinc-100 sm:inline">
            Theme Compare
          </span>
          <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-medium text-amber-300">
            DEV
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-zinc-800 bg-zinc-900 p-0.5">
            {QUICK_ROUTES.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => setRoute(item.path)}
                className={`rounded-md px-2.5 py-1 transition-colors ${
                  route === item.path
                    ? "bg-zinc-700 text-white"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden h-5 w-px bg-zinc-800 md:block" />

          <div className="flex rounded-lg border border-zinc-800 bg-zinc-900 p-0.5">
            <button
              type="button"
              onClick={() => setMode("side-by-side")}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                mode === "side-by-side"
                  ? "bg-zinc-700 text-white"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Side by side
            </button>
            <button
              type="button"
              onClick={() => setMode("split")}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                mode === "split"
                  ? "bg-zinc-700 text-white"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Split wipe
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <label className="hidden items-center gap-1.5 text-zinc-300 lg:flex">
            <span className="text-zinc-500">L:</span>
            <select
              value={leftTheme}
              onChange={(e) => setLeftTheme(e.target.value as ThemeOption)}
              className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-1 text-zinc-100"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </label>
          <button
            type="button"
            onClick={swapThemes}
            title="Swap left and right themes"
            className="rounded border border-zinc-800 px-2 py-1 text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-white"
          >
            ⇄
          </button>
          <label className="hidden items-center gap-1.5 text-zinc-300 lg:flex">
            <span className="text-zinc-500">R:</span>
            <select
              value={rightTheme}
              onChange={(e) => setRightTheme(e.target.value as ThemeOption)}
              className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-1 text-zinc-100"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </label>
          <button
            type="button"
            onClick={() => setSyncScroll((s) => !s)}
            className={`rounded-md border px-2.5 py-1 transition-colors ${
              syncScroll
                ? "border-sky-500/40 bg-sky-500/15 text-sky-300"
                : "border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Sync scroll: {syncScroll ? "On" : "Off"}
          </button>
        </div>
      </header>

      <div ref={stageRef} className="relative flex-1 overflow-hidden">
        {mode === "side-by-side" ? (
          <div className="grid h-full w-full grid-cols-2 divide-x divide-zinc-800">
            <div className="relative h-full w-full">
              <span className="pointer-events-none absolute top-2.5 left-3 z-10 rounded-full bg-zinc-950/75 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-100 backdrop-blur">
                {leftTheme}
              </span>
              <iframe
                ref={leftFrameRef}
                key={`left-${route}-${leftTheme}`}
                src={leftSrc}
                title={`Preview ${leftTheme} theme`}
                onLoad={() => attachScrollSync("left")}
                className="h-full w-full border-0"
              />
            </div>
            <div className="relative h-full w-full">
              <span className="pointer-events-none absolute top-2.5 left-3 z-10 rounded-full bg-zinc-950/75 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-100 backdrop-blur">
                {rightTheme}
              </span>
              <iframe
                ref={rightFrameRef}
                key={`right-${route}-${rightTheme}`}
                src={rightSrc}
                title={`Preview ${rightTheme} theme`}
                onLoad={() => attachScrollSync("right")}
                className="h-full w-full border-0"
              />
            </div>
          </div>
        ) : (
          <div className="relative h-full w-full select-none">
            {/* Base layer (right theme) */}
            <iframe
              ref={rightFrameRef}
              key={`split-right-${route}-${rightTheme}`}
              src={rightSrc}
              title={`Preview ${rightTheme} theme`}
              onLoad={() => attachScrollSync("right")}
              className="absolute inset-0 h-full w-full border-0"
              style={{ pointerEvents: dragging ? "none" : "auto" }}
            />
            {/* Top clipped layer (left theme) */}
            <iframe
              ref={leftFrameRef}
              key={`split-left-${route}-${leftTheme}`}
              src={leftSrc}
              title={`Preview ${leftTheme} theme`}
              onLoad={() => attachScrollSync("left")}
              className="absolute inset-0 h-full w-full border-0"
              style={{
                clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
                pointerEvents: dragging ? "none" : "auto",
              }}
            />

            <span className="pointer-events-none absolute top-2.5 left-3 z-10 rounded-full bg-zinc-950/75 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-100 backdrop-blur">
              {leftTheme}
            </span>
            <span className="pointer-events-none absolute top-2.5 right-3 z-10 rounded-full bg-zinc-950/75 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-100 backdrop-blur">
              {rightTheme}
            </span>

            {/* Draggable divider */}
            <div
              role="slider"
              aria-label="Split comparison divider"
              aria-valuemin={5}
              aria-valuemax={95}
              aria-valuenow={Math.round(splitPct)}
              tabIndex={0}
              onPointerDown={() => setDragging(true)}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft")
                  setSplitPct((p) => Math.max(5, p - 2));
                if (e.key === "ArrowRight")
                  setSplitPct((p) => Math.min(95, p + 2));
              }}
              className="absolute inset-y-0 z-20 flex w-6 -translate-x-1/2 cursor-ew-resize items-center justify-center"
              style={{ left: `${splitPct}%` }}
            >
              <div className="h-full w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.6)]" />
              <div className="absolute flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-zinc-950/85 text-xs font-bold text-white shadow-lg backdrop-blur">
                ⋮
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
