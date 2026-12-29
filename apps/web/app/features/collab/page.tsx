import type { Metadata } from "next";
import { SubpageShell } from "../../components/subpage-shell";

export const metadata: Metadata = {
  title: "Collabs | Soundgoose",
  description:
    "Find independent musicians, producers, engineers, and visual creatives by sound, credits, and availability.",
};

export default function CollabsPage() {
  return (
    <SubpageShell
      eyebrow="Features · Collabs"
      title="Collabs"
      description="Connect with independent musicians, producers, engineers, and visual creatives who match your sound and schedule, and turn rough ideas into finished records."
      ctaHref="/waitlist?interest=collab"
      items={[
        {
          tag: "Discovery",
          title: "Match by sound",
          description:
            "Filter artists, producers, and mixers by style, credits, and availability instead of digging through cold DMs.",
        },
        {
          tag: "Workflow",
          title: "Idea to session",
          description:
            "Move from references and rough stems to clean handoffs while keeping track of who contributed what.",
        },
        {
          tag: "Community",
          title: "Built for independents",
          description:
            "A space built around finishing music and giving fair credit, without the noise of typical social feeds.",
        },
      ]}
      faqs={[
        {
          q: "How do independent musicians find collaborators without sounding spammy?",
          a: "Lead with a specific reference track, the exact part you need (such as live bass, vocals, or mixing), and your timeline. Skip generic “let’s network” messages.",
        },
        {
          q: "Should I send stems to someone I just met online?",
          a: "Start with a rough bounce, BPM and key notes, and clear expectations. Share full session files only once roles and trust are set.",
        },
      ]}
    />
  );
}
