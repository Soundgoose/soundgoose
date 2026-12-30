import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout, LegalTable } from "../components/legal-page-layout";

export const metadata: Metadata = {
  title: "Privacy Policy | Soundgoose",
  description:
    "Privacy Policy for Soundgoose (soundgoose.com), operated by Soundgoose Mediatech LLP.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle="This policy explains how Soundgoose Mediatech LLP collects, uses, shares, and protects your personal data when you visit soundgoose.com."
      glanceTitle="Privacy at a Glance"
      highlights={[
        {
          icon: "shield",
          tone: "emerald",
          title: "No Data Broker Sales",
          description:
            "We do not sell your contact information to third-party data brokers. We only process data needed to run and promote Soundgoose.",
        },
        {
          icon: "lock",
          tone: "blue",
          title: "No Payments or AI Training",
          description:
            "We do not currently collect payment card details or use AI/LLMs to process your data or train AI models.",
        },
        {
          icon: "users",
          tone: "amber",
          title: "You Are in Control",
          description:
            "Request access, correction, deletion, or opt out of certain uses at any time. Closed accounts are cleared within 90 days.",
        },
      ]}
      contactTitle="Privacy Questions?"
      contactDescription="We take privacy seriously. Reach out with access, correction, or deletion requests and our team will respond promptly."
      contactEmail="support@soundgoose.com"
      sections={[
        {
          id: "who-we-are",
          title: "1. Who we are",
          shortTitle: "Who We Are",
          icon: "info",
          content: (
            <>
              <p>
                <strong>Soundgoose Mediatech LLP</strong>{" "}
                (&ldquo;Soundgoose&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;)
                is the data controller / Data Fiduciary for personal data
                processed through <strong>soundgoose.com</strong>.
              </p>
              <ul>
                <li>
                  <strong>Legal entity:</strong> Soundgoose Mediatech LLP
                  (Limited Liability Partnership, India)
                </li>
                <li>
                  <strong>Registered / business address:</strong> Flat No. 105,
                  B Block, City Empire, Heerapura, Dhabas Road, Heerapura,
                  Jaipur - 302021, India
                </li>
                <li>
                  <strong>Privacy contact email:</strong>{" "}
                  <a href="mailto:support@soundgoose.com">
                    support@soundgoose.com
                  </a>
                </li>
                <li>
                  <strong>Website covered:</strong> <code>soundgoose.com</code>{" "}
                  (website only; we do not currently operate mobile or desktop
                  apps)
                </li>
              </ul>
              <p>
                <strong>Languages:</strong> This policy is published in English.
                In the event of any conflict between translations, English
                governs.
              </p>
            </>
          ),
        },
        {
          id: "data-we-collect",
          title: "2. What personal data we collect",
          shortTitle: "Data We Collect",
          icon: "file",
          content: (
            <>
              <p>We collect the following categories of personal data:</p>
              <LegalTable
                headers={[
                  "Category",
                  "Examples",
                  "How we collect it",
                  "Why we use it",
                ]}
                rows={[
                  [
                    <strong key="c1">Account &amp; sign-in data</strong>,
                    "Name, email address, username, password (if registered directly)",
                    "Directly from you when you create an account",
                    "Create and authenticate your account; send essential service emails",
                  ],
                  [
                    <strong key="c2">Social sign-in data</strong>,
                    "Social user ID, name, email address, profile picture (as permitted by your provider settings)",
                    "From third-party sign-in providers when you choose social sign-in",
                    "Authenticate you and set up your Soundgoose account",
                  ],
                  [
                    <strong key="c3">
                      Profile &amp; user-generated content
                    </strong>,
                    "Artist bio, photos, music/audio, links, comments you choose to post",
                    "Directly from you",
                    "Display your profile and enable platform features",
                  ],
                  [
                    <strong key="c4">Technical &amp; security logs</strong>,
                    "IP address, browser type, device details, request metadata, timestamps",
                    <>
                      Automatically via <strong>Vercel</strong> and{" "}
                      <strong>Cloudflare</strong> when you visit{" "}
                      <code>soundgoose.com</code>
                    </>,
                    "Deliver the website, prevent DDoS/abuse, and troubleshoot errors",
                  ],
                  [
                    <strong key="c5">Cookies, ad &amp; measurement IDs</strong>,
                    "Cookie identifiers, pages visited, ad interaction/conversion events",
                    <>
                      Automatically via <strong>Meta</strong> and{" "}
                      <strong>Google Ads</strong> technologies (subject to
                      consent where required)
                    </>,
                    "Measure campaign performance and serve relevant ads",
                  ],
                  [
                    <strong key="c6">Communications</strong>,
                    "Your name, email address, and message contents",
                    <>
                      Directly from you via <strong>Zoho Mail</strong> / contact
                      forms
                    </>,
                    "Respond to support requests and privacy inquiries",
                  ],
                ]}
              />
              <ul>
                <li>
                  <strong>Search performance data:</strong> We use{" "}
                  <strong>Google Search Console</strong> to view aggregated
                  search-ranking and indexing information about{" "}
                  <code>soundgoose.com</code>. It does not identify individual
                  visitors to us.
                </li>
                <li>
                  <strong>No payments currently:</strong> We do{" "}
                  <strong>not</strong> currently offer payment methods or
                  collect credit/debit card details on{" "}
                  <code>soundgoose.com</code>.
                </li>
                <li>
                  <strong>No AI processing currently:</strong> We do{" "}
                  <strong>not</strong> currently use AI/LLMs to process your
                  data or train AI models.
                </li>
                <li>
                  <strong>No active opportunities/contests currently:</strong>{" "}
                  We do <strong>not</strong> currently share submissions with
                  external opportunity hosts or promoters. If we launch those
                  features in the future, we will update this policy first and
                  ask for your confirmation before sharing any submission with
                  an external host.
                </li>
                <li>
                  <strong>Sensitive personal data:</strong> We do not knowingly
                  collect health, biometric, genetic, government ID, or precise
                  geolocation data.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "legal-basis",
          title: "3. Why we use your data and our legal basis",
          shortTitle: "Legal Basis",
          icon: "scale",
          content: (
            <>
              <p>
                We process your personal data only when we have a valid legal
                basis. (Where EU/UK GDPR applies, the table below maps each
                purpose to its basis.)
              </p>
              <LegalTable
                headers={[
                  "Purpose",
                  "Data used",
                  "Legal basis (if GDPR/UK applies)",
                  "Retention",
                ]}
                rows={[
                  [
                    "Provide accounts, profiles, and core website features",
                    "Account, social sign-in, profile/content data",
                    "Contract (to deliver the service you requested)",
                    <>
                      While account is active; deleted or anonymised within{" "}
                      <strong>90 days</strong> of account closure
                    </>,
                  ],
                  [
                    <>
                      Deliver, secure, and protect <code>soundgoose.com</code>
                    </>,
                    "IP address, browser/device logs, request metadata",
                    <>
                      Legitimate interests: operating the site reliably and
                      protecting against security threats, bots, and abuse{" "}
                      <em>(you may object — see Section 8)</em>
                    </>,
                    <strong>90 days</strong>,
                  ],
                  [
                    "Reply to support and privacy inquiries",
                    "Communications, email address",
                    "Contract / Legitimate interests: answering user questions",
                    <>
                      <strong>90 days</strong> after resolution (unless needed
                      longer for legal compliance)
                    </>,
                  ],
                  [
                    "Measure and deliver advertising (Meta Ads & Google Ads)",
                    "Cookie/ad IDs, interaction/conversion events",
                    "Consent (opt-in required in EU/UK and where mandated)",
                    "Per ad-network policy / until consent withdrawn",
                  ],
                  [
                    "Comply with legal obligations",
                    "Relevant account/log records, legal notices",
                    "Legal obligation",
                    "As required by applicable law",
                  ],
                ]}
              />
              <p>
                Providing required account data (such as email or social sign-in
                authorization) is necessary to create an account. If you
                decline, you cannot use registered features.
              </p>
            </>
          ),
        },
        {
          id: "cookies",
          title: "4. Cookies, advertising, and opt-out signals",
          shortTitle: "Cookies & Ads",
          icon: "cookie",
          content: (
            <>
              <p>
                We use cookies and similar technologies on{" "}
                <code>soundgoose.com</code>. For full details, see our{" "}
                <Link href="/cookie-policy">Cookie Policy</Link>.
              </p>
              <ul>
                <li>
                  <strong>Strictly necessary &amp; security cookies:</strong>{" "}
                  Used to keep you signed in and protect the site (including{" "}
                  <strong>Cloudflare</strong> security cookies, where enabled).
                </li>
                <li>
                  <strong>Advertising &amp; measurement technologies:</strong>{" "}
                  We use <strong>Meta Ads</strong> (Meta Pixel/business tools)
                  and <strong>Google Ads</strong>. You can manage personalized
                  Google ads in Google&rsquo;s Ad Settings or via{" "}
                  <code>aboutads.info</code>. Data shared with Meta is handled
                  under Meta&rsquo;s privacy policy.
                </li>
                <li>
                  <strong>EU/UK visitors:</strong> We ask for your consent
                  before setting non-essential advertising or analytics cookies
                  (including Meta Pixel and Google Ads tags). You can withdraw
                  consent at any time via your cookie settings.
                </li>
                <li>
                  <strong>Browser signals (GPC &amp; Do Not Track):</strong> We
                  do <strong>not</strong> currently detect or respond
                  automatically to browser Global Privacy Control (GPC) or Do
                  Not Track (DNT) signals. You can manage advertising and cookie
                  choices through your browser settings, ad-network opt-out
                  tools, or our cookie settings.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "sharing",
          title: "5. Who we share your data with",
          shortTitle: "Data Sharing",
          icon: "users",
          content: (
            <>
              <p>
                We do <strong>not</strong> sell your contact information to
                third-party data brokers. Using <strong>Meta Ads</strong> and{" "}
                <strong>Google Ads</strong> may count as{" "}
                <strong>&ldquo;sharing&rdquo;</strong> for cross-context
                behavioral advertising under California law (see the California
                section below).
              </p>
              <LegalTable
                headers={[
                  "Provider",
                  "Role / Category",
                  "Data processed",
                  "Purpose",
                ]}
                rows={[
                  [
                    <strong>Vercel</strong>,
                    "Website hosting & infrastructure",
                    "Request logs, IP address, hosted site data",
                    <>
                      Host and deliver <code>soundgoose.com</code>
                    </>,
                  ],
                  [
                    <strong>Cloudflare</strong>,
                    "CDN, DNS & security",
                    "IP address, connection & request metadata",
                    "Performance, caching, DDoS/bot protection",
                  ],
                  [
                    <>
                      <strong>Meta</strong> (Meta Platforms; Meta Platforms
                      Ireland for EEA)
                    </>,
                    "Advertising & social sign-in",
                    "Ad/cookie identifiers, events; sign-in profile data (if used)",
                    "Ad measurement/targeting; social sign-in",
                  ],
                  [
                    <>
                      <strong>Google</strong> (Google Ads, Google Search
                      Console, Google Sign-In)
                    </>,
                    "Advertising, search tools & social sign-in",
                    "Ad/cookie identifiers, events; sign-in profile data (if used)",
                    "Ad measurement/targeting; social sign-in",
                  ],
                  [
                    <strong>Zoho Mail</strong>,
                    "Business email provider",
                    "Email addresses, message content",
                    "Receive and send support/privacy emails",
                  ],
                  [
                    <strong>Other social sign-in providers</strong>,
                    "OAuth / SSO authentication",
                    "User ID, name, email, profile photo (as authorized)",
                    "Let you sign in with an existing account",
                  ],
                ]}
              />
              <ul>
                <li>
                  <strong>Publicly, if you post it:</strong> Profile fields and
                  content you choose to make public on{" "}
                  <code>soundgoose.com</code> can be seen by other visitors.
                </li>
                <li>
                  <strong>For legal &amp; safety reasons:</strong> When required
                  by law, court order, or valid legal process, or to protect
                  rights, property, or safety.
                </li>
                <li>
                  <strong>Business transfers:</strong> If Soundgoose Mediatech
                  LLP merges, is acquired, or sells assets, personal data may
                  transfer as part of that transaction. We will notify you
                  before your data becomes subject to a materially different
                  privacy policy.
                </li>
                <li>
                  <strong>Third-party links &amp; embeds:</strong>{" "}
                  <code>soundgoose.com</code> may link to or embed third-party
                  services. Their privacy policies govern how they handle your
                  data.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "international-transfers",
          title: "6. International data transfers",
          shortTitle: "International Transfers",
          icon: "globe",
          content: (
            <>
              <p>
                Soundgoose Mediatech LLP is based in <strong>India</strong>. Our
                service providers (<strong>Vercel</strong>,{" "}
                <strong>Cloudflare</strong>, <strong>Meta</strong>,{" "}
                <strong>Google</strong>, and <strong>Zoho</strong>) may process
                and store data in India, the United States, the European Union,
                or other countries where they operate.
              </p>
              <p>
                Where personal data is transferred outside your region (such as
                from the EEA or UK), we rely on lawful transfer mechanisms (such
                as adequacy decisions, Standard Contractual Clauses (SCCs), the
                EU–US Data Privacy Framework, or the UK IDTA, as applied by our
                providers). You may request information on relevant safeguards
                by contacting{" "}
                <a href="mailto:support@soundgoose.com">
                  support@soundgoose.com
                </a>
                .
              </p>
            </>
          ),
        },
        {
          id: "retention",
          title: "7. How long we keep your data",
          shortTitle: "Retention",
          icon: "clock",
          content: (
            <>
              <ul>
                <li>
                  <strong>Account &amp; profile data:</strong> Kept while your
                  account is active. When you close your account, we delete or
                  anonymise your personal data within <strong>90 days</strong>,
                  unless required longer by law or to resolve a legal dispute.
                </li>
                <li>
                  <strong>Server, security &amp; support logs:</strong> Kept for{" "}
                  <strong>90 days</strong>, then deleted or anonymised.
                </li>
                <li>
                  <strong>Advertising cookies:</strong> Retained according to
                  your consent choices and the ad networks&rsquo; cookie
                  lifespans.
                </li>
              </ul>
              <p>
                You can request deletion of your account or data at any time
                (see Section 8).
              </p>
            </>
          ),
        },
        {
          id: "your-rights",
          title: "8. Your privacy rights",
          shortTitle: "Your Rights",
          icon: "check",
          content: (
            <>
              <p>
                Depending on where you live, you may have the following rights:
              </p>
              <ul>
                <li>
                  <strong>Access &amp; portability:</strong> Request a copy of
                  the personal data we hold about you.
                </li>
                <li>
                  <strong>Correction:</strong> Fix inaccurate or incomplete
                  data.
                </li>
                <li>
                  <strong>Deletion:</strong> Ask us to erase your personal data
                  (subject to legal exceptions).
                </li>
                <li>
                  <strong>Restriction:</strong> Ask us to pause processing in
                  certain situations.
                </li>
                <li>
                  <strong>Right to object (separate right):</strong> You may
                  object at any time to processing based on our{" "}
                  <strong>legitimate interests</strong> or for{" "}
                  <strong>direct marketing</strong>.
                </li>
                <li>
                  <strong>Withdraw consent:</strong> Where processing relies on
                  consent (such as advertising cookies or regional consent
                  requirements), you can withdraw it at any time without
                  affecting prior lawful processing.
                </li>
                <li>
                  <strong>US state privacy rights (if applicable):</strong> Opt
                  out of sale, cross-context behavioral advertising
                  (&ldquo;sharing&rdquo;), targeted advertising, and profiling
                  with legal or significant effects; non-discrimination for
                  exercising rights; and (in states such as Virginia, Colorado,
                  and Connecticut) the right to <strong>appeal</strong> a denied
                  request by emailing{" "}
                  <a href="mailto:support@soundgoose.com">
                    support@soundgoose.com
                  </a>{" "}
                  with &ldquo;Privacy Appeal&rdquo; in the subject line.
                </li>
              </ul>
              <p>
                <strong>How to exercise your rights:</strong> Email{" "}
                <a href="mailto:support@soundgoose.com">
                  support@soundgoose.com
                </a>
                . We respond within the timeframe required by applicable law
                (for example, one month under GDPR). Your first request is free.
                We may need to verify your identity before fulfilling your
                request.
              </p>
            </>
          ),
        },
        {
          id: "complaints",
          title: "9. Complaints",
          shortTitle: "Complaints",
          icon: "flag",
          content: (
            <>
              <ul>
                <li>
                  <strong>India:</strong> You may have the right to lodge a
                  complaint with the{" "}
                  <strong>Data Protection Board of India</strong> under the
                  Digital Personal Data Protection Act, 2023.
                </li>
                <li>
                  <strong>EU/EEA &amp; UK:</strong> You may lodge a complaint
                  with your local data protection supervisory authority (such as
                  the UK ICO or your national EU authority).
                </li>
              </ul>
              <p>
                Please consider contacting us first at{" "}
                <a href="mailto:support@soundgoose.com">
                  support@soundgoose.com
                </a>{" "}
                so we can try to resolve your concern quickly.
              </p>
            </>
          ),
        },
        {
          id: "automated-ai",
          title: "10. Automated decision-making and AI",
          shortTitle: "AI & Automation",
          icon: "cpu",
          content: (
            <p>
              We do <strong>not</strong> currently use AI/LLMs to process your
              personal data or train AI models, and we do <strong>not</strong>{" "}
              make solely automated decisions that produce legal or similarly
              significant effects on you. If this changes, we will update this
              policy and provide any required notices or opt-outs beforehand.
            </p>
          ),
        },
        {
          id: "children",
          title: "11. Children",
          shortTitle: "Children",
          icon: "shield",
          content: (
            <p>
              <code>soundgoose.com</code> is not directed to children under{" "}
              <strong>13</strong>, and we do not knowingly collect personal data
              from children under 13. If you believe a child under 13 has
              provided us with personal data, contact{" "}
              <a href="mailto:support@soundgoose.com">support@soundgoose.com</a>{" "}
              and we will delete it promptly.
            </p>
          ),
        },
        {
          id: "security",
          title: "12. Security",
          shortTitle: "Security",
          icon: "lock",
          content: (
            <p>
              We implement reasonable administrative, technical, and physical
              safeguards designed to protect your personal data (including
              infrastructure security and DDoS/traffic protection provided
              through <strong>Vercel</strong> and <strong>Cloudflare</strong>).
              No method of transmission or storage is 100% secure, so we cannot
              guarantee absolute security. If a data breach affects your
              personal data, we will notify you and/or regulators as required by
              applicable law.
            </p>
          ),
        },
        {
          id: "changes",
          title: "13. Changes to this policy",
          shortTitle: "Changes",
          icon: "refresh",
          content: (
            <p>
              We may update this policy as our services or applicable laws
              change. We will update the &ldquo;Updated&rdquo; date at the top
              of this page and, for <strong>material changes</strong> (such as
              launching opportunities/contests, adding payments, or introducing
              AI features), notify you via email or a prominent notice on{" "}
              <code>soundgoose.com</code> before the change takes effect.
            </p>
          ),
        },
        {
          id: "regional-notices",
          title: "14. India (DPDP) & California (CCPA/CPRA) notices",
          shortTitle: "India & California",
          icon: "globe",
          content: (
            <>
              <h3>
                Notice for users in India (DPDP Act 2023 &amp; Rules 2025)
              </h3>
              <p>
                Under India&rsquo;s{" "}
                <strong>Digital Personal Data Protection Act, 2023</strong> and{" "}
                <strong>DPDP Rules 2025</strong>,{" "}
                <strong>Soundgoose Mediatech LLP</strong> (as Data Fiduciary)
                will provide you a clear, standalone notice before or when
                requesting consent, describing the personal data collected, the
                specific purposes, and how to withdraw consent, exercise your
                rights, or complain to the{" "}
                <strong>Data Protection Board of India</strong>. Notices are to
                be made available in{" "}
                <strong>English and the 22 scheduled Indian languages</strong>.
              </p>
              <h3 id="california">
                Your California privacy rights (CCPA/CPRA)
              </h3>
              <p>
                <em>(Applies when serving California residents.)</em> In the
                past 12 months, we have collected the categories of personal
                information listed in Section 2, from the sources and for the
                purposes described there, and disclosed them to the categories
                of third parties in Section 5. We do <strong>not</strong> sell
                personal information for money; however, our use of{" "}
                <strong>Meta Ads</strong> and <strong>Google Ads</strong> may
                constitute <strong>&ldquo;sharing&rdquo;</strong> for
                cross-context behavioral advertising under California law.
              </p>
              <p>
                California residents have the right to know/access, delete,
                correct, opt out of sale/sharing, limit the use of sensitive
                personal information, use an authorized agent, and not face
                discrimination for exercising these rights. To opt out, email{" "}
                <a href="mailto:support@soundgoose.com">
                  support@soundgoose.com
                </a>
                .
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
