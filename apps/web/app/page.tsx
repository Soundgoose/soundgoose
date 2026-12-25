import Link from "next/link";
import { FAQ_ITEMS } from "./lib/content";
import { FaqAccordion } from "./components/faq-accordion";
import { FeatureShowcase } from "./components/feature-showcase";
import { HeroMarkControl } from "./components/hero-mark-control";
import { JourneyTimeline } from "./components/journey-timeline";
import { BlurFade } from "./components/ui/blur-fade";
import { HeroParallaxFrame } from "./components/ui/hero-parallax-frame";
import { ScrollProgress } from "./components/ui/scroll-progress";
import { ShimmerSurface } from "./components/ui/shimmer-surface";
import { TextGenerateEffect } from "./components/ui/text-generate-effect";

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <ScrollProgress />

      {/* Hero Section */}
      <section className="relative mx-auto max-w-6xl px-4 pt-12 pb-20 sm:px-6 sm:pt-20 sm:pb-28 lg:px-8">
        {/* Subtle Signal Blue radial wash anchored behind the waveform stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 right-0 hidden h-[420px] w-[420px] rounded-full opacity-35 blur-3xl lg:block"
          style={{
            background:
              "radial-gradient(circle, rgba(0, 143, 200, 0.24) 0%, transparent 70%)",
          }}
        />

        <div className="relative grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-7 lg:col-span-7">
            <TextGenerateEffect
              words="Your Music Journey deserves more"
              highlightWords={["more"]}
              className="text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.03em] text-ink"
            />

            <BlurFade delay={0.18} inView={false}>
              <p className="max-w-xl text-lg leading-relaxed text-ink-muted sm:text-xl">
                Soundgoose gives independent artists one home for their press
                kit, unfinished demos, creative community, and release prep.
              </p>
            </BlurFade>

            <BlurFade delay={0.28} inView={false}>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:gap-4">
                <ShimmerSurface className="w-fit">
                  <Link
                    href="/waitlist"
                    className="inline-flex min-h-[50px] items-center justify-center rounded-lg bg-action-btn px-8 text-base font-semibold text-white transition-all duration-200 hover:bg-action-btn-hover active:scale-[0.98]"
                  >
                    Join Waitlist
                  </Link>
                </ShimmerSurface>
                <a
                  href="#features"
                  className="inline-flex min-h-[50px] w-fit items-center justify-center rounded-lg border border-border-token bg-surface px-6 text-base font-medium text-ink transition-all duration-200 hover:border-signal/60 hover:bg-surface-secondary"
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
            <HeroParallaxFrame>
              <HeroMarkControl />
            </HeroParallaxFrame>
          </BlurFade>
        </div>
      </section>

      {/* Kinetic Journey Workflow Band */}
      <section className="border-y border-border-token bg-surface-secondary">
        <div className="mx-auto max-w-6xl space-y-12 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <BlurFade>
            <div className="grid gap-6 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <h2 className="text-2xl font-bold leading-tight text-ink sm:text-4xl">
                  From scattered folders to one connected artist workspace
                </h2>
              </div>
              <div className="md:col-span-5 md:text-right">
                <p className="text-base leading-relaxed text-ink-muted">
                  Every step of your music lives together instead of split
                  across voice notes, cloud drives, and bio links.
                </p>
              </div>
            </div>
          </BlurFade>

          <JourneyTimeline />
        </div>
      </section>

      {/* Interactive Features Section */}
      <section
        id="features"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      >
        <BlurFade>
          <div className="mb-12 max-w-2xl space-y-3">
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Built around the independent artist
            </h2>
            <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
              Explore the four core tools designed to grow with your music from
              first sketch to release.
            </p>
          </div>
        </BlurFade>

        <BlurFade delay={0.1}>
          <FeatureShowcase />
        </BlurFade>
      </section>

      {/* Mid-page Dark Navy Callout Band */}
      <section className="relative overflow-hidden bg-navy text-glacier">
        {/* Subtle Brand Kit logomark geometric watermark */}
        <img
          src="/brand/logomark-light.svg"
          alt=""
          aria-hidden="true"
          width={320}
          height={320}
          className="pointer-events-none absolute -right-14 -bottom-16 h-72 w-72 opacity-[0.07] select-none sm:right-6 sm:h-80 sm:w-80"
        />

        <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-8 px-4 py-20 sm:px-6 md:flex-row md:items-center md:justify-between md:py-24 lg:px-8">
          <BlurFade className="max-w-xl space-y-4">
            <h2 className="text-3xl font-bold leading-tight text-glacier sm:text-4xl">
              Reserve your spot before public launch
            </h2>
            <p className="text-base leading-relaxed text-[#C7D8E4] sm:text-lg">
              Join the waitlist for early access to EPK, Artist Feed, and
              Discover, plus free early Pro access for the first 100 artists.
            </p>
          </BlurFade>

          <BlurFade delay={0.12}>
            <ShimmerSurface className="w-fit">
              <Link
                href="/waitlist"
                className="inline-flex min-h-[50px] items-center justify-center rounded-lg bg-action-btn px-8 text-base font-semibold text-white transition-all duration-200 hover:bg-signal active:scale-[0.98]"
              >
                Join Waitlist
              </Link>
            </ShimmerSurface>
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
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="text-base leading-relaxed text-ink-muted">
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
