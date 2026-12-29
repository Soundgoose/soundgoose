import type { Metadata } from "next";
import { SubpageShell } from "../../components/subpage-shell";

export const metadata: Metadata = {
  title: "Distribute | Soundgoose",
  description:
    "Prepare releases, organize metadata and artwork, and keep your catalog connected directly to your E-Press Kit.",
};

export default function DistributePage() {
  return (
    <SubpageShell
      eyebrow="Features · Distribute"
      title="Distribute"
      description="Prepare releases, organize metadata and artwork, and keep your catalog linked directly to your E-Press Kit while staying in control of your rights."
      ctaHref="/waitlist?interest=distribute"
      items={[
        {
          tag: "Release",
          title: "Guided release prep",
          description:
            "Manage WAV masters, 3000×3000 cover art, ISRCs, and credits in one place instead of scattered spreadsheets.",
        },
        {
          tag: "Catalog",
          title: "Connected to your E-Press Kit",
          description:
            "Every single, EP, or album links directly to your press kit so your story updates with each release.",
        },
        {
          tag: "Ownership",
          title: "Artist-first control",
          description:
            "Keep clear visibility over your catalog and rights, with a calmer process for moving existing releases.",
        },
      ]}
      faqs={[
        {
          q: "Should I take down my old distributor before transferring a catalog?",
          a: "No. Keep existing releases live until the new delivery is confirmed so you avoid streaming gaps and broken links.",
        },
        {
          q: "What do I need ready before releasing a single or EP?",
          a: "Clean master audio (typically WAV), square cover art (3000×3000px), accurate track and contributor credits, and any existing ISRCs or UPCs.",
        },
      ]}
    />
  );
}
