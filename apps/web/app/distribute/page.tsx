import type { Metadata } from "next";
import { SubpageShell } from "../components/subpage-shell";

export const metadata: Metadata = {
  title: "Distribute | Soundgoose",
  description:
    "Take your music cleanly from studio session to worldwide release.",
};

export default function DistributePage() {
  return (
    <SubpageShell
      eyebrow="Features · Distribute"
      title="From the studio"
      accent="to every listener."
      description="Prepare releases, organize metadata and artwork, and keep your catalog connected directly to your EPK and artist story—without losing control of your rights."
      ctaHref="/waitlist?interest=distribute"
      items={[
        {
          tag: "Release",
          title: "Guided release prep",
          description:
            "Track masters, cover art, credits, and release dates in one clear checklist before anything goes live.",
        },
        {
          tag: "Catalog",
          title: "Connected to your EPK",
          description:
            "Every released single, EP, or album links back to your Soundgoose identity automatically.",
        },
        {
          tag: "Ownership",
          title: "Artist-first control",
          description:
            "Keep your independence front and center with transparent release tools designed around your catalog.",
        },
      ]}
    />
  );
}
