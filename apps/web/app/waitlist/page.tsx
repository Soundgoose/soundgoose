import type { Metadata } from "next";
import Link from "next/link";
import { WAITLIST_PERKS } from "../lib/content";
import { SignupForm } from "../signup-form";
import { BlurFade } from "../components/ui/blur-fade";
import { ScrollProgress } from "../components/ui/scroll-progress";
import { SpotlightCard } from "../components/ui/spotlight-card";

export const metadata: Metadata = {
  title: "Join Waitlist | Soundgoose",
  description:
    "Join the Soundgoose waitlist for early access to EPK, Artist Feed, Discover, and free early Pro access for the first 100 artists.",
};

export default function WaitlistPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <ScrollProgress />

      <div className="mb-10">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-action-link transition-all hover:-translate-x-0.5 hover:opacity-80"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M10 3.5 5.5 8l4.5 4.5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Back to Soundgoose
        </Link>
      </div>

      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Perks & Context Column */}
        <div className="space-y-8 lg:col-span-6">
          <BlurFade inView={false} className="space-y-4">
            <h1 className="text-4xl font-bold leading-[1.06] tracking-tight text-ink sm:text-5xl">
              Join the Soundgoose waitlist
            </h1>
            <p className="text-lg leading-relaxed text-ink-muted">
              Be part of the first wave of independent artists bringing their
              EPK, demos, discovery, and release prep into one home.
            </p>
          </BlurFade>

          <div className="divide-y divide-border-token border-y border-border-token">
            {WAITLIST_PERKS.map((perk, idx) => (
              <BlurFade
                key={perk.title}
                inView={false}
                delay={0.08 + idx * 0.06}
                yOffset={10}
              >
                <div className="group flex gap-4 py-5 transition-all duration-200 hover:pl-1">
                  <span className="mt-0.5 font-display text-sm font-bold tabular-nums text-signal">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-lg font-semibold text-ink">
                        {perk.title}
                      </h2>
                      {perk.tag && (
                        <span className="rounded-md bg-status-approved/12 px-2.5 py-0.5 text-xs font-semibold text-status-approved">
                          {perk.tag}
                        </span>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {perk.description}
                    </p>
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>

        {/* Signup Form Card */}
        <BlurFade inView={false} delay={0.14} className="lg:col-span-6">
          <SpotlightCard className="rounded-2xl border border-border-token bg-surface-secondary p-6 sm:p-8 lg:p-10">
            <div className="mb-6 space-y-2">
              <h2 className="text-2xl font-bold text-ink">Reserve your spot</h2>
              <p className="text-sm text-ink-muted">
                Enter your email and optionally share your artist profile so we
                can tailor onboarding when your invite is ready.
              </p>
            </div>
            <SignupForm />
          </SpotlightCard>
        </BlurFade>
      </div>
    </main>
  );
}
