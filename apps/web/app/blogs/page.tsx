import type { Metadata } from "next";
import { SubpageShell } from "../components/subpage-shell";

export const metadata: Metadata = {
  title: "Blogs | Soundgoose",
  description:
    "Practical guides, release breakdowns, and stories for independent artists.",
};

export default function BlogsPage() {
  return (
    <SubpageShell
      eyebrow="Resources · Blogs"
      title="Practical notes for"
      accent="independent artists."
      description="Honest writing on building an audience, preparing a release, pitching venues, and sustaining a creative career without burning out."
      ctaLabel="Get notified on new posts"
      ctaHref="/waitlist?interest=blogs"
      items={[
        {
          tag: "Guide · Coming soon",
          title: "How to build an EPK promoters actually read",
          description:
            "What venues and booking agents look for in the first 30 seconds—and what to leave out.",
        },
        {
          tag: "Release · Coming soon",
          title: "Planning a 4-week independent single rollout",
          description:
            "A realistic timeline using demos, story updates, and press assets instead of constant posting.",
        },
        {
          tag: "Craft · Coming soon",
          title: "Finding collaborators who elevate your sound",
          description:
            "Tips for sharing rough ideas, setting clear expectations, and finishing more songs together.",
        },
      ]}
    />
  );
}
