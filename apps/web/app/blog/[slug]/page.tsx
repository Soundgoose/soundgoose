import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LexicalRenderer } from "../../components/lexical-renderer";
import {
  formatPublishDate,
  getAuthorName,
  getCategoryTitles,
  getPostBySlug,
  resolveCmsMediaUrl,
} from "../../lib/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return { title: "Post not found | Soundgoose" };
  }

  return {
    title: post.seo?.metaTitle || `${post.title} | Soundgoose`,
    description: post.seo?.metaDescription || post.excerpt || undefined,
    alternates: post.seo?.canonicalUrl
      ? { canonical: post.seo.canonicalUrl }
      : undefined,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const coverUrl = resolveCmsMediaUrl(post.coverImage);
  const categories = getCategoryTitles(post.categories);
  const authorName = getAuthorName(post.author);
  const dateLabel = formatPublishDate(post.publishedAt);

  return (
    <main className="pt-36 sm:pt-44 pb-24">
      <article className="wrap max-w-3xl space-y-10">
        <div className="space-y-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium no-underline hover:underline"
            style={{ color: "var(--blue)" }}
          >
            <span aria-hidden="true">←</span>
            <span>All blog posts</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.14em]">
            {categories.map((cat) => (
              <span
                key={cat}
                className="font-medium"
                style={{ color: "var(--blue)" }}
              >
                {cat}
              </span>
            ))}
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
            {post.title}
          </h1>

          {post.excerpt && (
            <p
              className="text-[1.15rem] leading-[1.6]"
              style={{ color: "var(--secondary)" }}
            >
              {post.excerpt}
            </p>
          )}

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
                typeof post.coverImage === "object" && post.coverImage?.alt
                  ? post.coverImage.alt
                  : post.title
              }
              className="w-full object-cover"
            />
          </div>
        )}

        <div className="border-t border-[var(--line)] pt-8">
          <LexicalRenderer content={post.body} />
        </div>

        <div
          className="mt-12 flex flex-col gap-4 rounded-2xl border p-8 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: "var(--line)" }}
        >
          <div className="space-y-1">
            <h2
              className="text-lg font-medium"
              style={{ color: "var(--ink)" }}
            >
              Get new posts in your inbox
            </h2>
            <p className="text-sm" style={{ color: "var(--secondary)" }}>
              Join the waitlist for early access and future artist guides.
            </p>
          </div>
          <Link href="/waitlist?interest=blogs" className="btn hero-cta-pop">
            Join Waitlist
          </Link>
        </div>
      </article>
    </main>
  );
}
