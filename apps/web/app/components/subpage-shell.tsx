import Link from "next/link";
import { FaqSection, type FaqItem } from "./faq-section";
import { Highlighter } from "./highlighter";

export interface SubpageItem {
  title: string;
  description: string;
  tag?: string;
}

interface SubpageShellProps {
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  items: SubpageItem[];
  faqs?: readonly FaqItem[];
}

export function SubpageShell({
  eyebrow,
  title,
  accent,
  description,
  ctaLabel = "Join Waitlist",
  ctaHref = "/waitlist",
  secondaryLabel = "Back to home",
  secondaryHref = "/",
  items,
  faqs,
}: SubpageShellProps) {
  const faqSchema =
    faqs && faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
        }
      : null;

  return (
    <main className="pt-36 sm:pt-44 pb-24">
      <div className="wrap space-y-14">
        <div className="max-w-3xl space-y-6">
          <Link
            href={secondaryHref}
            className="inline-flex items-center gap-2 text-sm font-medium no-underline hover:underline"
            style={{ color: "var(--blue)" }}
          >
            <span aria-hidden="true">←</span>
            <span>{secondaryLabel}</span>
          </Link>

          <h1
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(3.2rem, 6vw, 5.4rem)",
              fontWeight: 400,
              lineHeight: 1.02,
              letterSpacing: "-0.025em",
              color: "var(--ink)",
            }}
          >
            {title}
            {accent && (
              <>
                {" "}
                <Highlighter
                  action="underline"
                  color="#008fc8"
                  strokeWidth={2}
                  delay={300}
                  isView={false}
                >
                  <em
                    style={{
                      fontFamily: "var(--serif)",
                      fontStyle: "italic",
                      fontWeight: 400,
                      color: "var(--blue)",
                    }}
                  >
                    {accent}
                  </em>
                </Highlighter>
              </>
            )}
          </h1>

          <p
            style={{
              color: "var(--secondary)",
              fontSize: "clamp(1.05rem, 1.3vw, 1.22rem)",
              lineHeight: 1.62,
              maxWidth: "56ch",
            }}
          >
            {description}
          </p>

          <div className="pt-2">
            <Link href={ctaHref} className="btn hero-cta-pop">
              {ctaLabel}
            </Link>
          </div>
        </div>

        <section
          aria-label={`${eyebrow} highlights`}
          className="grid grid-cols-1 divide-y divide-[var(--line)] border-y border-[var(--line)] md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {items.map((item, idx) => (
            <article
              key={item.title}
              className="flex flex-col gap-3 py-8 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0"
            >
              <div className="flex items-baseline justify-between gap-4">
                {item.tag && (
                  <span
                    className="text-[11px] font-medium uppercase tracking-[0.14em]"
                    style={{ color: "var(--blue)" }}
                  >
                    {item.tag}
                  </span>
                )}
                <span
                  className="text-xs tabular-nums"
                  style={{ color: "var(--secondary)", opacity: 0.7 }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <h2
                style={{
                  fontSize: "1.35rem",
                  fontWeight: 460,
                  letterSpacing: "-0.025em",
                  lineHeight: 1.2,
                  color: "var(--ink)",
                }}
              >
                {item.title}
              </h2>
              <p
                style={{
                  color: "var(--secondary)",
                  fontSize: "0.96rem",
                  lineHeight: 1.6,
                }}
              >
                {item.description}
              </p>
            </article>
          ))}
        </section>
      </div>

      {faqs && faqs.length > 0 && (
        <>
          <FaqSection items={faqs} />
          {faqSchema && (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
              }}
            />
          )}
        </>
      )}
    </main>
  );
}
