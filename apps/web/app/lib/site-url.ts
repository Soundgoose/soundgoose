export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_ENV === "preview") {
    return "https://staging.soundgoose.com";
  }
  return "https://soundgoose.com";
}

export function isProductionSite(): boolean {
  if (process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true") return true;
  if (process.env.NEXT_PUBLIC_ALLOW_INDEXING === "false") return false;
  return process.env.VERCEL_ENV === "production";
}
