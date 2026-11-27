import type { MetadataRoute } from "next";
import { absoluteUrl, siteConfig } from "@/config/site";

/** robots.txt: open to crawlers only when the site is configured as indexable. */
export default function robots(): MetadataRoute.Robots {
  if (!siteConfig.indexable) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
