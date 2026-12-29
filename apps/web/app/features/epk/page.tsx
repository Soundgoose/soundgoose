import type { Metadata } from "next";
import { SubpageShell } from "../../components/subpage-shell";

export const metadata: Metadata = {
  title: "E-Press Kit | Soundgoose",
  description:
    "Keep your bio, press photos, live clips, and standout tracks in one shareable E-Press Kit that stays up to date as you release.",
};

export default function EpkPage() {
  return (
    <SubpageShell
      eyebrow="Features · Electronic Press Kit"
      title="Electronic Press Kit"
      description="Stop sending promoters PDFs, Drive folders, and old SoundCloud links. Keep your bio, press photos, live clips, and standout tracks in one link that updates as you release."
      ctaHref="/waitlist?interest=epk"
      items={[
        {
          tag: "Identity",
          title: "Bio & press photos",
          description:
            "Short, medium, and long bios beside high-res horizontal and vertical photos, formatted for festival submissions, press features, and booking pitches.",
        },
        {
          tag: "Music",
          title: "Selected releases",
          description:
            "Pin the two or three tracks or live sessions that represent your sound right now, with direct listening links.",
        },
        {
          tag: "Booking",
          title: "Always current",
          description:
            "Update your kit once and share the same link everywhere, so promoters and curators never hit a dead URL or outdated info.",
        },
      ]}
      faqs={[
        {
          q: "What should an independent musician put on an E-Press Kit?",
          a: "A one-line hook, a short bio (plus a longer version), 2–3 pinned tracks or live videos, download-ready press photos, dated milestones or press quotes, and a direct booking contact.",
        },
        {
          q: "Do bedroom producers, DJs, and session players need an E-Press Kit?",
          a: "Yes, tailored to the work. DJs should highlight set clips and club or festival history. Producers and session players should focus on credits, reference links, and collab notes.",
        },
        {
          q: "Is Soundgoose’s E-Press Kit live right now?",
          a: "Soundgoose is in pre-launch. Join the waitlist for early access as catalog-connected E-Press Kits roll out.",
        },
      ]}
    />
  );
}
