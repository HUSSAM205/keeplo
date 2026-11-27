/** Footer copy (Figma "05 Footer", desktop 221:19396, mobile 221:19732). */
import { navItems, routes, type NavLink } from "./navigation";

export const footerContent = {
  description: "نفهم رحلة عميلك، ونبني حلول تحافظ عليه وتخليه يرجع لك.",
  menu: {
    heading: "القائمة",
    /** Same pages as the navbar. */
    links: navItems.map((item) => ({ label: item.label, href: item.href })) satisfies NavLink[],
  },
  policies: {
    heading: "السياسات",
    links: [
      { label: "سياسة الخصوصية", href: routes.privacy },
      { label: "الشروط والأحكام", href: routes.terms },
      { label: "سياسات الاشتراك والإلغاء والاسترداد", href: routes.subscriptionPolicy },
    ] satisfies NavLink[],
  },
  contactHeading: "تواصل معنا",
  /** Update the year each January (kept static so the page stays fully prerendered). */
  copyright: "جميع الحقوق محفوظة © 2026 Keeplo",
  socialHeading: "حسابات كيبلو",
  homeLabel: "كيبلو، الصفحة الرئيسية",
};
