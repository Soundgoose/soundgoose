"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export interface BlogCardItem {
  id: string | number;
  title: string;
  slug: string;
  excerpt: string | null;
  featured: boolean;
  coverUrl: string | null;
  coverAlt: string;
  authorName: string;
  categories: string[];
  dateLabel: string;
}

const FALLBACK_GRADIENTS = [
  "linear-gradient(135deg, rgba(0, 143, 200, 0.12) 0%, rgba(164, 179, 236, 0.18) 55%, rgba(243, 238, 226, 0.35) 100%)",
  "linear-gradient(135deg, rgba(94, 196, 238, 0.16) 0%, rgba(0, 106, 150, 0.1) 60%, rgba(243, 238, 226, 0.3) 100%)",
  "linear-gradient(135deg, rgba(164, 179, 236, 0.2) 0%, rgba(94, 196, 238, 0.12) 60%, rgba(18, 38, 59, 0.06) 100%)",
];

function CategoryPills({
  categories,
  variant = "default",
}: {
  categories: string[];
  variant?: "default" | "overlay";
}) {
  const list = categories.length > 0 ? categories : ["Blog"];
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {list.map((cat) => (
        <span
          key={cat}
          className={
            variant === "overlay"
              ? "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-[0.04em]"
              : "rounded-full px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.09em]"
          }
          style={
            variant === "overlay"
              ? {
                  borderColor: "var(--line)",
                  background:
                    "color-mix(in srgb, var(--paper) 84%, transparent)",
                  color: "var(--ink)",
                }
              : {
                  background: "rgba(0, 143, 200, 0.12)",
                  color: "var(--blue)",
                }
          }
        >
          {variant === "overlay" && (
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: "var(--signal)" }}
            />
          )}
          {cat}
        </span>
      ))}
    </div>
  );
}

