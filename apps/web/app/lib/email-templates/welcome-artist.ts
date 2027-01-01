export interface WelcomeArtistEmailParams {
  /** Artist or display name entered on the waitlist form. */
  artistName?: string;
  /** Role chosen on signup (e.g. "Music Producer", "DJ"). */
  role?: string;
  /** Feature area of interest (e.g. "E-Press Kit", "Full Platform"). */
  interest?: string;
  /** Canonical public site URL (no trailing slash). Defaults to https://soundgoose.com. */
  siteUrl?: string;
  /** Logo src attribute. Defaults to cid:soundgoose-logo for inline email attachments. */
  logoSrc?: string;
}

export interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeSiteUrl(raw?: string): string {
  const fallback = "https://soundgoose.com";
  if (!raw) return fallback;
  const trimmed = raw.trim().replace(/\/+$/, "");
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return trimmed;
    }
  } catch {
    // Fall back to canonical URL if invalid
  }
  return fallback;
}

function getFirstName(artistName?: string): string | null {
  if (!artistName) return null;
  const cleaned = artistName.trim().replace(/\s+/g, " ");
  if (!cleaned) return null;
  return cleaned;
}

/**
 * Renders a short, responsive, Brand Kit-aligned welcome email for artists
 * who sign up to the Soundgoose waitlist.
 */
export function renderWelcomeArtistEmail(
  params: WelcomeArtistEmailParams = {},
): RenderedEmail {
  const siteUrl = sanitizeSiteUrl(params.siteUrl);
  const logoSrc = params.logoSrc ?? "cid:soundgoose-logo";
  const displayName = getFirstName(params.artistName);

  const subject = displayName
    ? `You’re on the list, ${displayName}`
    : "You’re on the list";

  const preheader =
    "Thanks for signing up for Soundgoose. Your spot is saved, and we’ll reach out as soon as early access opens.";

  const headlineHtml = displayName
    ? `You&rsquo;re on the list, <em style="font-style:italic;color:#006A96;">${escapeHtml(displayName)}.</em>`
    : `You&rsquo;re on the <em style="font-style:italic;color:#006A96;">list.</em>`;

  const headlineText = displayName
    ? `You're on the list, ${displayName}.`
    : "You're on the list.";

  const siteHost = siteUrl.replace(/^https?:\/\//, "");
  const year = new Date().getUTCFullYear();

  const html = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="color-scheme" content="light" />
  <meta name="supported-color-schemes" content="light" />
  <title>${escapeHtml(subject)}</title>
  <!--[if mso]>
  <style type="text/css">
    body, table, td { font-family: Arial, Helvetica, sans-serif !important; }
  </style>
  <![endif]-->
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap');

    body {
      margin: 0 !important;
      padding: 0 !important;
      width: 100% !important;
      background-color: #EEE8DA;
      -webkit-text-size-adjust: 100%;
      -ms-text-size-adjust: 100%;
    }
    table {
      border-collapse: collapse !important;
    }
    img {
      border: 0;
      outline: none;
      text-decoration: none;
      -ms-interpolation-mode: bicubic;
    }
    a {
      color: #006A96;
    }
    .serif-title {
      font-family: 'Instrument Serif', Georgia, 'Times New Roman', serif !important;
    }
    @media only screen and (max-width: 520px) {
      .outer-pad {
        padding: 20px 12px !important;
      }
      .header-pad {
        padding: 20px 22px !important;
      }
      .content-pad {
        padding: 26px 22px 24px 22px !important;
      }
      .footer-pad {
        padding: 16px 22px !important;
      }
      .headline {
        font-size: 28px !important;
        line-height: 32px !important;
      }
      .cta-btn {
        display: block !important;
        width: 100% !important;
        text-align: center !important;
        box-sizing: border-box !important;
      }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#EEE8DA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;color:#12263B;">
  <!-- Hidden inbox preheader -->
  <div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">
    ${escapeHtml(preheader)}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#EEE8DA;">
    <tr>
      <td align="center" class="outer-pad" style="padding:36px 16px;">

        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:480px;width:100%;background-color:#FBF8F1;border:1px solid #DDD5C5;border-radius:16px;overflow:hidden;">

          <!-- Header -->
          <tr>
            <td class="header-pad" style="background-color:#12263B;padding:22px 28px;border-bottom:3px solid #008FC8;">
              <a href="${escapeHtml(siteUrl)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;text-decoration:none;">
                <img src="${escapeHtml(logoSrc)}" alt="Soundgoose" width="166" height="30" style="display:block;width:166px;height:30px;border:0;" />
              </a>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td class="content-pad" style="padding:32px 28px 26px 28px;">

              <h1 class="serif-title headline" style="margin:0 0 18px 0;font-family:'Instrument Serif',Georgia,'Times New Roman',serif;font-size:34px;line-height:38px;font-weight:400;letter-spacing:-0.015em;color:#12263B;">
                ${headlineHtml}
              </h1>

              <p style="margin:0 0 14px 0;font-size:15px;line-height:24px;color:#2E4154;">
                Thanks for signing up for Soundgoose. Your spot is saved, and we&rsquo;ll reach out as soon as early access opens.
              </p>

              <p style="margin:0 0 24px 0;font-size:15px;line-height:24px;color:#2E4154;">
                We&rsquo;re bringing together E-Press Kits, artist collabs, an artist feed, music distribution, and many more. All built around how independent artists actually work.
              </p>

              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 22px 0;">
                <tr>
                  <td align="center" style="border-radius:999px;background-color:#006A96;">
                    <a href="${escapeHtml(siteUrl)}" target="_blank" rel="noopener noreferrer" class="cta-btn" style="display:inline-block;padding:12px 24px;border-radius:999px;background-color:#006A96;border:1px solid #006A96;font-size:14px;font-weight:500;line-height:18px;color:#FDFBF5;text-decoration:none;">
                      Visit Soundgoose
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin:0;padding-top:16px;border-top:1px solid #EAE3D5;font-size:12.5px;line-height:19px;color:#6E8091;">
                We&rsquo;ll keep things quiet until there&rsquo;s news worth sharing. Until then, hit reply anytime. We love hearing from artists.
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="footer-pad" style="background-color:#F3EEE2;border-top:1px solid #E2DACB;padding:15px 28px;">
              <p style="margin:0 0 3px 0;font-size:12px;line-height:18px;color:#3C4F63;">
                <strong style="color:#12263B;font-weight:600;">Team Soundgoose</strong>
                <span style="padding:0 6px;color:#9BA8B5;">&middot;</span>
                <a href="${escapeHtml(siteUrl)}" target="_blank" rel="noopener noreferrer" style="color:#006A96;text-decoration:none;">${escapeHtml(siteHost)}</a>
                <span style="padding:0 6px;color:#9BA8B5;">&middot;</span>
                <span style="color:#6E8091;">&copy; ${year}</span>
              </p>
              <p style="margin:0;font-size:11px;line-height:16px;color:#6E8091;">
                You got this email because you signed up for the waitlist at ${escapeHtml(siteHost)}.
              </p>
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = `${headlineText}

Thanks for signing up for Soundgoose. Your spot is saved, and we'll reach out as soon as early access opens.

We're bringing together E-Press Kits, artist collabs, an artist feed, music distribution, and many more. All built around how independent artists actually work.

Visit Soundgoose: ${siteUrl}

We'll keep things quiet until there's news worth sharing. Until then, hit reply anytime. We love hearing from artists.

Team Soundgoose · ${siteHost}
You got this email because you signed up for the waitlist at ${siteHost}.
`;

  return { subject, html, text };
}
