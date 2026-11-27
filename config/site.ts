/**
 * Site-wide SEO settings. Fill in the TODOs with approved content only;
 * nothing here should be invented.
 *
 * Environment variables (see .env.example):
 *   SITE_URL        Final public origin, e.g. "https://<domain>". Used for
 *                   canonical URLs, Open Graph URLs and the sitemap.
 *   SITE_INDEXABLE  "true" to let search engines index the site. Anything
 *                   else (or a missing SITE_URL) serves noindex and a
 *                   robots.txt that disallows crawling, so previews and
 *                   staging never get indexed.
 */

const DEV_FALLBACK_URL = "http://localhost:3000";

function readSiteUrl(): URL | null {
  const raw = process.env.SITE_URL?.trim();
  if (!raw) return null;
  try {
    return new URL(raw);
  } catch {
    throw new Error(`SITE_URL is not a valid absolute URL: "${raw}"`);
  }
}

const configuredUrl = readSiteUrl();

export const siteConfig = {
  /** Brand name, used as the default title and Open Graph site name. */
  name: "Keeplo",

  /** TODO: approved site-wide meta description (Arabic). Omitted from <head> until set. */
  description: undefined as string | undefined,

  /** Content language and Open Graph locale. */
  language: "ar",
  locale: "ar_SA",

  /** X/Twitter handle (confirmed: https://x.com/Keeplo_sa). */
  twitterHandle: "@Keeplo_sa" as string | undefined,

  /** Absolute site origin. Falls back to localhost when SITE_URL is not set. */
  url: configuredUrl ?? new URL(DEV_FALLBACK_URL),

  /** Whether search engines may index the site. */
  indexable: configuredUrl !== null && process.env.SITE_INDEXABLE === "true",
} as const;

/** Builds an absolute URL on the site origin from a path such as "/pricing". */
export function absoluteUrl(path: string): string {
  return new URL(path, siteConfig.url).toString();
}
