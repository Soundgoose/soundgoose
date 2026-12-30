"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface ConsentPreferences {
  necessary: true;
  analytics: boolean;
  advertising: boolean;
  updatedAt: number;
  expiresAt: number;
}

const STORAGE_KEY = "sg-cookie-consent";
const SIX_MONTHS_MS = 180 * 24 * 60 * 60 * 1000;
const SIX_MONTHS_SECONDS = 180 * 24 * 60 * 60;

function readStoredConsent(): ConsentPreferences | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (
      typeof parsed.expiresAt !== "number" ||
      Date.now() > parsed.expiresAt ||
      typeof parsed.advertising !== "boolean" ||
      typeof parsed.analytics !== "boolean"
    ) {
      window.localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return {
      necessary: true,
      analytics: parsed.analytics,
      advertising: parsed.advertising,
      updatedAt:
        typeof parsed.updatedAt === "number" ? parsed.updatedAt : Date.now(),
      expiresAt: parsed.expiresAt,
    };
  } catch {
    return null;
  }
}

function saveConsent(analytics: boolean, advertising: boolean) {
  const now = Date.now();
  const payload: ConsentPreferences = {
    necessary: true,
    analytics,
    advertising,
    updatedAt: now,
    expiresAt: now + SIX_MONTHS_MS,
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    const value = encodeURIComponent(
      JSON.stringify({ necessary: true, analytics, advertising }),
    );
    document.cookie = `cookie_consent=${value}; max-age=${SIX_MONTHS_SECONDS}; path=/; SameSite=Lax`;
  } catch {
    // Ignore storage errors (e.g. private browsing restrictions)
  }
  return payload;
}

function CookieIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
      <path d="M8.5 8.5v.01" />
      <path d="M16 15.5v.01" />
      <path d="M12 12v.01" />
      <path d="M11 17v.01" />
      <path d="M7 14v.01" />
    </svg>
  );
}

