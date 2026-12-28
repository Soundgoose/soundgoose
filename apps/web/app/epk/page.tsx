import type { Metadata } from "next";
import { SubpageShell } from "../components/subpage-shell";

export const metadata: Metadata = {
  title: "EPK | Soundgoose",
  description:
    "Your story, identity, press photos, and selected music in one shareable electronic press kit.",
};

export default function EpkPage() {
  return (
    <SubpageShell
      eyebrow="Features · Electronic Press Kit"
      title="One link that tells"
      accent="your story."
      description="Give promoters, venues, playlists, and press everything they need without juggling PDFs or broken folders. Keep your bio, press photos, videos, and standout tracks always up to date."
      ctaHref="/waitlist?interest=epk"
      items={[
        {
          tag: "Identity",
          title: "Bio & press photos",
          description:
            "Present short and long bios, high-resolution press stills, and brand assets in a clean layout built for booking and media.",
        },
        {
          tag: "Music",
          title: "Selected releases",
          description:
            "Pin the tracks and live recordings that best represent your sound right now, with direct listening links.",
        },
        {
          tag: "Booking",
          title: "Always current",
          description:
            "Update your link once and every promoter or collaborator sees your latest shows, stats, and contact info instantly.",
        },
      ]}
    />
  );
}
