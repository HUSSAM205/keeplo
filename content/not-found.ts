import { routes, type NavLink } from "./navigation";

/**
 * 404 page copy. APPROVED by the client 2026-11-19, NOT IN FIGMA: there
 * is no 404 frame, so the page is built from the site's own pieces (navbar,
 * grid background, display type, buttons, footer).
 */
export const notFoundContent = {
  /** <title> (the page is never indexed). */
  title: "الصفحة غير موجودة",
  code: "404",
  heading: "الصفحة غير موجودة",
  text: "الرابط غير صحيح أو الصفحة لم تعد متاحة. تقدر ترجع للرئيسية أو تتواصل معنا.",
  primary: { label: "العودة إلى الرئيسية", href: routes.home } satisfies NavLink,
  secondary: { label: "تواصل معنا", href: routes.contact } satisfies NavLink,
} as const;
