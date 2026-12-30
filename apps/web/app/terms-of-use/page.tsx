import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout } from "../components/legal-page-layout";

export const metadata: Metadata = {
  title: "Terms of Use | Soundgoose",
  description:
    "Terms of Use for Soundgoose (soundgoose.com), operated by Soundgoose Mediatech LLP.",
};

export default function TermsOfUsePage() {
  return (
    <LegalPageLayout
      title="Terms of Use"
      subtitle="These Terms form a binding agreement between you and Soundgoose Mediatech LLP governing your use of soundgoose.com and our artist tools."
      glanceTitle="Terms at a Glance"
      highlights={[
        {
          icon: "music",
          tone: "blue",
          title: "You Keep Ownership",
          description:
            "You retain full ownership of the music, lyrics, artwork, and content you upload. Our license is strictly to operate the platform.",
        },
        {
          icon: "shield",
          tone: "emerald",
          title: "No AI Training on Your Work",
          description:
            "Neither Soundgoose nor other users may scrape or use your content to train AI or machine-learning models without written consent.",
        },
        {
          icon: "scale",
          tone: "amber",
          title: "Fair & Transparent Rules",
          description:
            "Age 13+ with guardian permission for 13–17. Governed by Indian law with clear notice before material updates.",
        },
      ]}
      contactTitle="Questions About These Terms?"
      contactDescription="Reach out if you have questions about these Terms, your account, or reporting copyright infringement."
      contactEmail="support@soundgoose.com"
      sections={[
        {
          id: "acceptance",
          title: "1. Acceptance of Terms",
          shortTitle: "Acceptance",
          icon: "check",
          content: (
            <>
              <p>
                Welcome to <strong>Soundgoose</strong>, operated by{" "}
                <strong>Soundgoose Mediatech LLP</strong> (&ldquo;
                <strong>Soundgoose</strong>&rdquo;, &ldquo;<strong>we</strong>
                &rdquo;, &ldquo;<strong>our</strong>&rdquo;, or &ldquo;
                <strong>us</strong>&rdquo;). These Terms of Use (&ldquo;
                <strong>Terms</strong>&rdquo;) govern your use of{" "}
                <strong>soundgoose.com</strong> and any related features or
                tools we make available on the website (the &ldquo;
                <strong>Platform</strong>&rdquo;).
              </p>
              <p>
                Please read these Terms together with our{" "}
                <Link href="/privacy-policy">Privacy Policy</Link>,{" "}
                <Link href="/cookie-policy">Cookie Policy</Link>, and{" "}
                <Link href="/community-guidelines">Community Guidelines</Link>.
                By accessing or using the Platform, creating an account, or
                uploading content, you agree to these Terms. If you do not
                agree, do not use the Platform.
              </p>
              <p>
                If there is a conflict between these Terms and our Privacy
                Policy regarding how we process personal data, the{" "}
                <strong>Privacy Policy</strong> controls.
              </p>
            </>
          ),
        },
        {
          id: "changes",
          title: "2. Changes to these Terms",
          shortTitle: "Changes",
          icon: "refresh",
          content: (
            <p>
              We may update these Terms as our Platform or applicable laws
              change. We will update the &ldquo;Updated&rdquo; date at the top
              of this page and, for <strong>material changes</strong>, notify
              registered users by email or a prominent notice on{" "}
              <strong>soundgoose.com</strong> before the changes take effect.
              Continuing to use the Platform after the effective date means you
              accept the updated Terms.
            </p>
          ),
        },
        {
          id: "eligibility",
          title: "3. Eligibility",
          shortTitle: "Eligibility",
          icon: "users",
          content: (
            <ul>
              <li>
                You must be at least <strong>13 years old</strong> to use the
                Platform.
              </li>
              <li>
                If you are between <strong>13 and 17 years old</strong>, you may
                use the Platform only with the permission and supervision of a
                parent or legal guardian.
              </li>
              <li>
                By creating an account, you confirm that you meet these age
                requirements and that the information you provide is accurate.
                We may suspend or terminate accounts that violate these rules.
              </li>
            </ul>
          ),
        },
        {
          id: "account",
          title: "4. Your Soundgoose Account",
          shortTitle: "Your Account",
          icon: "lock",
          content: (
            <>
              <p>
                You can browse public parts of the Platform without registering.
                To upload content or use account features, you must register
                using an email address or a supported social sign-in provider.
              </p>
              <ul>
                <li>
                  Keep your login credentials confidential and accurate. You are
                  responsible for activity carried out through your account.
                </li>
                <li>
                  Notify us immediately at{" "}
                  <a href="mailto:support@soundgoose.com">
                    support@soundgoose.com
                  </a>{" "}
                  if you suspect unauthorized access to your account.
                </li>
                <li>
                  We may reject, remove, or reassign usernames or profile URLs
                  that impersonate others, infringe trademarks, or violate our
                  rules.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "platform-license",
          title: "5. License to Use the Platform",
          shortTitle: "Platform License",
          icon: "file",
          content: (
            <>
              <p>
                Subject to your compliance with these Terms and our Community
                Guidelines, Soundgoose grants you a{" "}
                <strong>
                  limited, personal, non-exclusive, revocable, non-transferable
                  license
                </strong>{" "}
                to access and use <strong>soundgoose.com</strong> for lawful,
                personal, non-commercial use (or, as a creator, to upload and
                share your own music and profile).
              </p>
              <p>
                All intellectual property rights in the{" "}
                <strong>Platform</strong> itself (software, design, branding,
                logos, and code) belong to Soundgoose Mediatech LLP or our
                licensors. No ownership is transferred to you.
              </p>
            </>
          ),
        },
        {
          id: "acceptable-use",
          title: "6. Acceptable Use & Restrictions",
          shortTitle: "Acceptable Use",
          icon: "ban",
          content: (
            <>
              <p>
                You agree to follow our{" "}
                <Link href="/community-guidelines">Community Guidelines</Link>{" "}
                and <strong>not</strong> to:
              </p>
              <ol>
                <li>
                  Copy, rip, screen-record, scrape, or redistribute content from
                  the Platform except using features we expressly enable (or
                  with the creator&rsquo;s permission).
                </li>
                <li>
                  Upload content that is illegal, defamatory, sexually explicit,
                  exploits minors, promotes hate speech/violence, or infringes
                  anyone else&rsquo;s copyright, trademark, privacy, or
                  publicity rights.
                </li>
                <li>
                  Impersonate any person, artist, band, or brand, or
                  misrepresent your affiliation.
                </li>
                <li>
                  Send spam, unsolicited promotions, or collect other
                  users&rsquo; personal data without permission.
                </li>
                <li>
                  Use bots, scripts, click-farms, or paid services to
                  artificially inflate plays, likes, followers, or engagement.
                </li>
                <li>
                  Scrape the Platform or use any other user&rsquo;s content to
                  train, fine-tune, or build AI/machine-learning models or
                  datasets without express written permission.
                </li>
                <li>
                  Reverse-engineer, hack, probe, disrupt, overload, or introduce
                  viruses/malware into the Platform or bypass security measures.
                </li>
                <li>
                  Sell, rent, or transfer your Soundgoose account without our
                  written consent.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: "your-content",
          title: "7. Your Content & License to Soundgoose",
          shortTitle: "Your Content",
          icon: "music",
          content: (
            <>
              <p>
                <strong>You keep ownership</strong> of the audio, recordings,
                lyrics, artwork, photos, bios, comments, and other materials you
                upload (&ldquo;<strong>Your Content</strong>&rdquo;). Soundgoose
                does not claim ownership of Your Content.
              </p>
              <p>
                To run the Platform, you grant Soundgoose a{" "}
                <strong>
                  limited, worldwide, non-exclusive, royalty-free, sublicensable
                  license
                </strong>{" "}
                to host, store, format/transcode as needed, display, stream, and
                transmit Your Content{" "}
                <strong>
                  solely to operate, maintain, and promote the Platform and its
                  features
                </strong>
                . This license does not allow Soundgoose to sell, commercially
                license, or train AI models on Your Content without a separate
                written agreement with you.
              </p>
              <p>
                You also grant other users a limited, non-exclusive license to
                view, stream, and share links to Your Content through the
                Platform&rsquo;s features for personal, non-commercial use.
              </p>
              <p>
                <strong>When you delete content:</strong> Deleting Your Content
                removes it from active display on{" "}
                <strong>soundgoose.com</strong> and ends the hosting license
                above (subject to our <strong>90-day</strong> deletion/backup
                cycle described in our Privacy Policy and any legal retention
                obligations). Content already copied, linked, or cached
                externally by third parties is outside our control.
              </p>
              <p>
                <strong>
                  Your promises (representations &amp; warranties):
                </strong>{" "}
                You confirm that:
              </p>
              <ol>
                <li>
                  You own Your Content or have all rights, licenses, and
                  permissions (including samples, beats, collaborators, and
                  performer/likeness releases) needed to upload it here.
                </li>
                <li>
                  Your Content does not infringe any third party&rsquo;s
                  copyright, neighboring rights, trademark, moral rights,
                  privacy, or publicity rights.
                </li>
                <li>
                  Your Content is free of malware and complies with these Terms,
                  our Community Guidelines, and applicable law.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: "third-party-links",
          title: "8. User Content, Third-Party Links & Ads",
          shortTitle: "Third-Party Links",
          icon: "globe",
          content: (
            <>
              <p>
                Soundgoose acts as a hosting intermediary for user-uploaded
                content. We do not pre-screen all content and are not obligated
                to monitor uploads, though we reserve the right to remove
                content that breaks these Terms or the law.
              </p>
              <p>
                The Platform may show third-party links, embedded services, or
                advertisements (such as via <strong>Meta Ads</strong> and{" "}
                <strong>Google Ads</strong>). Ads and links do not mean
                Soundgoose endorses those products or sites. Third-party
                services are governed by their own terms and privacy policies.
              </p>
            </>
          ),
        },
        {
          id: "copyright-reporting",
          title: "9. Copyright & IP Infringement Reporting",
          shortTitle: "IP Reporting",
          icon: "flag",
          content: (
            <>
              <p>
                If you believe content on <strong>soundgoose.com</strong>{" "}
                infringes your copyright or trademark, email us at{" "}
                <a href="mailto:support@soundgoose.com">
                  support@soundgoose.com
                </a>{" "}
                with:
              </p>
              <ol>
                <li>
                  Identification of the copyrighted work or trademark you claim
                  is infringed (with proof of ownership/authorization);
                </li>
                <li>
                  The exact <strong>soundgoose.com</strong> URL(s) of the
                  infringing content;
                </li>
                <li>
                  Your full name, postal address, phone number, and email
                  address;
                </li>
                <li>
                  A statement that you have a good-faith belief the use is
                  unauthorized; and
                </li>
                <li>
                  A statement that the information in your notice is accurate
                  and you are authorized to act for the rightsholder.
                </li>
              </ol>
              <p>
                We will review valid notices promptly in accordance with
                applicable law (including India&rsquo;s intermediary/copyright
                rules and any applicable court or authority orders) and may
                remove or disable access to infringing content. If you believe
                your content was removed by mistake, reply to our notice with
                your contact details, the URL, and why you believe it was
                removed in error so we can review it.
              </p>
              <p>
                <strong>Repeat infringers:</strong> We may suspend or
                permanently terminate accounts that repeatedly infringe
                third-party rights or violate these Terms.
              </p>
            </>
          ),
        },
        {
          id: "privacy-cookies",
          title: "10. Privacy & Cookies",
          shortTitle: "Privacy & Cookies",
          icon: "cookie",
          content: (
            <p>
              Your personal data is processed under our{" "}
              <Link href="/privacy-policy">Privacy Policy</Link>. Our use of
              cookies and tracking technologies — and how you can manage or
              refuse them — is described in our{" "}
              <Link href="/cookie-policy">Cookie Policy</Link>.
            </p>
          ),
        },
        {
          id: "platform-changes",
          title: "11. Platform Changes & Future Features",
          shortTitle: "Future Features",
          icon: "cpu",
          content: (
            <>
              <p>
                We may modify, add, suspend, or remove features (or discontinue
                parts of the Platform) as Soundgoose evolves. Where practicable,
                we will give advance notice of major discontinuations.
              </p>
              <p>
                <strong>Features not currently offered:</strong> We do{" "}
                <strong>not</strong> currently offer paid subscriptions, payment
                processing, mobile/desktop apps, third-party
                contests/opportunities, or AI tools on{" "}
                <strong>soundgoose.com</strong>. If we introduce any of those
                features later, we will update these Terms (or publish separate
                feature-specific terms) beforehand.
              </p>
            </>
          ),
        },
        {
          id: "termination",
          title: "12. Termination",
          shortTitle: "Termination",
          icon: "alert",
          content: (
            <>
              <p>
                You may stop using the Platform and delete your account at any
                time. We may suspend or terminate your account if you violate
                these Terms or our Community Guidelines, repeatedly infringe
                third-party rights, or if required by law or safety needs.
              </p>
              <p>
                Sections that by nature should survive termination — including
                Your Content warranties, Disclaimers, Limitation of Liability,
                Indemnification, and Governing Law — remain in effect.
              </p>
            </>
          ),
        },
        {
          id: "feedback",
          title: "13. Feedback",
          shortTitle: "Feedback",
          icon: "info",
          content: (
            <p>
              If you send us suggestions or ideas for improving Soundgoose, you
              allow us to use them freely without compensation or obligation to
              you.
            </p>
          ),
        },
        {
          id: "disclaimers-liability",
          title: "14. Disclaimers, Liability & Indemnification",
          shortTitle: "Disclaimers & Liability",
          icon: "shield",
          content: (
            <>
              <h3>Disclaimer of Warranties</h3>
              <p>
                To the fullest extent permitted by law,{" "}
                <strong>soundgoose.com</strong> is provided{" "}
                <strong>&ldquo;as is&rdquo;</strong> and{" "}
                <strong>&ldquo;as available.&rdquo;</strong> We disclaim all
                express or implied warranties, including merchantability,
                fitness for a particular purpose, and non-infringement. We do
                not guarantee the Platform will be uninterrupted, error-free,
                secure, or achieve any particular career, streaming, or
                commercial outcome.
              </p>
              <h3>Limitation of Liability</h3>
              <ul>
                <li>
                  Soundgoose Mediatech LLP (and its partners, employees, and
                  agents) will not be liable for any indirect, incidental,
                  consequential, special, or punitive damages, or for lost
                  profits, revenue, data, or goodwill arising from your use of
                  the Platform or other users&rsquo; content.
                </li>
                <li>
                  Our total aggregate liability under these Terms will not
                  exceed INR 1,000.
                </li>
              </ul>
              <p>
                Nothing in these Terms excludes or limits liability that cannot
                be excluded under applicable law (such as fraud or willful
                misconduct).
              </p>
              <h3>Indemnification</h3>
              <p>
                You agree to indemnify, defend, and hold harmless{" "}
                <strong>Soundgoose Mediatech LLP</strong>, its partners,
                employees, and agents from any third-party claims, damages,
                losses, and reasonable legal fees arising from: (i) Your Content
                (including copyright or privacy claims), (ii) your breach of
                these Terms or our Community Guidelines, or (iii) your unlawful
                use of the Platform.
              </p>
            </>
          ),
        },
        {
          id: "governing-law",
          title: "15. Governing Law, Disputes & General",
          shortTitle: "Governing Law",
          icon: "scale",
          content: (
            <>
              <p>
                These Terms are governed by the laws of <strong>India</strong>.
                Any dispute arising from these Terms will be subject to the
                exclusive jurisdiction of the courts in{" "}
                <strong>Jaipur, Rajasthan, India</strong>.
              </p>
              <ul>
                <li>
                  <strong>Assignment:</strong> We may transfer our
                  rights/obligations under these Terms (for example, in a merger
                  or sale of the business). You may not assign your account or
                  these Terms without our written consent.
                </li>
                <li>
                  <strong>Severability:</strong> If any clause is held
                  unenforceable, the remaining clauses stay in full force.
                </li>
                <li>
                  <strong>Entire Agreement:</strong> These Terms, together with
                  our Community Guidelines, Privacy Policy, and Cookie Policy,
                  make up the entire agreement between you and Soundgoose for
                  use of <strong>soundgoose.com</strong>.
                </li>
                <li>
                  <strong>No Partnership / Force Majeure:</strong> These Terms
                  do not create any partnership, agency, or employment
                  relationship. We are not liable for delays caused by events
                  beyond our reasonable control (such as outages, natural
                  disasters, or government actions).
                </li>
                <li>
                  <strong>Third-Party Rights:</strong> Only you and Soundgoose
                  may enforce these Terms.
                </li>
              </ul>
            </>
          ),
        },
      ]}
    />
  );
}
