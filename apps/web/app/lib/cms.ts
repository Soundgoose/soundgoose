export interface CmsMedia {
  id: number | string;
  url?: string | null;
  alt?: string | null;
  width?: number | null;
  height?: number | null;
  mimeType?: string | null;
  filename?: string | null;
}

export interface CmsAuthor {
  id: number | string;
  name: string;
  slug?: string | null;
  bio?: string | null;
  image?: CmsMedia | number | string | null;
}

export interface CmsCategory {
  id: number | string;
  title: string;
  slug?: string | null;
  description?: string | null;
}

export interface LexicalNode {
  type?: string;
  tag?: string;
  text?: string;
  format?: number | string;
  listType?: "bullet" | "number" | "check" | string;
  url?: string;
  newTab?: boolean;
  value?: CmsMedia | Record<string, unknown> | null;
  relationTo?: string;
  fields?: {
    url?: string;
    newTab?: boolean;
    linkType?: string;
    [key: string]: unknown;
  };
  children?: LexicalNode[];
  [key: string]: unknown;
}

export interface LexicalContent {
  root?: {
    children?: LexicalNode[];
    [key: string]: unknown;
  };
  [key: string]: unknown;
}

export interface CmsPost {
  id: number | string;
  title: string;
  slug: string;
  excerpt?: string | null;
  featured?: boolean | null;
  coverImage?: CmsMedia | number | string | null;
  body?: LexicalContent | null;
  author?: CmsAuthor | number | string | null;
  categories?: Array<CmsCategory | number | string> | null;
  publishedAt: string;
  updatedAt?: string;
  createdAt?: string;
  _status?: string;
  seo?: {
    metaTitle?: string | null;
    metaDescription?: string | null;
    canonicalUrl?: string | null;
  } | null;
}

export interface CmsNewsletterQuickBite {
  id?: string | null;
  title: string;
  testedObservation: string;
  recommendation: string;
  link?: string | null;
}

export interface CmsNewsletterTldrItem {
  id?: string | null;
  point: string;
}

export interface CmsNewsletter {
  id: number | string;
  issueNumber: number;
  title: string;
  slug: string;
  coverImage?: CmsMedia | number | string | null;
  tldr?: CmsNewsletterTldrItem[] | null;
  personalizedIntro?: string | null;
  fullBody?: LexicalContent | null;
  quickBites?: CmsNewsletterQuickBite[] | null;
  actionableNextStep?: string | null;
  canonicalCtaLabel?: string | null;
  canonicalCtaUrl?: string | null;
  emailSubject?: string | null;
  emailExcerpt?: string | null;
  metaDescription?: string | null;
  author?: CmsAuthor | number | string | null;
  publishedAt: string;
  updatedAt?: string;
  createdAt?: string;
  broadcastStatus?: string | null;
  _status?: string;
}

interface PayloadListResponse<T> {
  docs?: T[];
  totalDocs?: number;
}

export function getCmsBaseUrl(): string | null {
  const raw =
    process.env.CMS_API_URL?.trim() || process.env.STUDIO_API_URL?.trim();
  if (!raw) return null;
  return raw.replace(/\/+$/, "");
}

export function resolveCmsMediaUrl(
  media?: CmsMedia | number | string | null,
): string | null {
  if (!media || typeof media !== "object" || !media.url) return null;
  if (/^https?:\/\//i.test(media.url)) return media.url;
  const baseUrl = getCmsBaseUrl();
  if (!baseUrl) return media.url;
  return `${baseUrl}${media.url.startsWith("/") ? "" : "/"}${media.url}`;
}

async function fetchCms<T>(path: string): Promise<T | null> {
  const baseUrl = getCmsBaseUrl();
  if (!baseUrl) return null;

  const isDev = process.env.NODE_ENV === "development";
  const url = `${baseUrl}${path}`;

  try {
    const res = await fetch(url, {
      ...(isDev ? { cache: "no-store" } : { next: { revalidate: 60 } }),
      headers: {
        Accept: "application/json",
      },
    });

    if (!res.ok) {
      console.warn(`[CMS] Request failed (${res.status}) for ${url}`);
      return null;
    }

    return (await res.json()) as T;
  } catch (err) {
    console.warn(`[CMS] Could not reach ${url}:`, err);
    return null;
  }
}

export async function getPosts(): Promise<CmsPost[]> {
  const data = await fetchCms<PayloadListResponse<CmsPost>>(
    "/api/posts?where[_status][equals]=published&sort=-publishedAt&depth=2&limit=100",
  );
  return data?.docs ?? [];
}

export async function getPostBySlug(slug: string): Promise<CmsPost | null> {
  const data = await fetchCms<PayloadListResponse<CmsPost>>(
    `/api/posts?where[slug][equals]=${encodeURIComponent(slug)}&where[_status][equals]=published&depth=2&limit=1`,
  );
  return data?.docs?.[0] ?? null;
}

export async function getNewsletters(): Promise<CmsNewsletter[]> {
  const data = await fetchCms<PayloadListResponse<CmsNewsletter>>(
    "/api/newsletters?where[_status][equals]=published&sort=-publishedAt&depth=2&limit=100",
  );
  return data?.docs ?? [];
}

export async function getNewsletterBySlug(
  slug: string,
): Promise<CmsNewsletter | null> {
  const data = await fetchCms<PayloadListResponse<CmsNewsletter>>(
    `/api/newsletters?where[slug][equals]=${encodeURIComponent(slug)}&where[_status][equals]=published&depth=2&limit=1`,
  );
  return data?.docs?.[0] ?? null;
}

export function formatPublishDate(dateIso?: string | null): string {
  if (!dateIso) return "";
  const date = new Date(dateIso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

export function getAuthorName(
  author?: CmsAuthor | number | string | null,
): string | null {
  if (!author || typeof author !== "object") return null;
  return author.name || null;
}

export function getCategoryTitles(
  categories?: Array<CmsCategory | number | string> | null,
): string[] {
  if (!Array.isArray(categories)) return [];
  return categories
    .filter(
      (cat): cat is CmsCategory =>
        Boolean(cat) && typeof cat === "object" && "title" in cat,
    )
    .map((cat) => cat.title)
    .filter(Boolean);
}
