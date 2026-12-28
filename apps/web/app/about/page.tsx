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
      title="A quieter, better home for"
      accent="independent music."
      description="Soundgoose started with a simple belief: independent artists shouldn't need six disconnected apps just to introduce themselves, share their process, collaborate, and release a song."
      ctaHref="/waitlist"
      items={[
        {
          tag: "Mission",
          title: "Built around the artist",
          description:
            "Every tool inside Soundgoose is shaped to protect your time, keep your creative identity intact, and help your music reach real listeners.",
        },
        {
          tag: "Craft",
          title: "Process matters as much as polish",
          description:
            "Great songs start messy. We celebrate demos, drafts, and collaboration—not just finished streaming links.",
        },
        {
          tag: "Early Access",
          title: "Growing with our first 100 artists",
          description:
            "Our founding cohort gets early pro access and directly influences what we build next.",
        },
      ]}
    />
  );
}
