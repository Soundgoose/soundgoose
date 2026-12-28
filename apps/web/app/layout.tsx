import type { Metadata, Viewport } from "next";
import {
  Host_Grotesk,
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { AppShell } from "./components/app-shell";
import { HeaderNav } from "./components/header-nav";
import { SiteFooter } from "./components/site-footer";
import { ThemeProvider } from "./components/theme-provider";
import { getSiteUrl } from "./lib/site-url";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-host-grotesk",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const themeInitScript = `
(function() {
  try {
    ${
      process.env.NODE_ENV === "development"
        ? `var preview = new URLSearchParams(window.location.search).get('sg-theme-preview');
    if (preview === 'light' || preview === 'dark') {
      document.documentElement.setAttribute('data-theme', preview);
      return;
    }`
        : ""
    }
    var stored = localStorage.getItem('sg-theme');
    var theme = stored === 'light' || stored === 'dark' ? stored : 'light';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: "Soundgoose | For independent artists",
  description:
    "A home for independent artists to share their story, release their music and show how each song comes together.",
  icons: {
    icon: "/brand/logomark-dark.svg",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Soundgoose | For independent artists",
    description:
      "A home for independent artists to share their story, release their music and show how each song comes together.",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Soundgoose",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Soundgoose | For independent artists",
    description:
      "A home for independent artists to share their story, release their music and show how each song comes together.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${hostGrotesk.variable} ${plusJakartaSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <ThemeProvider>
          <AppShell header={<HeaderNav />} footer={<SiteFooter />}>
            {children}
          </AppShell>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
