import type { Metadata } from "next";
import Link from "next/link";
import {
  formatPublishDate,
  getAuthorName,
  getCategoryTitles,
  getPosts,
  resolveCmsMediaUrl,
} from "../lib/cms";
import { BlogGrid, type BlogCardItem } from "./blog-grid";

export const metadata: Metadata = {
  title: "Blog | Soundgoose",
  description:
    "Product news, practical guides, release breakdowns, and stories for independent artists.",
};

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts = await getPosts();

  const items: BlogCardItem[] = posts.map((post) => ({
    id: post.id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt ?? null,
    featured: Boolean(post.featured),
    coverUrl: resolveCmsMediaUrl(post.coverImage),
    coverAlt:
      typeof post.coverImage === "object" && post.coverImage?.alt
        ? post.coverImage.alt
        : post.title,
    authorName: getAuthorName(post.author) || "Soundgoose Team",
    categories: getCategoryTitles(post.categories),
    dateLabel: formatPublishDate(post.publishedAt),
  }));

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
            Blog
          </h1>
        </header>

        <BlogGrid posts={items} />
      </div>
    </main>
  );
}
