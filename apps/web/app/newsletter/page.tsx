import type { Metadata } from "next";
import { SubpageShell } from "../components/subpage-shell";

export const metadata: Metadata = {
  title: "Newsletter | Soundgoose",
  description:
    "Updates, artist spotlights, and product notes from the Soundgoose team.",
};

export default function NewsletterPage() {
  return (
    <SubpageShell
      eyebrow="Resources · Newsletter"
      title="Dispatches from"
      accent="Soundgoose."
      description="Occasional, no-noise emails covering new Soundgoose features, early-access openings, artist spotlights, and practical release insights."
      ctaLabel="Subscribe via Waitlist"
      ctaHref="/waitlist?interest=newsletter"
      items={[
        {
          tag: "Product",
          title: "Early feature drops",
          description:
            "Be the first to know when EPK templates, Artist Feed tools, Collaborations, and Distribution open up.",
        },
        {
          tag: "Spotlight",
          title: "Independent artist stories",
          description:
            "Short interviews with artists building momentum on their own terms.",
        },
        {
          tag: "Promise",
          title: "No spam, ever",
          description:
            "Sent only when there is something worth reading—unsubscribe in one click anytime.",
        },
      ]}
    />
  );
}
