/**
 * Site navigation: labels and destinations for the navbar (desktop and mobile).
 * Copy comes from the Figma "Navbar" component (Guest state).
 *
 * Destinations approved by the client. At launch "حلولنا" only lists
 * Keeplo Ring; when more products exist, point `solutionsHref` to "/solutions".
 */

export type NavLink = {
  label: string;
  href: string;
};

export type NavDropdownItem = NavLink & {
  /** English product name, rendered left-to-right. */
  description: string;
};

export type NavItem =
  | ({ type: "link" } & NavLink)
  | {
      type: "dropdown";
      label: string;
      /** Where the entry goes when shown as a plain link (mobile menu). */
      href: string;
      items: NavDropdownItem[];
    };

export const routes = {
  home: "/",
  about: "/about",
  solutions: "/solutions",
  keeploRing: "/solutions/keeplo-ring",
  /** "جرّب بنفسك" live demo (the demo itself is embedded later). */
  keeploRingTry: "/solutions/keeplo-ring/try",
  /** Paid-ads version of the Keeplo Ring page (noindex, not in the sitemap). */
  keeploRingAds: "/keeplo-ring",
  keeploLine: "/solutions/keeplo-line",
  blog: "/blog",
  contact: "/contact",
  bookMeeting: "/book-a-meeting",
  /* Auth screens (noindex, not in the sitemap). Paths approved by the client, 2026-11-19. */
  login: "/login",
  /** Plan sign-up (client decision, 2026-11-17); accepts ?plan=<id> from the pricing cards. */
  signup: "/portal/signup",
  verifyAccount: "/portal/verify",
  forgotPassword: "/forgot-password",
  resetCode: "/forgot-password/code",
  resetPassword: "/reset-password",
  passwordChanged: "/reset-password/done",
  /* Account portal (noindex, not in the sitemap). Paths approved by the client, 2026-11-19. */
  portal: "/portal",
  portalSubscriptions: "/portal/subscriptions",
  portalBilling: "/portal/billing",
  portalSettings: "/portal/settings",
  portalSupport: "/portal/support",
  privacy: "/privacy",
  terms: "/terms",
  subscriptionPolicy: "/subscription-policy",
} as const;

/** /portal/subscriptions/[id] */
export function portalSubscriptionPath(id: string): `/${string}` {
  return `${routes.portalSubscriptions}/${encodeURIComponent(id)}`;
}

/** /portal/subscriptions/[id]/renew */
export function portalRenewPath(id: string): `/${string}` {
  return `${portalSubscriptionPath(id)}/renew`;
}

/** "اكتشف حلولنا" buttons and the solutions menu lead here. */
export const solutionsHref = routes.keeploRing;

/** In reading order (right to left). */
export const navItems: NavItem[] = [
  { type: "link", label: "الرئيسية", href: routes.home },
  { type: "link", label: "من نحن", href: routes.about },
  {
    type: "dropdown",
    label: "حلولنا",
    href: solutionsHref,
    items: [
      {
        label: "Keeplo Ring",
        description: "انتظار واستلام أسهل للمطاعم والكوفيهات",
        href: routes.keeploRing,
      },
    ],
  },
  { type: "link", label: "المدونة", href: routes.blog },
  { type: "link", label: "تواصل معنا", href: routes.contact },
];

export const navActions = {
  bookMeeting: { label: "احجز اجتماعًا", href: routes.bookMeeting },
  login: { label: "تسجيل الدخول", href: routes.login },
} satisfies Record<string, NavLink>;

/**
 * Account portal sections, in reading order. Shared by the portal tabs and
 * the navbar account menu (Figma "Portal header" 266:17923 and "Navbar"
 * Account=Menu open 266:16183).
 */
export const portalSections: NavLink[] = [
  { label: "نظرة عامة", href: routes.portal },
  { label: "اشتراكاتي", href: routes.portalSubscriptions },
  { label: "الفواتير والمدفوعات", href: routes.portalBilling },
  { label: "إعدادات الحساب", href: routes.portalSettings },
  { label: "الدعم", href: routes.portalSupport },
];

/** Signed-in navbar (Figma "Navbar" Account=Signed in / Menu open, "Navbar/Signed in/Open/Mobile" 342:17681). */
export const navAccount = {
  trigger: "حسابي",
  signOut: "تسجيل الخروج",
} as const;

/** Accessible labels for controls that have no visible text in the design. */
export const navA11y = {
  skipLink: "انتقل إلى المحتوى الرئيسي",
  mainNav: "القائمة الرئيسية",
  home: "كيبلو، الصفحة الرئيسية",
  openMenu: "فتح القائمة",
  closeMenu: "إغلاق القائمة",
  accountMenu: "قائمة الحساب",
} as const;
