import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LexicalRenderer } from "../../components/lexical-renderer";
import {
  formatPublishDate,
  getAuthorName,
  getNewsletterBySlug,
  resolveCmsMediaUrl,
} from "../../lib/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const issue = await getNewsletterBySlug(slug);
  if (!issue) {
    return { title: "Issue not found | Soundgoose" };
  }

  return {
    title: `${issue.title} | Soundgoose Newsletter`,
    description:
      issue.metaDescription ||
      issue.emailExcerpt ||
      issue.personalizedIntro ||
      undefined,
  };
}

export default async function NewsletterIssuePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const issue = await getNewsletterBySlug(slug);
  if (!issue) notFound();

  const coverUrl = resolveCmsMediaUrl(issue.coverImage);
  const authorName = getAuthorName(issue.author);
  const dateLabel = formatPublishDate(issue.publishedAt);
  const ctaHref = issue.canonicalCtaUrl || "/waitlist?interest=newsletter";
  const ctaLabel = issue.canonicalCtaLabel || "Subscribe via Waitlist";

  return (
    <main className="pt-36 sm:pt-44 pb-24">
      <article className="wrap max-w-3xl space-y-10">
        <div className="space-y-6">
          <Link
            href="/newsletter"
            className="inline-flex items-center gap-2 text-sm font-medium no-underline hover:underline"
            style={{ color: "var(--blue)" }}
          >
            <span aria-hidden="true">←</span>
            <span>All newsletter issues</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.14em]">
            <span
              className="font-medium tabular-nums"
              style={{ color: "var(--blue)" }}
            >
              Issue #{String(issue.issueNumber).padStart(2, "0")}
            </span>
            {dateLabel && (
              <span style={{ color: "var(--secondary)", opacity: 0.78 }}>
                {dateLabel}
              </span>
            )}
          </div>

          <h1
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(2.4rem, 5vw, 4rem)",
              fontWeight: 400,
              lineHeight: 1.06,
              letterSpacing: "-0.025em",
              color: "var(--ink)",
            }}
          >
            {issue.title}
          </h1>

          {authorName && (
            <p
              className="border-t border-[var(--line)] pt-4 text-sm"
              style={{ color: "var(--secondary)" }}
            >
              By <span style={{ color: "var(--ink)" }}>{authorName}</span>
            </p>
          )}
        </div>

        {coverUrl && (
          <div
            className="overflow-hidden rounded-2xl border"
            style={{ borderColor: "var(--line)" }}
          >
            <img
              src={coverUrl}
              alt={
                typeof issue.coverImage === "object" && issue.coverImage?.alt
                  ? issue.coverImage.alt
                  : issue.title
              }
              className="w-full object-cover"
            />
          </div>
        )}

        {issue.tldr && issue.tldr.length > 0 && (
          <section
            aria-label="TL;DR summary"
            className="rounded-2xl border p-6 space-y-3"
            style={{ borderColor: "var(--line)" }}
          >
            <h2
              className="text-xs font-semibold uppercase tracking-[0.14em]"
              style={{ color: "var(--blue)" }}
            >
              TL;DR
            </h2>
            <ul
              className="list-disc space-y-2 pl-5 text-[0.98rem] leading-[1.6]"
              style={{ color: "var(--secondary)" }}
            >
              {issue.tldr.map((item, idx) => (
                <li key={item.id ?? idx}>{item.point}</li>
              ))}
            </ul>
          </section>
        )}

        {issue.personalizedIntro && (
          <p
            className="text-[1.12rem] leading-[1.68]"
            style={{ color: "var(--ink)" }}
          >
            {issue.personalizedIntro}
          </p>
        )}

        <div className="border-t border-[var(--line)] pt-8">
          <LexicalRenderer content={issue.fullBody} />
        </div>

        {issue.quickBites && issue.quickBites.length > 0 && (
          <section
            aria-label="Quick Bites"
            className="border-t border-[var(--line)] pt-8 space-y-6"
          >
            <h2
              style={{
                fontFamily: "var(--serif)",
                fontSize: "2rem",
                fontWeight: 400,
                color: "var(--ink)",
              }}
            >
              Quick Bites
            </h2>
            <div className="space-y-4">
              {issue.quickBites.map((bite, idx) => (
                <div
                  key={bite.id ?? idx}
                  className="rounded-2xl border p-6 space-y-3"
                  style={{ borderColor: "var(--line)" }}
                >
                  <h3
                    className="text-lg font-medium"
                    style={{ color: "var(--ink)" }}
                  >
                    {bite.title}
                  </h3>
                  <p
                    className="text-sm leading-[1.6]"
                    style={{ color: "var(--secondary)" }}
                  >
                    <strong style={{ color: "var(--ink)" }}>Observed:</strong>{" "}
                    {bite.testedObservation}
                  </p>
                  <p
                    className="text-sm leading-[1.6]"
                    style={{ color: "var(--secondary)" }}
                  >
                    <strong style={{ color: "var(--ink)" }}>
                      Recommended:
                    </strong>{" "}
                    {bite.recommendation}
                  </p>
                  {bite.link && (
                    <a
                      href={bite.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-sm font-medium underline underline-offset-4"
                      style={{ color: "var(--blue)" }}
                    >
                      Reference link →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {issue.actionableNextStep && (
          <section
            className="rounded-2xl border p-6 space-y-2"
            style={{ borderColor: "var(--line)" }}
          >
            <h2
              className="text-xs font-semibold uppercase tracking-[0.14em]"
              style={{ color: "var(--blue)" }}
            >
              Next Step
            </h2>
            <p
              className="text-[1.02rem] leading-[1.6]"
              style={{ color: "var(--ink)" }}
            >
              {issue.actionableNextStep}
            </p>
          </section>
        )}

        <div
          className="mt-12 flex flex-col gap-4 rounded-2xl border p-8 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: "var(--line)" }}
        >
          <div className="space-y-1">
            <h2
              className="text-lg font-medium"
              style={{ color: "var(--ink)" }}
            >
              Don&apos;t miss the next issue
            </h2>
            <p className="text-sm" style={{ color: "var(--secondary)" }}>
              Occasional dispatches with zero noise.
            </p>
          </div>
          <Link href={ctaHref} className="btn hero-cta-pop">
            {ctaLabel}
          </Link>
        </div>
      </article>
    </main>
  );
}