export function CookieConsent() {
  const [mounted, setMounted] = useState(false);
  const [stored, setStored] = useState<ConsentPreferences | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);

  useEffect(() => {
    const existing = readStoredConsent();
    setStored(existing);
    if (existing) {
      setAnalytics(existing.analytics);
      setAdvertising(existing.advertising);
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || stored || dialogOpen || collapsed) return;
    const startY = window.scrollY;
    const handleScroll = () => {
      if (Math.abs(window.scrollY - startY) > 120) {
        setCollapsed(true);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mounted, stored, dialogOpen, collapsed]);

  if (!mounted) return null;

  const handleAcceptAll = () => {
    const next = saveConsent(true, true);
    setStored(next);
    setAnalytics(true);
    setAdvertising(true);
    setDialogOpen(false);
  };

  const handleRejectAll = () => {
    const next = saveConsent(false, false);
    setStored(next);
    setAnalytics(false);
    setAdvertising(false);
    setDialogOpen(false);
  };

  const handleSavePreferences = () => {
    const next = saveConsent(analytics, advertising);
    setStored(next);
    setDialogOpen(false);
  };

  const openPreferences = () => {
    if (stored) {
      setAnalytics(stored.analytics);
      setAdvertising(stored.advertising);
    }
    setDialogOpen(true);
  };

  return (
    <>
      {/* Floating Card Banner */}
      {!stored && !dialogOpen && !collapsed && (
        <aside
          role="region"
          aria-label="Cookie consent"
          className="fixed right-4 bottom-4 z-50 flex w-[calc(100vw-2rem)] max-w-[360px] flex-col gap-3.5 rounded-2xl border p-5 sm:right-6 sm:bottom-6"
          style={{
            borderColor: "var(--line)",
            background: "color-mix(in srgb, var(--paper) 97%, white)",
            boxShadow:
              "0 20px 50px rgba(18, 38, 59, 0.16), 0 4px 12px rgba(18, 38, 59, 0.08)",
            backdropFilter: "blur(14px)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
              style={{
                background: "color-mix(in srgb, var(--ink) 8%, transparent)",
                color: "var(--ink)",
              }}
            >
              <CookieIcon className="h-4 w-4" />
            </span>
            <h2
              className="text-[0.98rem] font-semibold tracking-[-0.015em]"
              style={{ color: "var(--ink)" }}
            >
              We value your privacy
            </h2>
          </div>

          <p
            className="text-[0.84rem] leading-relaxed"
            style={{ color: "var(--secondary)" }}
          >
            Cookies help keep Soundgoose secure, remember your settings, and
            measure advertising. Read our{" "}
            <Link
              href="/cookie-policy"
              className="font-medium underline underline-offset-2"
              style={{ color: "var(--blue)" }}
            >
              Cookie Policy
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy-policy"
              className="font-medium underline underline-offset-2"
              style={{ color: "var(--blue)" }}
            >
              Privacy Policy
            </Link>
            .
          </p>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleRejectAll}
              className="rounded-xl border px-3 py-2 text-[0.82rem] font-medium transition-colors"
              style={{
                borderColor: "var(--line)",
                background: "transparent",
                color: "var(--ink)",
              }}
            >
              Reject all
            </button>
            <button
              type="button"
              onClick={handleAcceptAll}
              className="rounded-xl border px-3 py-2 text-[0.82rem] font-medium transition-colors"
              style={{
                borderColor: "var(--blue)",
                background: "var(--blue)",
                color: "#f3eee2",
              }}
            >
              Accept all
            </button>
            <button
              type="button"
              onClick={openPreferences}
              className="col-span-2 rounded-xl border px-3 py-2 text-[0.82rem] font-medium transition-colors"
              style={{
                borderColor: "var(--line)",
                background: "color-mix(in srgb, var(--ink) 4%, transparent)",
                color: "var(--secondary)",
              }}
            >
              Manage preferences
            </button>
          </div>
        </aside>
      )}

      {/* Collapsed cookie icon (shown on scroll before a choice is made) */}
      {!stored && !dialogOpen && collapsed && (
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          aria-label="Open cookie consent"
          title="Cookie consent"
          className="fixed right-4 bottom-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border transition-transform hover:-translate-y-0.5 sm:right-6 sm:bottom-6"
          style={{
            borderColor: "var(--line)",
            background: "color-mix(in srgb, var(--paper) 97%, white)",
            color: "var(--ink)",
            boxShadow:
              "0 12px 30px rgba(18, 38, 59, 0.16), 0 2px 8px rgba(18, 38, 59, 0.08)",
            backdropFilter: "blur(14px)",
          }}
        >
          <CookieIcon className="h-5 w-5" />
        </button>
      )}

      {/* Preferences Panel (anchored bottom-right, same spot as the cookie card) */}
      {dialogOpen && (
        <div
          role="dialog"
          aria-labelledby="cookie-dialog-title"
          className="fixed right-4 bottom-4 z-50 w-[calc(100vw-2rem)] max-w-[360px] sm:right-6 sm:bottom-6"
        >
          <div
            className="relative flex w-full flex-col gap-4 rounded-2xl border p-5"
            style={{
              borderColor: "var(--line)",
              background: "color-mix(in srgb, var(--paper) 97%, white)",
              boxShadow:
                "0 20px 50px rgba(18, 38, 59, 0.18), 0 4px 12px rgba(18, 38, 59, 0.08)",
              backdropFilter: "blur(14px)",
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <h2
                  id="cookie-dialog-title"
                  className="text-2xl leading-tight"
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontWeight: 400,
                    color: "var(--ink)",
                  }}
                >
                  Cookie preferences
                </h2>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "var(--secondary)" }}
                >
                  Choose which cookies you allow on soundgoose.com. See our{" "}
                  <Link
                    href="/cookie-policy"
                    className="font-medium underline underline-offset-2"
                    style={{ color: "var(--blue)" }}
                  >
                    Cookie Policy
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy-policy"
                    className="font-medium underline underline-offset-2"
                    style={{ color: "var(--blue)" }}
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDialogOpen(false)}
                aria-label="Close cookie preferences"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm"
                style={{
                  borderColor: "var(--line)",
                  color: "var(--secondary)",
                }}
              >
                ×
              </button>
            </div>

            <div
              className="divide-y rounded-2xl border"
              style={{
                borderColor: "var(--line)",
                background: "color-mix(in srgb, var(--ink) 2.5%, transparent)",
              }}
            >
              <div className="flex items-start justify-between gap-4 p-4">
                <div className="space-y-1">
                  <div
                    className="text-sm font-semibold"
                    style={{ color: "var(--ink)" }}
                  >
                    Strictly necessary
                  </div>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "var(--secondary)" }}
                  >
                    Required for sign-in, security (Cloudflare), and saving your
                    cookie choices.
                  </p>
                </div>
                <span
                  className="mt-0.5 shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium"
                  style={{
                    background:
                      "color-mix(in srgb, var(--ink) 8%, transparent)",
                    color: "var(--secondary)",
                  }}
                >
                  Always on
                </span>
              </div>

              <label
                htmlFor="cc-advertising"
                className="flex cursor-pointer items-start justify-between gap-4 p-4"
                style={{ borderColor: "var(--line)" }}
              >
                <div className="space-y-1">
                  <div
                    className="text-sm font-semibold"
                    style={{ color: "var(--ink)" }}
                  >
                    Advertising &amp; measurement
                  </div>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "var(--secondary)" }}
                  >
                    Helps measure Meta Ads and Google Ads campaigns. Stored up
                    to 13 months max.
                  </p>
                </div>
                <input
                  id="cc-advertising"
                  type="checkbox"
                  checked={advertising}
                  onChange={(e) => setAdvertising(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0"
                  style={{ accentColor: "var(--blue)" }}
                />
              </label>

              <label
                htmlFor="cc-analytics"
                className="flex cursor-pointer items-start justify-between gap-4 p-4"
                style={{ borderColor: "var(--line)" }}
              >
                <div className="space-y-1">
                  <div
                    className="text-sm font-semibold"
                    style={{ color: "var(--ink)" }}
                  >
                    Analytics
                  </div>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "var(--secondary)" }}
                  >
                    Not currently used on soundgoose.com. Preference is saved
                    for future updates.
                  </p>
                </div>
                <input
                  id="cc-analytics"
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0"
                  style={{ accentColor: "var(--blue)" }}
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleRejectAll}
                className="rounded-xl border px-3 py-2 text-[0.82rem] font-medium transition-colors"
                style={{
                  borderColor: "var(--line)",
                  background: "transparent",
                  color: "var(--ink)",
                }}
              >
                Reject all
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="rounded-xl border px-3 py-2 text-[0.82rem] font-medium transition-colors"
                style={{
                  borderColor: "var(--ink)",
                  background: "var(--ink)",
                  color: "var(--paper)",
                }}
              >
                Accept all
              </button>
              <button
                type="button"
                onClick={handleSavePreferences}
                className="col-span-2 rounded-xl border px-3 py-2 text-[0.82rem] font-medium transition-colors"
                style={{
                  borderColor: "var(--blue)",
                  background: "var(--blue)",
                  color: "#f3eee2",
                }}
              >
                Save preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
