import type { Metadata } from "next";
import { SubpageShell } from "../components/subpage-shell";

export const metadata: Metadata = {
  title: "Terms of Use | Soundgoose",
  description: "Terms governing access to and use of Soundgoose.",
};

export default function TermsOfUsePage() {
  return (
    <SubpageShell
      eyebrow="Legal · Terms of Use"
      title="Terms of"
      accent="Use."
      description="These terms govern your access to and use of the Soundgoose website, waitlist, and artist tools. The full legal agreement will be published ahead of general launch."
      ctaLabel="Back to home"
      ctaHref="/"
      items={[
        {
          tag: "Access",
          title: "Early access & waitlist",
          description:
            "Joining the waitlist reserves consideration for early access and product updates. You may opt out at any time.",
        },
        {
          tag: "Content",
          title: "Your music stays yours",
          description:
            "Artists retain ownership of their recordings, lyrics, artwork, and press materials shared on Soundgoose.",
        },
        {
          tag: "Updates",
          title: "Revisions before launch",
          description:
            "These terms may be refined as new features roll out. Active users will be notified before material changes take effect.",
        },
      ]}
    />
  );
}
