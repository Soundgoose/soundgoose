import type { Metadata } from "next";
import Link from "next/link";
import {
  formatPublishDate,
  getAuthorName,
  getNewsletters,
  resolveCmsMediaUrl,
} from "../lib/cms";

export const metadata: Metadata = {
  title: "Newsletter | Soundgoose",
  description:
    "Updates, artist spotlights, and product notes from the Soundgoose team.",
};

export const dynamic = "force-dynamic";

export default async function NewsletterPage() {
  const issues = await getNewsletters();

  return (
    <main className="pt-36 sm:pt-44 pb-24">
      <div className="wrap space-y-12">
        <header className="space-y-4">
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
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2.6rem, 4.8vw, 4.2rem)",
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "var(--ink)",
            }}
          >
            Newsletter
          </h1>
        </header>

        <section
          aria-label="Newsletter issues"
          className="border-t border-[var(--line)] pt-10"
        >
          {issues.length === 0 ? (
            <div
              className="rounded-2xl border p-12 text-center space-y-3"
              style={{
                borderColor: "var(--line)",
                background:
                  "color-mix(in srgb, var(--paper) 94%, var(--cream) 6%)",
              }}
            >
              <p
                className="text-lg font-medium"
                style={{ color: "var(--ink)" }}
              >
                No published newsletter issues yet.
              </p>
              <p className="text-sm" style={{ color: "var(--secondary)" }}>
                When issues are published, they will appear here automatically.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[var(--line)] border-b border-[var(--line)]">
              {issues.map((issue) => {
                const coverUrl = resolveCmsMediaUrl(issue.coverImage);
                const authorName = getAuthorName(issue.author);
                const dateLabel = formatPublishDate(issue.publishedAt);

                return (
                  <Link
                    key={issue.id}
                    href={`/newsletter/${issue.slug}`}
                    className="group grid grid-cols-1 gap-6 py-8 no-underline md:grid-cols-12 md:items-center"
                  >
                    <div className="space-y-2 md:col-span-8">
                      <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.14em]">
                        {dateLabel && (
                          <span
                            style={{ color: "var(--secondary)", opacity: 0.78 }}
                          >
                            {dateLabel}
                          </span>
                        )}
                      </div>

                      <h2
                        className="text-[1.45rem] font-medium leading-[1.2] tracking-[-0.02em] group-hover:underline"
                        style={{
                          fontFamily: "var(--font-sans)",
                          color: "var(--ink)",
                        }}
                      >
                        {issue.title}
                      </h2>

                      {(issue.emailExcerpt || issue.personalizedIntro) && (
                        <p
                          className="text-[0.98rem] leading-[1.6]"
                          style={{ color: "var(--secondary)" }}
                        >
                          {issue.emailExcerpt || issue.personalizedIntro}
                        </p>
                      )}

                      <div
                        className="flex items-center gap-4 pt-1 text-xs"
                        style={{ color: "var(--secondary)" }}
                      >
                        {authorName && <span>{authorName}</span>}
                        <span
                          className="font-medium"
                          style={{ color: "var(--blue)" }}
                        >
                          Read issue →
                        </span>
                      </div>
                    </div>

                    {coverUrl && (
                      <div
                        className="overflow-hidden rounded-xl border md:col-span-4"
                        style={{ borderColor: "var(--line)" }}
                      >
                        <img
                          src={coverUrl}
                          alt={
                            typeof issue.coverImage === "object" &&
                            issue.coverImage?.alt
                              ? issue.coverImage.alt
                              : issue.title
                          }
                          className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
