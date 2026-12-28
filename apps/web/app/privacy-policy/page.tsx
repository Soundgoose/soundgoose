import type { Metadata } from "next";
import { SubpageShell } from "../components/subpage-shell";

export const metadata: Metadata = {
  title: "Privacy Policy | Soundgoose",
  description: "How Soundgoose collects, uses, and protects your information.",
};

export default function PrivacyPolicyPage() {
  return (
    <SubpageShell
      eyebrow="Legal · Privacy Policy"
      title="Privacy"
      accent="Policy."
      description="Soundgoose collects only what is needed to communicate early access invitations, product updates, and support your artist account."
      ctaLabel="Back to home"
      ctaHref="/"
      items={[
        {
          tag: "Collection",
          title: "What we collect",
          description:
            "Details you voluntarily submit through the waitlist or contact forms, such as your name, artist name, email, and primary interest.",
        },
        {
          tag: "Use",
          title: "No selling of data",
          description:
            "We never sell or rent your personal information. Data is used solely to operate Soundgoose and keep you informed.",
        },
        {
          tag: "Control",
          title: "Your choices",
          description:
            "You can request access, correction, or deletion of your information at any time before or after launch.",
        },
      ]}
    />
  );
}
