import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BrandLogo, BrandMark } from "../components/brand-logo";
import { ThemeToggleButton } from "./theme-toggle-button";
import { AccessForm } from "./access-form";
import {
  getGatewayConfig,
  sanitizeNextPath,
  verifySessionToken,
} from "../lib/gateway";

export const metadata: Metadata = {
  title: "Team Access | Soundgoose",
  description: "Enter the Soundgoose team passcode to continue.",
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
    <main className="relative flex min-h-dvh flex-col items-center justify-center bg-surface px-4 py-12 sm:px-6">
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
        <ThemeToggleButton />
      </div>

      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center gap-5 text-center">
          <BrandLogo width={176} height={44} />
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-border-token bg-surface-secondary p-3">
            <BrandMark size={64} animated={false} />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {config.title}
            </h1>
            <p className="text-sm leading-relaxed text-ink-muted">
              This workspace is restricted to the internal Soundgoose team.
              Enter your passcode to continue.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-border-token bg-surface-secondary p-6 sm:p-8">
          <AccessForm nextPath={nextPath} />
        </div>

        <p className="text-center text-xs text-ink-muted">
          Session stays unlocked for 7 days on this device.
        </p>
      </div>
    </main>
  );
}
