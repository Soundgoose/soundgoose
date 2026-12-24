import Link from "next/link";
import { FAQ_ITEMS } from "./lib/content";
import { FaqAccordion } from "./components/faq-accordion";
import { FeatureShowcase } from "./components/feature-showcase";
import { HeroMarkControl } from "./components/hero-mark-control";
import { BlurFade } from "./components/ui/blur-fade";
import { ShimmerSurface } from "./components/ui/shimmer-surface";
import { TextGenerateEffect } from "./components/ui/text-generate-effect";

export default function Home() {
  return (
    <main className="overflow-x-clip">
      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-20 sm:px-6 sm:pt-20 sm:pb-28 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-7 lg:col-span-7">
            <TextGenerateEffect
              words="Your Music Journey deserves more"
              highlightWords={["more"]}
              className="text-4xl font-bold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-6xl"
            />

            <BlurFade delay={0.18} inView={false}>
              <p className="max-w-xl text-lg leading-relaxed text-ink-muted sm:text-xl">
                Soundgoose gives independent artists one home for their press
                kit, unfinished demos, creative community, and release prep.
              </p>
            </BlurFade>

            <BlurFade delay={0.28} inView={false}>
              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:gap-4">
                <ShimmerSurface className="w-fit">
                  <Link
                    href="/waitlist"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-action-btn px-7 text-base font-semibold text-white transition-colors hover:bg-action-btn-hover"
                  >
                    Join Waitlist
                  </Link>
                </ShimmerSurface>
                <a
                  href="#features"
                  className="inline-flex min-h-[48px] w-fit items-center justify-center rounded-lg border border-border-token bg-surface px-6 text-base font-medium text-ink transition-colors hover:bg-surface-secondary"
                >
                  See how it works
                </a>
              </div>
              <p className="mt-4 text-sm text-ink-muted">
                Free early Pro access for the first 100 artists.
              </p>
            </BlurFade>
          </div>

          <BlurFade
            delay={0.2}
            inView={false}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <HeroMarkControl />
          </BlurFade>
        </div>
      </section>

      {/* Editorial Bridge Band */}
      <section className="border-y border-border-token bg-surface-secondary">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <BlurFade>
            <div className="grid gap-6 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <h2 className="text-2xl font-bold leading-tight text-ink sm:text-3xl">
                  Your demos live in one app, your bio in a doc, and your press
                  photos in a forgotten folder.
                </h2>
              </div>
              <div className="md:col-span-5 md:text-right">
                <p className="text-base leading-relaxed text-ink-muted">
                  Soundgoose connects every step from rough verse to release
                  day so you can focus on making the music.
                </p>
              </div>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* Interactive Features Section */}
      <section
        id="features"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      >
        <BlurFade>
          <div className="mb-12 max-w-2xl space-y-3">
            <h2 className="text-3xl font-bold text-ink sm:text-4xl">
              Everything built around the independent artist
            </h2>
            <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
              Four connected tools designed to grow with your music from first
              sketch to release.
            </p>
          </div>
        </BlurFade>

        <BlurFade delay={0.1}>
          <FeatureShowcase />
        </BlurFade>
      </section>

      {/* Mid-page Waitlist Callout */}
      <section className="bg-navy text-glacier">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-16 sm:px-6 md:flex-row md:items-center md:justify-between md:py-20 lg:px-8">
          <BlurFade className="max-w-xl space-y-3">
            <h2 className="text-3xl font-bold leading-tight text-glacier sm:text-4xl">
              Reserve your spot before public launch
            </h2>
            <p className="text-base leading-relaxed text-[#C7D8E4]">
              Join the waitlist for early access to EPK, Artist Feed, and
              Discover, plus free early Pro access for the first 100 artists.
            </p>
          </BlurFade>

          <BlurFade delay={0.12}>
            <Link
              href="/waitlist"
              className="inline-flex min-h-[48px] w-fit items-center justify-center rounded-lg bg-action-btn px-7 text-base font-semibold text-white transition-colors hover:bg-signal"
            >
              Join Waitlist
            </Link>
          </BlurFade>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      >
        <div className="grid gap-10 lg:grid-cols-12">
          <BlurFade className="space-y-3 lg:col-span-4">
            <h2 className="text-3xl font-bold text-ink sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="text-base text-ink-muted">
              A quick overview before you join. More details are shared as each
              cohort opens.
            </p>
          </BlurFade>

          <BlurFade delay={0.1} className="lg:col-span-8">
            <FaqAccordion items={FAQ_ITEMS} />
          </BlurFade>
        </div>
      </section>
    </main>
  );
}
