import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout } from "../components/legal-page-layout";

export const metadata: Metadata = {
  title: "Community Guidelines | Soundgoose",
  description:
    "Community Guidelines for Soundgoose (soundgoose.com), operated by Soundgoose Mediatech LLP.",
};

export default function CommunityGuidelinesPage() {
  return (
    <LegalPageLayout
      title="Community Guidelines"
      subtitle="We want Soundgoose to be a place where musicians, creators, and fans feel respected and safe. These guidelines work together with our Terms of Use."
      glanceTitle="Guidelines at a Glance"
      highlights={[
        {
          icon: "music",
          tone: "blue",
          title: "Share What You Own",
          description:
            "Only upload music, lyrics, artwork, and media you created or have permission from all rightsholders to share.",
        },
        {
          icon: "users",
          tone: "emerald",
          title: "Respect the Community",
          description:
            "No impersonation, harassment, hate speech, spam, or fake engagement. Keep feedback and promotion genuine.",
        },
        {
          icon: "shield",
          tone: "amber",
          title: "Clear Enforcement",
          description:
            "Reports are reviewed objectively. Severe violations result in immediate removal and account action.",
        },
      ]}
      contactTitle="See Something Wrong?"
      contactDescription="Report copyright theft, impersonation, spam, or safety violations so our team can review them promptly."
      contactEmail="support@soundgoose.com"
      sections={[
        {
          id: "respect-copyright",
          title: "1. Respect copyright & ownership",
          shortTitle: "Copyright & Ownership",
          icon: "music",
          content: (
            <>
              <p>
                Soundgoose is built for creators who own or have permission to
                share their work. You are responsible for everything posted from
                your account. These guidelines work together with our{" "}
                <Link href="/terms-of-use">Terms of Use</Link> — please read
                them before posting.
              </p>
              <ul>
                <li>
                  Only upload music, recordings, lyrics, artwork, photos, or
                  videos that you created or have written permission from all
                  rightsholders to share (including beats, samples, covers, and
                  remixes).
                </li>
                <li>
                  If you upload on behalf of an artist, band, or label, you must
                  have their authorization.
                </li>
                <li>
                  <strong>No stolen content:</strong> Uploading someone
                  else&rsquo;s work without permission may result in content
                  removal and account suspension or termination.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "impersonation",
          title: "2. Don't impersonate others",
          shortTitle: "Impersonation",
          icon: "users",
          content: (
            <>
              <p>
                Stage names and artist identities are welcome. Pretending to be
                someone else is not.
              </p>
              <ul>
                <li>
                  Do not create profiles or post content intended to mislead
                  people into thinking you are another artist, person, band,
                  brand, or label.
                </li>
                <li>
                  Do not use someone else&rsquo;s name, logo, or trademark
                  without permission, or falsely claim an affiliation.
                </li>
                <li>
                  If someone is impersonating you or infringing your trademark
                  or copyright, contact us at{" "}
                  <a href="mailto:support@soundgoose.com">
                    support@soundgoose.com
                  </a>
                  .
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "fair-promotion",
          title: "3. Promote yourself fairly (no spam or fake engagement)",
          shortTitle: "Fair Promotion",
          icon: "check",
          content: (
            <>
              <p>
                We encourage artists to promote their music and build genuine
                connections with fans. Do not abuse the platform to force
                attention or fake popularity. Do <strong>not</strong>:
              </p>
              <ul>
                <li>
                  Post identical or repetitive comments, messages, or
                  unsolicited promotional links.
                </li>
                <li>
                  Mass-follow, repeatedly follow/unfollow, or spam accounts just
                  to draw attention to your profile.
                </li>
                <li>
                  Create multiple accounts to artificially boost plays, likes,
                  follows, or engagement.
                </li>
                <li>
                  Use or promote bots, scripts, or paid services that sell fake
                  streams, followers, likes, or social interactions.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "disallowed-content",
          title: "4. Content that isn't allowed",
          shortTitle: "Prohibited Content",
          icon: "ban",
          content: (
            <>
              <p>
                We support creative expression, even on bold or controversial
                themes, as long as it stays safe and lawful. Do{" "}
                <strong>not</strong> post:
              </p>
              <ul>
                <li>
                  <strong>Sexually explicit content &amp; nudity:</strong>{" "}
                  Remember that users as young as <strong>13</strong> can access
                  Soundgoose. Do not post pornography, sexually explicit media,
                  or content meant for sexual gratification.
                </li>
                <li>
                  <strong>Child safety violations:</strong> We have zero
                  tolerance for any content that exploits, endangers, or
                  sexualizes minors. Accounts involved will be removed
                  immediately and may be reported to authorities.
                </li>
                <li>
                  <strong>Hate speech &amp; discrimination:</strong> Do not post
                  content that promotes hatred, dehumanization, discrimination,
                  or violence against people based on race, ethnicity, caste,
                  nationality, religion, disability, gender, gender identity, or
                  sexual orientation.
                </li>
                <li>
                  <strong>Harassment, bullying &amp; threats:</strong> Do not
                  threaten, intimidate, doxx (share someone&rsquo;s private
                  info), or persistently harass other users.
                </li>
                <li>
                  <strong>Violence &amp; illegal content:</strong> Do not post
                  graphic violence, promote self-harm, fraud/scams, or illegal
                  activities.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "reporting",
          title: "5. Reporting content & behavior",
          shortTitle: "Reporting",
          icon: "flag",
          content: (
            <>
              <p>
                If you see content you simply dislike, you can ignore or move
                past it. If you see content that breaks these guidelines or the
                law (copyright theft, impersonation, explicit content, hate
                speech, harassment, or spam), report it to us at{" "}
                <a href="mailto:support@soundgoose.com">
                  support@soundgoose.com
                </a>{" "}
                with:
              </p>
              <ul>
                <li>A link to the profile or content,</li>
                <li>What rule you believe it breaks, and</li>
                <li>
                  Any supporting proof (especially for copyright or
                  impersonation claims).
                </li>
              </ul>
              <p>
                We review reports objectively and act on violations of these
                guidelines or applicable law. Please note that not every report
                results in removal if the content does not break these rules.
              </p>
            </>
          ),
        },
        {
          id: "enforcement",
          title: "6. What happens if you break the rules",
          shortTitle: "Enforcement",
          icon: "alert",
          content: (
            <>
              <ul>
                <li>
                  <strong>Standard violations:</strong> We may remove the
                  offending content and send you a written warning. Repeated
                  violations (for example, more than two warnings) may lead to
                  temporary suspension or permanent termination of your account.
                </li>
                <li>
                  <strong>Severe violations:</strong> For serious breaches —
                  such as child safety violations, credible threats, fraud,
                  severe harassment, or repeat copyright infringement — we may
                  remove content and suspend or terminate your account{" "}
                  <strong>immediately without prior warning</strong>.
                </li>
              </ul>
              <p>
                If you believe a removal or warning was a mistake, reply to our
                email to request a review.
              </p>
            </>
          ),
        },
        {
          id: "updates",
          title: "7. Updates to these guidelines",
          shortTitle: "Updates",
          icon: "refresh",
          content: (
            <p>
              We may update these guidelines as Soundgoose grows (for example,
              when we add new community features). We will update the
              &ldquo;Updated&rdquo; date at the top of this page and notify
              registered users of major changes.
            </p>
          ),
        },
        {
          id: "contact",
          title: "8. Contact us",
          shortTitle: "Contact",
          icon: "mail",
          content: (
            <p>
              <strong>Soundgoose Mediatech LLP</strong>
              <br />
              Flat No. 105, B Block, City Empire, Heerapura, Dhabas Road,
              Heerapura, Jaipur - 302021, India
              <br />
              Website:{" "}
              <a href="https://soundgoose.com">https://soundgoose.com</a> ·
              Email:{" "}
              <a href="mailto:support@soundgoose.com">support@soundgoose.com</a>
            </p>
          ),
        },
      ]}
    />
  );
}
