import type { Metadata } from "next";
import { SubpageShell } from "../components/subpage-shell";

export const metadata: Metadata = {
  title: "About Us | Soundgoose",
  description:
    "Why we are building Soundgoose as a home for independent artists.",
};

export default function AboutPage() {
  return (
    <SubpageShell
      eyebrow="About Us"
      title="About Us"
      description="Soundgoose started with a simple belief: independent artists shouldn't need six disconnected apps just to introduce themselves, share their process, collaborate, and release a song."
      ctaLabel="Join Waitlist"
      ctaHref="/waitlist"
      secondaryLabel="Back to home"
      secondaryHref="/"
      items={[
        {
          tag: "Mission",
          title: "Built around the artist",
          description:
            "Keep your time, rights, and catalog front and center, not lost across spreadsheets, DMs, and half-broken links.",
        },
        {
          tag: "Craft",
          title: "Process matters as much as polish",
          description:
            "Every record starts messy. We're building around real work, from early demos to clean, verified releases.",
        },
        {
          tag: "Early Access",
          title: "Growing with our first 100 artists",
          description:
            "Our founding cohort gets early access and shapes what ships next, starting in Jaipur and expanding outward.",
        },
      ]}
    />
  );
}
