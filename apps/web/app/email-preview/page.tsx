import type { Metadata } from "next";
import { renderWelcomeArtistEmail } from "../lib/email-templates/welcome-artist";

export const metadata: Metadata = {
  title: "Email Preview — Soundgoose",
  robots: { index: false, follow: false },
};

interface EmailPreviewPageProps {
  searchParams: Promise<{
    name?: string;
    role?: string;
    interest?: string;
  }>;
}

export default async function EmailPreviewPage({
  searchParams,
}: EmailPreviewPageProps) {
  const params = await searchParams;
  const { subject, html } = renderWelcomeArtistEmail({
    artistName: params.name ?? "Maya",
    role: params.role ?? "Music Producer",
    interest: params.interest ?? "E-Press Kit",
    siteUrl:
      process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://soundgoose.com",
    logoSrc: "/brand/email-logo-light.png",
  });

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#E5DFD0",
        padding: "96px 16px 40px",
      }}
    >
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>
        <div
          style={{
            marginBottom: "14px",
            padding: "10px 16px",
            borderRadius: "12px",
            backgroundColor: "#12263B",
            color: "#F3EEE2",
            fontSize: "13px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <span>
            <strong>Subject:</strong> {subject}
          </span>
          <span style={{ opacity: 0.72, fontSize: "12px" }}>
            Try <code>?name=Alex&amp;role=DJ&amp;interest=Collabs</code>
          </span>
        </div>
        <iframe
          title="Welcome artist email preview"
          srcDoc={html}
          style={{
            width: "100%",
            height: "540px",
            border: "1px solid rgba(18,38,59,0.16)",
            borderRadius: "16px",
            backgroundColor: "#EEE8DA",
          }}
        />
      </div>
    </main>
  );
}
