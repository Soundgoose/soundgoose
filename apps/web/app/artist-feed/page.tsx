import type { Metadata } from "next";
import { SubpageShell } from "../components/subpage-shell";

export const metadata: Metadata = {
  title: "Artist Feed | Soundgoose",
  description:
    "Share rough demos, verses, and the real creative process behind each song.",
};

export default function ArtistFeedPage() {
  return (
    <SubpageShell
      eyebrow="Features · Artist Feed"
      title="Show how every song"
      accent="comes together."
      description="Move past polished-only feeds. Post voice memos, rough demos, lyrics in progress, and studio updates so listeners can follow your journey before release day."
      ctaHref="/waitlist?interest=artist-feed"
      items={[
        {
          tag: "Process",
          title: "Demos & voice notes",
          description:
            "Share early takes and song ideas directly with fans and fellow musicians who appreciate the craft.",
        },
        {
          tag: "Story",
          title: "Behind the verses",
          description:
            "Attach context, chord progressions, or lyric drafts to every update so people connect deeper with the music.",
        },
        {
          tag: "Momentum",
          title: "Build before release",
          description:
            "Turn the weeks leading up to a drop into an ongoing story instead of a single announcement post.",
        },
      ]}
    />
  );
}
