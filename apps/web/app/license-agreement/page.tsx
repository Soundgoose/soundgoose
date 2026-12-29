import type { Metadata } from "next";
import { SubpageShell } from "../components/subpage-shell";

export const metadata: Metadata = {
  title: "License Agreement | Soundgoose",
  description:
    "How Soundgoose licenses content you choose to display or distribute.",
};

export default function LicenseAgreementPage() {
  return (
    <SubpageShell
      eyebrow="Legal · License Agreement"
      title="License"
      accent="Agreement."
      description="An overview of the limited license required to host, display, and deliver the music and media you upload to Soundgoose. Full terms will be published before Distribution launches."
      ctaLabel="Back to home"
      ctaHref="/"
      items={[
        {
          tag: "Rights",
          title: "Non-exclusive permission",
          description:
            "You grant Soundgoose only the permission needed to host, stream, and showcase the content you upload.",
        },
        {
          tag: "Ownership",
          title: "Full master ownership",
          description:
            "You keep ownership of your recordings, visuals, and brand assets at all times.",
        },
        {
          tag: "Removal",
          title: "Control over availability",
          description:
            "You can update or remove your content from your Soundgoose profile and EPK whenever you choose.",
        },
      ]}
    />
  );
}
