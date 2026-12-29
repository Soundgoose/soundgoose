import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BrandMark } from "../components/brand-logo";
import { ThemeToggleButton } from "./theme-toggle-button";
import { AccessForm } from "./access-form";
import {
  getGatewayConfig,
  sanitizeNextPath,
  verifySessionToken,
} from "../lib/gateway";

export const metadata: Metadata = {
  title: "Team Access | Soundgoose",
  description: "Enter the passcode to continue to Soundgoose.",
  robots: {
    index: false,
    follow: false,
  },
};

export const dynamic = "force-dynamic";

interface AccessPageProps {
  searchParams: Promise<{ next?: string }>;
}

export default async function AccessPage({ searchParams }: AccessPageProps) {
  const params = await searchParams;
  const nextPath = sanitizeNextPath(params.next);
  const config = getGatewayConfig();

  if (!config.enabled) {
    redirect(nextPath);
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(config.cookieName)?.value;
  if (await verifySessionToken(token, config.signingSecret)) {
    redirect(nextPath);
  }

  return (
    <main
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-x-clip px-4 py-12 sm:px-6"
      style={{ background: "var(--paper)", color: "var(--ink)" }}
    >
      <div className="absolute top-4 right-4 z-10 sm:top-6 sm:right-6">
        <ThemeToggleButton />
      </div>

      <div className="relative z-10 w-full max-w-md space-y-8">
        <div className="flex flex-col items-center gap-5 text-center">
          <div
            className="flex h-24 w-24 items-center justify-center rounded-3xl p-3.5"
            style={{
              background: "var(--cream)",
              border: "1px solid var(--line)",
              boxShadow: "var(--shine)",
            }}
          >
            <BrandMark size={72} animated priority />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-normal tracking-tight sm:text-4xl">
              {config.title}
            </h1>
            <p
              className="text-sm leading-relaxed sm:text-base"
              style={{ color: "var(--secondary)" }}
            >
              Enter the passcode to continue.
            </p>
          </div>
        </div>

        <div
          className="rounded-3xl p-6 sm:p-8"
          style={{
            background: "var(--cream)",
            border: "1px solid var(--line)",
            boxShadow: "var(--shine)",
          }}
        >
          <AccessForm nextPath={nextPath} />
        </div>

        <p
          className="text-center text-xs font-mono-label"
          style={{ color: "var(--secondary)" }}
        >
          Session stays unlocked for 7 days on this device.
        </p>
      </div>
    </main>
  );
}
