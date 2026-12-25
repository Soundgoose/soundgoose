import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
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

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('sg-theme');
    var theme = stored === 'light' || stored === 'dark'
      ? stored
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: "Soundgoose | Your Music Journey deserves more",
  description:
    "Your EPK, Artist Feed, Discover, and release preparation in one place for independent artists.",
  icons: {
    icon: "/brand/logomark-dark.svg",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Soundgoose | Your Music Journey deserves more",
    description:
      "Bring your story, demos, discovery, and release prep together on Soundgoose.",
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
    title: "Soundgoose | Your Music Journey deserves more",
    description:
      "Bring your story, demos, discovery, and release prep together on Soundgoose.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} flex min-h-dvh flex-col bg-surface text-ink`}
      >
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
