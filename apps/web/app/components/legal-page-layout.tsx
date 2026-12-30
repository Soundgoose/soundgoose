"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";

export type LegalIconName =
  | "shield"
  | "lock"
  | "users"
  | "file"
  | "globe"
  | "cookie"
  | "clock"
  | "scale"
  | "alert"
  | "mail"
  | "cpu"
  | "music"
  | "check"
  | "flag"
  | "info"
  | "ban"
  | "refresh";

export interface LegalHighlight {
  icon: LegalIconName;
  title: string;
  description: string;
  tone?: "blue" | "signal" | "amber" | "emerald";
}

export interface LegalSection {
  id: string;
  title: string;
  shortTitle?: string;
  icon: LegalIconName;
  content: ReactNode;
}

export interface LegalPageLayoutProps {
  title: string;
  subtitle: string;
  glanceTitle: string;
  highlights: readonly LegalHighlight[];
  sections: readonly LegalSection[];
  contactTitle: string;
  contactDescription: string;
  contactEmail: string;
}

function LegalIcon({
  name,
  className = "w-5 h-5",
}: {
  name: LegalIconName;
  className?: string;
}) {
  switch (name) {
    case "shield":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        </svg>
      );
    case "lock":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      );
    case "users":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <path d="M16 3.128a4 4 0 0 1 0 7.744" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <circle cx="9" cy="7" r="4" />
        </svg>
      );
    case "file":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
          <path d="M14 2v4a2 2 0 0 0 2 2h4" />
          <path d="M10 9H8" />
          <path d="M16 13H8" />
          <path d="M16 17H8" />
        </svg>
      );
    case "globe":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
          <path d="M2 12h20" />
        </svg>
      );
    case "cookie":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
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
    case "clock":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      );
    case "scale":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
          <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
          <path d="M7 21h10" />
          <path d="M12 3v18" />
          <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
        </svg>
      );
    case "alert":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
          <path d="M12 9v4" />
          <path d="M12 17h.01" />
        </svg>
      );
    case "mail":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
          <rect x="2" y="4" width="20" height="16" rx="2" />
        </svg>
      );
    case "cpu":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect width="16" height="16" x="4" y="4" rx="2" />
          <rect width="6" height="6" x="9" y="9" rx="1" />
          <path d="M15 2v2" />
          <path d="M15 20v2" />
          <path d="M2 15h2" />
          <path d="M2 9h2" />
          <path d="M20 15h2" />
          <path d="M20 9h2" />
          <path d="M9 2v2" />
          <path d="M9 20v2" />
        </svg>
      );
    case "music":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      );
    case "check":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <path d="m9 11 3 3L22 4" />
        </svg>
      );
    case "flag":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
          <line x1="4" x2="4" y1="22" y2="15" />
        </svg>
      );
    case "info":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4" />
          <path d="M12 8h.01" />
        </svg>
      );
    case "ban":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="m4.9 4.9 14.2 14.2" />
        </svg>
      );
    case "refresh":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
          <path d="M21 3v5h-5" />
          <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
          <path d="M8 16H3v5" />
        </svg>
      );
  }
}

const TONE_STYLES: Record<
  NonNullable<LegalHighlight["tone"]>,
  { bg: string; color: string }
> = {
  blue: { bg: "rgba(0, 143, 200, 0.2)", color: "#5ec4ee" },
  signal: { bg: "rgba(94, 196, 238, 0.18)", color: "#9adbf6" },
  emerald: { bg: "rgba(16, 185, 129, 0.2)", color: "#6ee7b7" },
  amber: { bg: "rgba(245, 158, 11, 0.2)", color: "#fcd34d" },
};

