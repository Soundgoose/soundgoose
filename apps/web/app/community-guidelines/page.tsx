import type { Metadata } from "next";
import { SubpageShell } from "../components/subpage-shell";

export const metadata: Metadata = {
  title: "Community Guidelines | Soundgoose",
  description:
    "Standards for keeping Soundgoose respectful, constructive, and artist-first.",
};

export default function CommunityGuidelinesPage() {
  return (
    <SubpageShell
      eyebrow="Legal · Community Guidelines"
      title="Community"
      accent="Guidelines."
      description="Soundgoose is built for independent artists to share real work and collaborate honestly. These guidelines keep the space supportive and spam-free."
      ctaLabel="Back to home"
      ctaHref="/"
      items={[
        {
          tag: "Respect",
          title: "Constructive collaboration",
          description:
            "Treat fellow artists, producers, and listeners with respect. Feedback should help people grow, not tear them down.",
        },
        {
          tag: "Originality",
          title: "Credit the creators",
          description:
            "Share work you own or have permission to post, and always credit collaborators accurately.",
        },
        {
          tag: "Safety",
          title: "Zero tolerance for abuse",
          description:
            "Harassment, impersonation, spam, and unauthorized uploads are not allowed on Soundgoose.",
        },
      ]}
    />
  );
}
