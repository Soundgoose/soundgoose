import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout, LegalTable } from "../components/legal-page-layout";

export const metadata: Metadata = {
  title: "Cookie Policy | Soundgoose",
  description:
    "Cookie Policy for Soundgoose (soundgoose.com), operated by Soundgoose Mediatech LLP.",
};

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout
      title="Cookie Policy"
      subtitle="The website soundgoose.com uses cookies and similar technologies to operate the platform, keep it secure, remember your preferences, and measure advertising."
      glanceTitle="Cookies at a Glance"
      highlights={[
        {
          icon: "lock",
          tone: "emerald",
          title: "Essential Security Cookies",
          description:
            "Strictly necessary cookies keep you signed in, protect forms and traffic from bots, and save your cookie preferences.",
        },
        {
          icon: "info",
          tone: "blue",
          title: "No Visitor Analytics Tools",
          description:
            "We do not currently use Google Analytics or Matomo. Google Search Console only provides aggregated search data.",
        },
        {
          icon: "cookie",
          tone: "amber",
          title: "Consent-Based Ad Cookies",
          description:
            "In the EEA/UK and where mandated, Meta Ads and Google Ads cookies are not placed unless you give prior consent.",
        },
      ]}
      contactTitle="Questions About Cookies?"
      contactDescription="Reach out if you have questions about how cookies and tracking technologies are used on soundgoose.com."
      contactEmail="support@soundgoose.com"
      sections={[
        {
          id: "about-policy",
          title: "1. About this policy",
          shortTitle: "About This Policy",
          icon: "info",
          content: (
            <>
              <p>
                The website <strong>soundgoose.com</strong> (the &ldquo;
                <strong>Site</strong>&rdquo;) uses cookies and similar
                technologies to operate the platform, keep it secure, remember
                your preferences, and measure advertising. This policy explains
                what these technologies are, which ones we use, and how you can
                control them.
              </p>
              <LegalTable
                headers={["Term", "Description"]}
                rows={[
                  [
                    <strong key="t1">Cookie</strong>,
                    "A small text file saved on your device by your browser to remember information between visits.",
                  ],
                  [
                    <strong key="t2">Script</strong>,
                    "Code run on our servers or your device to make the Site work interactively.",
                  ],
                  [
                    <strong key="t3">Pixel tag (web beacon)</strong>,
                    "An invisible graphic element embedded in a page to measure visits or ad conversions.",
                  ],
                ]}
              />
            </>
          ),
        },
        {
          id: "cookie-categories",
          title: "2. Categories of cookies we use",
          shortTitle: "Cookie Categories",
          icon: "cookie",
          content: (
            <>
              <h3>A. Strictly necessary cookies (no consent required)</h3>
              <p>
                These cookies are essential for <strong>soundgoose.com</strong>{" "}
                to function — for example, keeping you signed in, protecting
                forms and traffic from bots/DDoS attacks, and remembering your
                cookie choices.
              </p>

              <h3>B. Analytics cookies (not currently used)</h3>
              <p>
                <strong>
                  Soundgoose does not currently use visitor-tracking analytics
                  tools
                </strong>{" "}
                such as Google Analytics or Matomo. We use{" "}
                <strong>Google Search Console</strong>, which provides
                aggregated search data without placing visitor cookies. If we
                add analytics cookies later, we will request consent where
                required and update this policy.
              </p>

              <h3>
                C. Advertising &amp; tracking cookies (consent required where
                mandated)
              </h3>
              <p>
                We use <strong>Meta Ads</strong> and <strong>Google Ads</strong>{" "}
                to measure campaign performance and show relevant ads across
                other websites and apps. In the EEA/UK (and wherever opt-in
                consent is required), these cookies are <strong>not</strong>{" "}
                placed unless you give prior consent.
              </p>

              <h3>D. Summary table</h3>
              <LegalTable
                headers={[
                  "Category",
                  "Example Cookie Names",
                  "Provider",
                  "Purpose",
                  "Duration",
                  "Consent",
                ]}
                rows={[
                  [
                    <strong key="k1">Strictly necessary</strong>,
                    <>
                      Session / auth cookie, CSRF token,{" "}
                      <code>cookie_consent</code>
                    </>,
                    <strong>Soundgoose / Vercel</strong>,
                    "Sign-in, form security, saving cookie preferences",
                    <>
                      Session / <strong>6 months</strong> (for consent choice)
                    </>,
                    <strong>Not required</strong>,
                  ],
                  [
                    <strong key="k2">Strictly necessary (security)</strong>,
                    <>
                      <code>__cf_bm</code>, <code>cf_clearance</code>{" "}
                      <em>(if enabled)</em>
                    </>,
                    <strong>Cloudflare</strong>,
                    "Security, traffic filtering, and bot/DDoS protection",
                    "Per Cloudflare settings",
                    <strong>Not required</strong>,
                  ],
                  [
                    <strong key="k3">Advertising &amp; tracking</strong>,
                    <code>_fbp</code>,
                    <strong>Meta Ads (Meta Pixel)</strong>,
                    "Measure ad conversions and deliver targeted ads",
                    <strong>Up to 13 months max</strong>,
                    <strong>Required</strong>,
                  ],
                  [
                    <strong key="k4">Advertising &amp; tracking</strong>,
                    <>
                      <code>_gcl_au</code>, <code>IDE</code>
                    </>,
                    <strong>Google Ads</strong>,
                    "Measure ad conversions and deliver targeted ads",
                    <strong>Up to 13 months max</strong>,
                    <strong>Required</strong>,
                  ],
                  [
                    <strong key="k5">Social sign-in / functional</strong>,
                    "Provider OAuth / session cookies",
                    "Social sign-in provider (e.g., Google, Meta)",
                    "Authenticate your requested sign-in",
                    "Per provider",
                    <>
                      <strong>Not required</strong> when needed to complete
                      login
                    </>,
                  ],
                ]}
              />
              <p>
                Per{" "}
                <a
                  href="https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  CNIL cookie recommendations
                </a>
                , consent preference cookies are recommended to last{" "}
                <strong>6 months</strong>, and consent-based cookies must not
                exceed <strong>13 months</strong>.
              </p>
            </>
          ),
        },
        {
          id: "manage-choices",
          title: "3. How to manage your cookie choices",
          shortTitle: "Manage Choices",
          icon: "check",
          content: (
            <>
              <h3>A. Cookie banner on soundgoose.com</h3>
              <p>
                When you visit the Site (where required by law), a cookie banner
                lets you:
              </p>
              <ol>
                <li>
                  <strong>Accept all</strong> — enable all cookie categories.
                </li>
                <li>
                  <strong>Reject all</strong> — keep only strictly necessary
                  cookies (as easy as accepting).
                </li>
                <li>
                  <strong>Customize</strong> — choose category by category.
                </li>
              </ol>
              <p>
                You can update or withdraw your choices anytime through the
                cookie settings option on <code>soundgoose.com</code>.
              </p>

              <h3>B. Browser settings &amp; ad opt-outs</h3>
              <p>
                You can also block or delete cookies in your browser settings.
                Blocking strictly necessary cookies may break core features
                (such as staying signed in). You can manage personalized ads
                directly through <strong>Google&rsquo;s Ad Settings</strong>,{" "}
                <strong>Meta&rsquo;s Ad Preferences</strong>, or{" "}
                <code>aboutads.info</code>.
              </p>
            </>
          ),
        },
        {
          id: "third-party-services",
          title: "4. Third-party services",
          shortTitle: "Third-Party Services",
          icon: "globe",
          content: (
            <p>
              The following providers may set cookies or process connection data
              when you use <code>soundgoose.com</code>: <strong>Vercel</strong>,{" "}
              <strong>Cloudflare</strong>, <strong>Meta Platforms</strong> (Meta
              Ads &amp; social sign-in), <strong>Google</strong> (Google Ads
              &amp; Google Sign-In), and any other social sign-in provider you
              choose.
            </p>
          ),
        },
        {
          id: "personal-data",
          title: "5. Personal data & privacy rights",
          shortTitle: "Privacy Rights",
          icon: "shield",
          content: (
            <p>
              Information collected through cookies may constitute personal
              data. For details on how we process personal data and how to
              exercise your rights (access, correction, deletion, objection,
              withdrawal of consent), read our{" "}
              <Link href="/privacy-policy">Privacy Policy</Link>.
            </p>
          ),
        },
        {
          id: "updates-contact",
          title: "6. Updates & contact",
          shortTitle: "Updates & Contact",
          icon: "mail",
          content: (
            <>
              <p>
                We may update this Cookie Policy to reflect technical or legal
                changes. Last updated: <strong>December 29, 2026</strong>.
              </p>
              <p>
                <strong>Soundgoose Mediatech LLP</strong>
                <br />
                Flat No. 105, B Block, City Empire, Heerapura, Dhabas Road,
                Heerapura, Jaipur - 302021, India
                <br />
                Website:{" "}
                <a href="https://soundgoose.com">https://soundgoose.com</a> ·
                Email:{" "}
                <a href="mailto:support@soundgoose.com">
                  support@soundgoose.com
                </a>
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
