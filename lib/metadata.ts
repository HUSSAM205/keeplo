import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

/*
 * Next.js merges metadata from layouts and pages *shallowly*: a page that sets
 * `openGraph` replaces the layout's whole `openGraph` object. These helpers
 * always build complete objects so shared fields (site name, locale, ...)
 * are never lost.
 *
 * Share image: src/app/opengraph-image.png (see README "Brand assets"). Next.js
 * only attaches that file to routes that don't set their own `openGraph`, and
 * every page here does, so the helpers add it explicitly as the default.
 * Pages can still pass a one-off `image`.
 */

/** Site-wide share image, served by Next.js from src/app/opengraph-image.png. */
const defaultShareImage = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  // Same text as src/app/opengraph-image.alt.txt.
  alt: "شعار Keeplo على خلفية كحلية مع عبارة Keep Customers Closer",
};

const robots: Metadata["robots"] = siteConfig.indexable
  ? { index: true, follow: true }
  : { index: false, follow: false };

const twitterSite = siteConfig.twitterHandle ? { site: siteConfig.twitterHandle } : {};

/** Site-wide defaults, exported from the root layout. */
export const rootMetadata: Metadata = {
  metadataBase: siteConfig.url,
  applicationName: siteConfig.name,
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  ...(siteConfig.description && { description: siteConfig.description }),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    url: "/",
    title: siteConfig.name,
    ...(siteConfig.description && { description: siteConfig.description }),
    images: [defaultShareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    ...(siteConfig.description && { description: siteConfig.description }),
    images: [defaultShareImage],
    ...twitterSite,
  },
  robots,
};

export type PageMetadataInput = {
  /** Path of the page from the site root, e.g. "/pricing". Becomes the canonical URL. */
  path: "/" | `/${string}`;
  /**
   * Page title. Rendered as "<title> | Keeplo". A title that already contains
   * the brand name (e.g. "Keeplo Ring") is used as is, so the brand isn't
   * repeated. Omit on the home page to use the site name.
   */
  title?: string;
  /** Approved page description. Falls back to the site description. */
  description?: string;
  /** Optional one-off share image (absolute or root-relative URL). */
  image?: { url: string; width: number; height: number; alt: string };
  /** Set to true for pages that must never be indexed (e.g. account pages). */
  noIndex?: boolean;
  /** Marks the page as an article for Open Graph (blog posts). */
  article?: { publishedTime?: string };
};

/** Metadata for a single page: title, description, canonical URL, Open Graph and X card. */
export function createPageMetadata({ path, title, description, image, noIndex, article }: PageMetadataInput): Metadata {
  const pageDescription = description ?? siteConfig.description;
  const hasBrand = title?.includes(siteConfig.name) ?? false;
  const shareTitle = !title ? siteConfig.name : hasBrand ? title : `${title} | ${siteConfig.name}`;

  return {
    ...(title && { title: hasBrand ? { absolute: title } : title }),
    ...(pageDescription && { description: pageDescription }),
    alternates: { canonical: path },
    openGraph: {
      ...(article
        ? { type: "article", ...(article.publishedTime && { publishedTime: article.publishedTime }) }
        : { type: "website" }),
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      url: path,
      title: shareTitle,
      ...(pageDescription && { description: pageDescription }),
      images: [image ?? defaultShareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      ...(pageDescription && { description: pageDescription }),
      images: [image ?? defaultShareImage],
      ...twitterSite,
    },
    robots: noIndex ? { index: false, follow: false } : robots,
  };
}
