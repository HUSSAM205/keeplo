import { absoluteUrl, siteConfig } from "@/config/site";
import { contact, socialLinks } from "@/content/contact";
import type { BlogPost } from "@/content/blog";
import type { FaqItem } from "@/content/keeplo-ring-faq";

/*
 * schema.org structured data (JSON-LD), rendered with <JsonLd>.
 * Every value comes from existing approved content or config; nothing here
 * is written for SEO alone. Validate changes with Google's Rich Results Test.
 */

type Thing = Record<string, unknown>;

const organizationId = absoluteUrl("/#organization");
const websiteId = absoluteUrl("/#website");

/** The company: name, contact channels and official social profiles. */
export function organizationSchema(): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.name,
    alternateName: "كيبلو",
    url: absoluteUrl("/"),
    email: contact.email,
    // Square K mark on navy (generated from the official logo, see scripts/generate-brand-assets.mjs).
    logo: absoluteUrl("/brand/keeplo-logo-512.png"),
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: contact.phoneHref,
        email: contact.email,
        contactType: "customer service",
        availableLanguage: ["ar"],
      },
    ],
    sameAs: socialLinks.map((link) => link.href),
  };
}

/** The website itself, published by the organization. */
export function websiteSchema(): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: siteConfig.name,
    url: absoluteUrl("/"),
    inLanguage: siteConfig.language,
    publisher: { "@id": organizationId },
  };
}

export type Crumb = { name: string; path: string };

/** Breadcrumb trail, from the home page to the current page. */
export function breadcrumbSchema(crumbs: Crumb[]): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

/** A blog article. Only for posts with approved content (not placeholders). */
export function blogPostingSchema(post: BlogPost, path: string): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    inLanguage: siteConfig.language,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    ...(post.publishedAt && { datePublished: post.publishedAt }),
    ...(post.image && { image: absoluteUrl(post.image.src) }),
    articleSection: post.category,
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
  };
}

/** FAQ: only questions that have a written answer, exactly as shown on the page. */
export function faqSchema(items: FaqItem[]): Thing | null {
  const answered = items.filter((item): item is FaqItem & { answer: string } => item.answer !== null);
  if (answered.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: answered.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
