import type { MetadataRoute } from "next";
import { blogPath, blogPosts } from "@/content/blog";

/**
 * Public, indexable pages. sitemap.xml is generated from this list, so add
 * each page here when it is built. Leave optional fields out unless the
 * value is known; nothing here should be guessed.
 */
export type SiteRoute = {
  /** Path from the site root, e.g. "/" or "/pricing". */
  path: "/" | `/${string}`;
  /** Date of the last real content change (ISO format, e.g. "2026-11-15"). */
  lastModified?: string;
  changeFrequency?: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority?: number;
};

export const siteRoutes: SiteRoute[] = [
  { path: "/" },
  { path: "/about" },
  { path: "/solutions" },
  { path: "/solutions/keeplo-ring" },
  { path: "/solutions/keeplo-ring/try" },
  { path: "/blog" },
  { path: "/contact" },
  { path: "/book-a-meeting" },
  { path: "/privacy" },
  { path: "/terms" },
  { path: "/subscription-policy" },
  // Placeholder posts stay out until their approved content is in.
  ...blogPosts
    .filter((post) => !post.placeholder)
    .map((post) => ({ path: blogPath(post), lastModified: post.publishedAt })),
];
