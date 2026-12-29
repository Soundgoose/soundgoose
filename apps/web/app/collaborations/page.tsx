import type { Metadata } from "next";
import { SubpageShell } from "../components/subpage-shell";

export const metadata: Metadata = {
  title: "Collaborations | Soundgoose",
  description:
    "Connect with independent artists, producers, vocalists, and songwriters to create together.",
};

export default function CollaborationsPage() {
  return (
    <SubpageShell
      eyebrow="Features · Collaborations"
      title="Find the people"
      accent="to build with."
      description="Discover independent musicians, producers, engineers, and visual creatives who share your sound and work ethic—and turn rough ideas into finished records."
      ctaHref="/waitlist?interest=collaborations"
      items={[
        {
          tag: "Discovery",
          title: "Match by sound",
          description:
            "Explore artists and producers by style, role, and availability instead of cold-messaging in crowded social feeds.",
        },
        {
          tag: "Workflow",
          title: "Idea to session",
          description:
            "Share references, stems, and notes cleanly so collaborations stay organized from the first draft to the final mix.",
        },
        {
          tag: "Community",
          title: "Built for independents",
          description:
            "A creative space focused on real output, mutual respect, and helping independent artists finish better music.",
        },
      ]}
    />
  );
}
