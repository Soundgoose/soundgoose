import { MetadataRoute } from "next";
import { getSiteUrl, isProductionSite } from "./lib/site-url";

export default function robots(): MetadataRoute.Robots {
  if (!isProductionSite()) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
