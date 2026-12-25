import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BrandMark } from "../components/brand-logo";
import { BlurFade } from "../components/ui/blur-fade";
import { SpotlightCard } from "../components/ui/spotlight-card";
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
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-x-clip bg-surface px-4 py-12 sm:px-6">
      <div className="absolute top-4 right-4 z-10 sm:top-6 sm:right-6">
        <ThemeToggleButton />
      </div>

      {/* Subtle brand-matched ambient wash behind the mark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(0, 143, 200, 0.22) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-md space-y-8">
        <BlurFade inView={false} delay={0} yOffset={10}>
          <div className="flex flex-col items-center gap-5 text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-border-token bg-surface-secondary p-3.5 transition-transform duration-300 hover:scale-[1.03]">
              <BrandMark size={76} animated priority />
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {config.title}
              </h1>
              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                Enter the passcode to continue.
              </p>
            </div>
          </div>
        </BlurFade>

        <BlurFade inView={false} delay={0.12} yOffset={14}>
          <SpotlightCard className="rounded-2xl border border-border-token bg-surface-secondary p-6 sm:p-8">
            <AccessForm nextPath={nextPath} />
          </SpotlightCard>
        </BlurFade>

        <BlurFade inView={false} delay={0.22} yOffset={8}>
          <p className="text-center text-xs text-ink-muted">
            Session stays unlocked for 7 days on this device.
          </p>
        </BlurFade>
      </div>
    </main>
  );
}
