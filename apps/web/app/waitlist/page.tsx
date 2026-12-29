import type { Metadata } from "next";
import Link from "next/link";
import { normalizeInterest } from "./interests";
import { WaitlistForm } from "./waitlist-form";

export const metadata: Metadata = {
  title: "Join the Waitlist | Soundgoose",
  description:
    "Join the Soundgoose waitlist for early access. The first 100 artists get free early pro access.",
};

interface WaitlistPageProps {
  searchParams: Promise<{ interest?: string }>;
}

export default async function WaitlistPage({
  searchParams,
}: WaitlistPageProps) {
  const params = await searchParams;
  const rawInterest =
    typeof params.interest === "string" ? params.interest : undefined;
  const interest = normalizeInterest(rawInterest) || undefined;

  return (
    <main className="min-h-dvh pt-36 pb-24 sm:pt-44 sm:pb-32">
      <div className="wrap grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium no-underline hover:underline"
            style={{ color: "var(--blue)" }}
          >
            <span aria-hidden="true">←</span>
            <span>Back to home</span>
          </Link>

          <h1
            style={{
              fontSize: "clamp(2.6rem, 5vw, 4.5rem)",
              fontWeight: 385,
              lineHeight: 1.04,
              letterSpacing: "-0.052em",
            }}
          >
            Be part of what{" "}
            <em
              style={{
                fontFamily: "var(--serif)",
                fontStyle: "italic",
                fontWeight: 400,
                color: "var(--blue)",
                fontSize: "1.14em",
              }}
            >
              comes next.
            </em>
          </h1>

          <p
            style={{
              color: "var(--secondary)",
              fontSize: "clamp(1.03rem, 1.24vw, 1.2rem)",
              lineHeight: 1.6,
              maxWidth: "42ch",
            }}
          >
            {interest
              ? `Join the waitlist for ${interest}. The first 100 artists get free early pro access.`
              : "Soundgoose is being built for independent artists. The first 100 artists get free early pro access."}
          </p>
        </div>

        <WaitlistForm initialInterest={interest} />
      </div>
    </main>
  );
}
