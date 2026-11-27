/**
 * Policy pages (/privacy, /terms, /subscription-policy). There is no Figma
 * design or approved text for them yet: the layout was approved by the client
 * on 2026-11-20 and the legal text will be supplied by the client. Until then
 * each page shows one clearly marked placeholder block.
 *
 * To publish the real text, replace a page's `body` with its blocks, in
 * reading order. Headings split the text into sections; `heading` is an H2
 * and `subheading` an H3 under it. Titles are the footer labels (Figma).
 * Never write or reword legal text here without the client's approval.
 */
import { routes } from "./navigation";

export type PolicyBlock =
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  /** Marked placeholder shown until the approved text arrives. Remove it then. */
  | { type: "placeholder"; text: string };

export type PolicyPageContent = {
  path: (typeof routes)[keyof typeof routes];
  /** H1 and page title. */
  title: string;
  /** Meta description. Left out until approved; the site description is used meanwhile. */
  description?: string;
  body: PolicyBlock[];
};

const placeholder = (title: string): PolicyBlock => ({
  type: "placeholder",
  text: `محتوى مؤقت: سيُضاف هنا النص المعتمد لـ«${title}».`,
});

const page = (path: PolicyPageContent["path"], title: string): PolicyPageContent => ({
  path,
  title,
  body: [placeholder(title)],
});

export const privacyPolicy = page(routes.privacy, "سياسة الخصوصية");
export const termsAndConditions = page(routes.terms, "الشروط والأحكام");
export const subscriptionPolicy = page(routes.subscriptionPolicy, "سياسات الاشتراك والإلغاء والاسترداد");