export function LegalPageLayout({
  title,
  subtitle,
  glanceTitle,
  highlights,
  sections,
  contactTitle,
  contactDescription,
  contactEmail,
}: LegalPageLayoutProps) {
  const [openIds, setOpenIds] = useState<string[]>(() =>
    sections[0] ? [sections[0].id] : [],
  );

  const toggleSection = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const jumpToSection = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  return (
    <main className="min-h-screen pb-24">
      {/* Hero */}
      <section className="relative overflow-hidden pt-36 pb-16 sm:pt-44 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 right-0 h-[420px] w-[420px] rounded-full blur-3xl"
          style={{
            background: "color-mix(in srgb, var(--signal) 10%, transparent)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full blur-3xl"
          style={{
            background: "color-mix(in srgb, var(--blue) 8%, transparent)",
          }}
        />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <h1
            className="mb-5 leading-[1.04]"
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2.9rem, 5.8vw, 4.75rem)",
              fontWeight: 400,
              letterSpacing: "-0.025em",
              color: "var(--ink)",
            }}
          >
            {title}
          </h1>

          <p
            className="mx-auto max-w-2xl text-base leading-relaxed sm:text-lg"
            style={{ color: "var(--secondary)" }}
          >
            {subtitle}
          </p>
        </div>
      </section>

      {/* At a Glance Dark Card */}
      <section className="mx-auto max-w-4xl px-6 pb-8">
        <div
          className="rounded-3xl p-7 text-[#f3eee2] sm:p-8"
          style={{
            background:
              "linear-gradient(135deg, #12263b 0%, #193550 55%, #0e1f30 100%)",
            boxShadow: "0 18px 40px rgba(18, 38, 59, 0.14)",
          }}
        >
          <p
            className="mb-6 text-[11px] font-semibold uppercase tracking-[0.18em]"
            style={{
              fontFamily: "var(--font-mono)",
              color: "rgba(243, 238, 226, 0.65)",
            }}
          >
            {glanceTitle}
          </p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {highlights.map((item) => {
              const tone = TONE_STYLES[item.tone ?? "blue"];
              return (
                <div key={item.title} className="flex flex-col gap-2.5">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{ background: tone.bg, color: tone.color }}
                  >
                    <LegalIcon name={item.icon} className="h-5 w-5" />
                  </div>
                  <div className="text-sm font-semibold text-[#f3eee2] sm:text-[0.95rem]">
                    {item.title}
                  </div>
                  <p
                    className="text-xs leading-relaxed sm:text-[0.82rem]"
                    style={{ color: "rgba(243, 238, 226, 0.72)" }}
                  >
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="mx-auto max-w-4xl px-6 pb-8">
        <div
          className="rounded-2xl border p-6"
          style={{
            borderColor: "var(--line)",
            background:
              "color-mix(in srgb, var(--paper) 90%, var(--cream) 10%)",
          }}
        >
          <p
            className="mb-4 text-[11px] font-semibold uppercase tracking-[0.16em]"
            style={{
              fontFamily: "var(--font-mono)",
              color: "var(--secondary)",
            }}
          >
            Quick Navigation
          </p>
          <div className="flex flex-wrap gap-2">
            {sections.map((section) => {
              const isOpen = openIds.includes(section.id);
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => jumpToSection(section.id)}
                  className="rounded-full border px-3 py-1.5 text-xs font-medium transition-all"
                  style={{
                    borderColor: isOpen
                      ? "color-mix(in srgb, var(--blue) 55%, transparent)"
                      : "var(--line)",
                    background: isOpen
                      ? "var(--blue)"
                      : "color-mix(in srgb, var(--paper) 96%, white)",
                    color: isOpen ? "#f3eee2" : "var(--secondary)",
                  }}
                >
                  {section.shortTitle ?? section.title}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Accordion Sections */}
      <section className="mx-auto max-w-4xl px-6">
        <div className="flex flex-col gap-3">
          {sections.map((section) => {
            const isOpen = openIds.includes(section.id);
            return (
              <div
                key={section.id}
                id={section.id}
                className="scroll-mt-28 overflow-hidden rounded-2xl border transition-all duration-300"
                style={{
                  borderColor: isOpen
                    ? "color-mix(in srgb, var(--blue) 35%, transparent)"
                    : "var(--line)",
                  background: isOpen
                    ? "color-mix(in srgb, var(--paper) 96%, white)"
                    : "color-mix(in srgb, var(--paper) 92%, var(--cream) 8%)",
                  boxShadow: isOpen
                    ? "0 12px 32px rgba(18, 38, 59, 0.06)"
                    : "none",
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleSection(section.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between p-5 text-left transition-colors sm:p-6"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors"
                      style={{
                        background: isOpen
                          ? "var(--blue)"
                          : "color-mix(in srgb, var(--ink) 7%, transparent)",
                        color: isOpen ? "#f3eee2" : "var(--secondary)",
                      }}
                    >
                      <LegalIcon name={section.icon} className="h-5 w-5" />
                    </div>
                    <span
                      className="text-base font-semibold transition-colors sm:text-[1.08rem]"
                      style={{
                        color: isOpen ? "var(--blue)" : "var(--ink)",
                      }}
                    >
                      {section.title}
                    </span>
                  </div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className={`ml-4 h-5 w-5 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    style={{
                      color: isOpen ? "var(--blue)" : "var(--secondary)",
                    }}
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {isOpen && (
                  <div
                    className="border-t px-5 pb-6 pt-5 sm:px-6"
                    style={{ borderColor: "var(--line)" }}
                  >
                    <div className="legal-prose space-y-4 text-sm leading-relaxed sm:text-[0.95rem]">
                      {section.content}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Contact CTA Card */}
        <div
          className="mt-12 rounded-3xl p-8 text-center text-[#f3eee2]"
          style={{
            background:
              "linear-gradient(135deg, #006a96 0%, #005173 60%, #12263b 100%)",
            boxShadow: "0 18px 40px rgba(0, 81, 115, 0.22)",
          }}
        >
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center opacity-85">
            <LegalIcon name="mail" className="h-7 w-7" />
          </div>
          <h2
            className="mb-2 text-3xl leading-tight sm:text-4xl"
            style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 400,
              color: "#f3eee2",
            }}
          >
            {contactTitle}
          </h2>
          <p
            className="mx-auto mb-6 max-w-md text-sm leading-relaxed"
            style={{ color: "rgba(243, 238, 226, 0.84)" }}
          >
            {contactDescription}
          </p>
          <a
            href={`mailto:${contactEmail}`}
            className="inline-flex items-center gap-2 rounded-full bg-[#f3eee2] px-6 py-3 text-sm font-semibold no-underline transition-transform hover:-translate-y-0.5"
            style={{ color: "#005173" }}
          >
            <LegalIcon name="mail" className="h-4 w-4" />
            <span>{contactEmail}</span>
          </a>
          <p
            className="mt-5 text-xs leading-relaxed"
            style={{ color: "rgba(243, 238, 226, 0.65)" }}
          >
            Soundgoose Mediatech LLP · Flat No. 105, B Block, City Empire,
            Heerapura, Dhabas Road, Heerapura, Jaipur - 302021, India
          </p>
        </div>

        {/* Cross links */}
        <nav
          aria-label="Legal documents"
          className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium"
          style={{ color: "var(--secondary)" }}
        >
          <Link href="/privacy-policy" className="no-underline hover:underline">
            Privacy Policy
          </Link>
          <Link href="/cookie-policy" className="no-underline hover:underline">
            Cookie Policy
          </Link>
          <Link
            href="/community-guidelines"
            className="no-underline hover:underline"
          >
            Community Guidelines
          </Link>
          <Link href="/terms-of-use" className="no-underline hover:underline">
            Terms of Use
          </Link>
        </nav>
      </section>
    </main>
  );
}

export function LegalTable({
  headers,
  rows,
}: {
  headers: readonly string[];
  rows: readonly (readonly ReactNode[])[];
}) {
  return (
    <div
      className="my-2 overflow-x-auto rounded-xl border"
      style={{ borderColor: "var(--line)" }}
    >
      <table className="w-full border-collapse text-left text-xs sm:text-[0.84rem]">
        <thead>
          <tr
            style={{
              background: "color-mix(in srgb, var(--ink) 5%, transparent)",
              borderBottom: "1px solid var(--line)",
            }}
          >
            {headers.map((header) => (
              <th
                key={header}
                className="px-4 py-3 font-semibold whitespace-nowrap"
                style={{ color: "var(--ink)" }}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              style={{
                borderBottom:
                  rowIndex < rows.length - 1
                    ? "1px solid var(--line)"
                    : undefined,
              }}
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="px-4 py-3 align-top leading-relaxed"
                  style={{ color: "var(--secondary)" }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