function CardVisual({
  item,
  index,
  hero = false,
}: {
  item: BlogCardItem;
  index: number;
  hero?: boolean;
}) {
  if (item.coverUrl) {
    return (
      <div
        className={`relative w-full overflow-hidden ${
          hero ? "h-full min-h-[260px]" : "aspect-[16/10]"
        }`}
      >
        <img
          src={item.coverUrl}
          alt={item.coverAlt}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const bg = FALLBACK_GRADIENTS[index % FALLBACK_GRADIENTS.length];

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden p-6 sm:p-8 ${
        hero ? "h-full min-h-[260px]" : "aspect-[16/10]"
      }`}
      style={{ background: bg }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(rgba(18, 38, 59, 0.2) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      <div className="relative">
        <CategoryPills categories={item.categories} variant="overlay" />
      </div>

      <div
        className="relative mt-auto rounded-xl border p-4 shadow-sm backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-0.5"
        style={{
          borderColor: "var(--line)",
          background: "color-mix(in srgb, var(--paper) 90%, white 10%)",
        }}
      >
        <div className="mb-2 flex items-center gap-1.5">
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: "var(--signal)", opacity: 0.75 }}
          />
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: "var(--blue)", opacity: 0.45 }}
          />
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: "var(--line)" }}
          />
        </div>
        <p
          className="line-clamp-2 text-sm font-medium leading-snug"
          style={{ color: "var(--ink)" }}
        >
          {item.title}
        </p>
        {item.dateLabel && (
          <p
            className="mt-1.5 text-[11px]"
            style={{ color: "var(--secondary)" }}
          >
            {item.dateLabel}
          </p>
        )}
      </div>
    </div>
  );
}

export function BlogGrid({ posts }: { posts: BlogCardItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const post of posts) {
      for (const cat of post.categories) {
        set.add(cat);
      }
    }
    return ["All", ...Array.from(set)];
  }, [posts]);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return posts;
    return posts.filter((post) => post.categories.includes(activeCategory));
  }, [activeCategory, posts]);

  if (posts.length === 0) {
    return (
      <div
        className="rounded-2xl border p-12 text-center space-y-3"
        style={{
          borderColor: "var(--line)",
          background: "color-mix(in srgb, var(--paper) 94%, var(--cream) 6%)",
        }}
      >
        <p className="text-lg font-medium" style={{ color: "var(--ink)" }}>
          No published posts yet.
        </p>
        <p className="text-sm" style={{ color: "var(--secondary)" }}>
          New guides and artist stories will appear here as soon as they are
          published.
        </p>
      </div>
    );
  }

  // Hero card: explicitly marked `featured` in Studio, else latest post.
  const heroPost = posts.find((post) => post.featured) ?? posts[0];

  return (
    <div className="space-y-16">
      {/* Hero section (no "Featured" label text) */}
      {heroPost && (
        <section aria-label="Highlighted blog post">
          <Link
            href={`/blog/${heroPost.slug}`}
            className="group grid grid-cols-1 overflow-hidden rounded-3xl border no-underline transition-all duration-300 hover:-translate-y-0.5 lg:grid-cols-12"
            style={{
              borderColor: "var(--line)",
              background:
                "color-mix(in srgb, var(--paper) 94%, var(--cream) 6%)",
            }}
          >
            <div className="flex flex-col justify-between gap-6 p-8 sm:p-10 lg:col-span-6 lg:p-12">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <CategoryPills categories={heroPost.categories} />
                  {heroPost.dateLabel && (
                    <span
                      className="text-xs"
                      style={{ color: "var(--secondary)", opacity: 0.85 }}
                    >
                      {heroPost.dateLabel}
                    </span>
                  )}
                </div>

                <h2
                  className="text-[clamp(1.75rem,2.8vw,2.45rem)] font-medium leading-[1.12] tracking-[-0.025em] group-hover:underline"
                  style={{
                    fontFamily: "var(--font-sans)",
                    color: "var(--ink)",
                  }}
                >
                  {heroPost.title}
                </h2>

                {heroPost.excerpt && (
                  <p
                    className="text-[1.02rem] leading-[1.64]"
                    style={{ color: "var(--secondary)" }}
                  >
                    {heroPost.excerpt}
                  </p>
                )}
              </div>

              <div
                className="flex items-center justify-between gap-4 border-t pt-5 text-sm"
                style={{ borderColor: "var(--line)" }}
              >
                <span style={{ color: "var(--secondary)" }}>
                  {heroPost.authorName}
                </span>
                <span
                  className="inline-flex items-center gap-1.5 font-medium transition-transform duration-200 group-hover:translate-x-0.5"
                  style={{ color: "var(--blue)" }}
                >
                  Read article <span aria-hidden="true">→</span>
                </span>
              </div>
            </div>

            <div
              className="border-t lg:col-span-6 lg:border-l lg:border-t-0"
              style={{ borderColor: "var(--line)" }}
            >
              <CardVisual item={heroPost} index={0} hero />
            </div>
          </Link>
        </section>
      )}

      {/* Separate "All" section showing all blog posts */}
      <section
        aria-label="All blog posts"
        className="space-y-8 border-t pt-12"
        style={{ borderColor: "var(--line)" }}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2
            className="text-2xl font-medium tracking-[-0.025em]"
            style={{
              fontFamily: "var(--font-sans)",
              color: "var(--ink)",
            }}
          >
            All
          </h2>

          {categories.length > 1 && (
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter blog posts by category"
            >
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className="rounded-full border px-4 py-1.5 text-xs font-medium tracking-[0.04em] transition-all"
                    style={{
                      borderColor: active ? "var(--blue)" : "var(--line)",
                      background: active ? "var(--blue)" : "transparent",
                      color: active ? "#fdfbf5" : "var(--secondary)",
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post, idx) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border no-underline transition-all duration-300 hover:-translate-y-0.5"
              style={{
                borderColor: "var(--line)",
                background:
                  "color-mix(in srgb, var(--paper) 94%, var(--cream) 6%)",
              }}
            >
              <div
                className="border-b"
                style={{ borderColor: "var(--line)" }}
              >
                <CardVisual item={post} index={idx} />
              </div>

              <article className="flex flex-1 flex-col gap-3 p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <CategoryPills categories={post.categories} />
                  {post.dateLabel && (
                    <span
                      className="text-[11px] shrink-0 pt-0.5"
                      style={{ color: "var(--secondary)", opacity: 0.78 }}
                    >
                      {post.dateLabel}
                    </span>
                  )}
                </div>

                <h3
                  className="text-[1.28rem] font-medium leading-[1.24] tracking-[-0.02em] group-hover:underline"
                  style={{
                    fontFamily: "var(--font-sans)",
                    color: "var(--ink)",
                  }}
                >
                  {post.title}
                </h3>

                {post.excerpt && (
                  <p
                    className="line-clamp-3 flex-1 text-[0.94rem] leading-[1.58]"
                    style={{ color: "var(--secondary)" }}
                  >
                    {post.excerpt}
                  </p>
                )}

                <div
                  className="mt-2 flex items-center justify-between gap-3 border-t pt-4 text-xs"
                  style={{
                    borderColor: "var(--line)",
                    color: "var(--secondary)",
                  }}
                >
                  <span>{post.authorName}</span>
                  <span
                    className="font-medium transition-transform duration-200 group-hover:translate-x-0.5"
                    style={{ color: "var(--blue)" }}
                  >
                    Read →
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
