import Link from "next/link";

export interface SubpageItem {
  title: string;
  description: string;
  tag?: string;
}

interface SubpageShellProps {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  items: SubpageItem[];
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
}: SubpageShellProps) {
  return (
    <main className="min-h-dvh pt-36 pb-24 sm:pt-44 sm:pb-32">
      <div className="wrap space-y-16">
        <div className="max-w-3xl space-y-6">
          <Link
            href={secondaryHref}
            className="inline-flex items-center gap-2 text-sm font-medium no-underline hover:underline"
            style={{ color: "var(--blue)" }}
          >
            <span aria-hidden="true">←</span>
            <span>{secondaryLabel}</span>
          </Link>

          <p
            className="text-xs font-medium uppercase tracking-[0.14em]"
            style={{ color: "var(--secondary)" }}
          >
            {eyebrow}
          </p>

          <h1
            style={{
              fontSize: "clamp(2.6rem, 5.2vw, 4.7rem)",
              fontWeight: 385,
              lineHeight: 1.04,
              letterSpacing: "-0.052em",
            }}
          >
            {title}{" "}
            <em
              style={{
                fontFamily: "var(--serif)",
                fontStyle: "italic",
                fontWeight: 400,
                color: "var(--blue)",
                fontSize: "1.14em",
              }}
            >
              {accent}
            </em>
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

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link href={ctaHref} className="btn hero-cta-pop">
              {ctaLabel}
            </Link>
            <Link href="/" className="btn ghost">
              Explore landing page
            </Link>
          </div>
        </div>

        <section
          aria-label={`${eyebrow} highlights`}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((item) => (
            <article
              key={item.title}
              className="flex flex-col gap-3 rounded-3xl p-7"
              style={{
                border: "1px solid var(--line)",
                background:
                  "color-mix(in srgb, var(--paper) 88%, var(--cream) 12%)",
                boxShadow: "var(--shine)",
              }}
            >
              {item.tag && (
                <span
                  className="text-xs font-medium uppercase tracking-[0.12em]"
                  style={{ color: "var(--blue)" }}
                >
                  {item.tag}
                </span>
              )}
              <h2
                style={{
                  fontSize: "1.28rem",
                  fontWeight: 480,
                  letterSpacing: "-0.025em",
                  lineHeight: 1.2,
                }}
              >
                {item.title}
              </h2>
              <p
                style={{
                  color: "var(--secondary)",
                  fontSize: "0.96rem",
                  lineHeight: 1.58,
                }}
              >
                {item.description}
              </p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
