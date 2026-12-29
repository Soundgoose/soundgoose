import type { Metadata } from "next";
import { SubpageShell } from "../components/subpage-shell";

export const metadata: Metadata = {
  title: "Publishing Agreement | Soundgoose",
  description:
    "Publishing terms overview for music released through Soundgoose.",
};

export default function PublishingAgreementPage() {
  return (
    <SubpageShell
      eyebrow="Legal · Publishing Agreement"
      title="Publishing"
      accent="Agreement."
      description="Key principles behind Soundgoose publishing and distribution terms. The complete publishing agreement will be available when Distribution opens to artists."
      ctaLabel="Back to home"
      ctaHref="/"
      items={[
        {
          tag: "Transparency",
          title: "Clear, artist-first terms",
          description:
            "No hidden lock-ins or confusing legal jargon—publishing splits and terms are laid out plainly before you opt in.",
        },
        {
          tag: "Credits",
          title: "Accurate song splits",
          description:
            "Track writers, producers, and contributors cleanly so every collaborator is credited accurately.",
        },
        {
          tag: "Availability",
          title: "Coming with Distribution",
          description:
            "Detailed publishing documentation and opt-in agreements will launch alongside Soundgoose Distribution.",
        },
      ]}
    />
  );
}
