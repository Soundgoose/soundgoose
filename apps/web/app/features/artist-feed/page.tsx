import type { Metadata } from "next";
import { SubpageShell } from "../../components/subpage-shell";

export const metadata: Metadata = {
  title: "Artist Feed | Soundgoose",
  description:
    "Post voice memos, rough demos, lyric drafts, and studio notes so listeners can follow each song before release day.",
};

export default function ArtistFeedPage() {
  return (
    <SubpageShell
      eyebrow="Features · Artist Feed"
      title="Artist Feed"
      description="Go beyond finished release posts. Share voice memos, rough demos, lyric drafts, and studio notes so listeners can hear each track take shape before release day."
      ctaHref="/waitlist?interest=artist-feed"
      items={[
        {
          tag: "Process",
          title: "Demos & voice notes",
          description:
            "Post early phone recordings, rough bounces, and first hooks for listeners who care about how a song starts.",
        },
        {
          tag: "Story",
          title: "Behind the verses",
          description:
            "Add chord changes, lyric revisions, and brief notes so every update gives real context instead of just promo.",
        },
        {
          tag: "Momentum",
          title: "Build before release",
          description:
            "Turn the weeks before a drop into an ongoing story instead of relying on a single release-day post.",
        },
      ]}
      faqs={[
        {
          q: "Should I post unfinished demos before my song is out?",
          a: "Yes, selectively. Share a 30-second hook, an alternate verse, or a stripped vocal memo rather than the final master you plan to pitch.",
        },
        {
          q: "What do fans care about in behind-the-scenes posts?",
          a: "Specific turning points: the lyric you rewrote ten times, the synth patch that unlocked the chorus, or why you cut the bridge.",
        },
        {
          q: "Is the Artist Feed live in the initial rollout?",
          a: "Soundgoose is in pre-launch. Core catalog transfers and auto-generated E-Press Kits ship first, with the Artist Feed following in the same rollout phase.",
        },
      ]}
    />
  );
}
