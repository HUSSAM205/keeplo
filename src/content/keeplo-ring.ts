/**
 * Keeplo Ring landing page copy, from the approved Figma frames ("Landing Page"
 * desktop 363:19050, "iPhone 13 & 14 - 3" mobile 334:25459). The ads version
 * ("Landing page ads" 381:19871) shares every section. Edit text here, not in
 * the components.
 */
import { navActions, routes, type NavLink } from "./navigation";
import { products } from "./products";
import type { StaticImageData } from "next/image";
import customerOrderPage from "@/assets/images/keeplo-ring-steps/customer-1-order-page.jpg";
import customerStatus from "@/assets/images/keeplo-ring-steps/customer-2-status.jpg";
import customerReady from "@/assets/images/keeplo-ring-steps/customer-3-ready.jpg";
import customerFeedback from "@/assets/images/keeplo-ring-steps/customer-4-feedback.jpg";
import businessReceipt from "@/assets/images/keeplo-ring-steps/business-1-receipt.jpg";
import businessOrders from "@/assets/images/keeplo-ring-steps/business-2-orders.jpg";
import businessReady from "@/assets/images/keeplo-ring-steps/business-3-ready.jpg";
import businessDisplay from "@/assets/images/keeplo-ring-steps/business-4-display.jpg";

/** In-page section anchors (ids), shared by the page nav and the sections. */
export const ringSectionIds = {
  hero: "ring-hero",
  howItWorks: "how-it-works",
  video: "video",
  forBusiness: "for-business",
  pricing: "pricing",
  faq: "faq",
} as const;

const anchor = (id: string) => `#${id}`;

export const ringMeta = {
  title: "Keeplo Ring",
  description:
    "بدون أجهزة انتظار أو نداء على الطلبات. مع كيبلو رينج، يوصل التنبيه مباشرة لجوال عميلك أول ما يجهز طلبه، ويستلمه بكل سهولة.",
};

/** English product name, always rendered left to right. */
export const ringProductName = "Keeplo Ring";

/* ----------------------------------------------------------------------------
 * 01 Hero
 * ------------------------------------------------------------------------- */

export type RingHeroContent = {
  headline: {
    /** First line, drawn with the Figma "Headline Vibrate" shake. */
    ring: string;
    rest: string;
  };
  description: string;
  primaryAction: NavLink;
  secondaryAction: NavLink;
  /** "Old way" chips under the crossed-out pager, in reading order (right to left). */
  oldWay: string[];
  /** Yellow band at the bottom of the hero: "Keeplo Ring بدّلها". */
  swapLabel: string;
};

export const ringHeroContent: RingHeroContent = {
  headline: {
    ring: "طلبك جاهز؟",
    rest: "جوال عميلك يناديه.",
  },
  description: ringMeta.description,
  primaryAction: { label: "جرّب بنفسك", href: routes.keeploRingTry },
  secondaryAction: { label: "استعرض الباقات", href: anchor(ringSectionIds.pricing) },
  oldWay: ["لا شحن", "لا تدوير", "لا أجهزة تنتظرها"],
  swapLabel: "بدّلها",
};

/* ----------------------------------------------------------------------------
 * 02 How it works (Figma "03 How It Works" 363:19133, mobile 335:26119)
 * ------------------------------------------------------------------------- */

/** Pre-recorded clip shown in the device for a step (muted, looping). */
export type RingStepVideo = {
  src: string;
  /** Still frame shown before the clip loads. */
  poster?: string;
};

export type RingHowItWorksStep = {
  title: string;
  description: string;
  /** Still screen of the step (client screenshot), shown when there is no clip. */
  image: StaticImageData | null;
  /** Pre-recorded clip; wins over `image`. With neither, a marked placeholder shows. */
  video: RingStepVideo | null;
};

export type RingHowItWorksTab = {
  id: "customer" | "business";
  label: string;
  /** Device the clips play in: a phone for the customer, a tablet for the business. */
  device: "phone" | "tablet";
  /** In order, 01 → 04. */
  steps: RingHowItWorksStep[];
};

export type RingHowItWorksContent = {
  eyebrow: string;
  heading: string;
  /** In reading order (right to left): customer first. */
  tabs: RingHowItWorksTab[];
  primaryAction: NavLink;
  secondaryAction: NavLink;
};

export const ringHowItWorksContent: RingHowItWorksContent = {
  eyebrow: "كيف يشتغل",
  heading: "بسيطة لعملائك, واضحة لفريقك.",
  tabs: [
    {
      id: "customer",
      label: "للعميل",
      device: "phone",
      steps: [
        { title: "بدون تطبيق ولا حساب", description: "يمسح الكود، وتفتح له صفحة طلبه على طول.", image: customerOrderPage, video: null },
        { title: "حالة طلبه على جواله", description: "يعرف وين وصل طلبه، ويضيف عليه بضغطة وهو ينتظر.", image: customerStatus, video: null },
        { title: "تنبيه أول ما يجهز", description: "ينبهه جواله، وما يحتاج تنادي اسمه.", image: customerReady, video: null },
        { title: "صوته يوصلك", description: "يعطيك رأيه بعد ما يستلم، في ثواني.", image: customerFeedback, video: null },
      ],
    },
    {
      id: "business",
      label: "للمنشأة",
      device: "tablet",
      steps: [
        { title: "الكود مع الفاتورة", description: "كل طلب يطلع له كود خاص، ينطبع مع الفاتورة.", image: businessReceipt, video: null },
        { title: "كل الطلبات قدامك", description: "شاشة وحدة فيها كل طلب وكم صار له.", image: businessOrders, video: null },
        { title: "ضغطة وحدة: جاهز", description: "فريقك يضغط جاهز، وجوال العميل يرن على طول.", image: businessReady, video: null },
        { title: "كاونتر أهدى", description: "أسئلة أقل، وزحمة أقل، وفريق مرتاح.", image: businessDisplay, video: null },
      ],
    },
  ],
  primaryAction: { label: "جرّب بنفسك", href: routes.keeploRingTry },
  secondaryAction: { label: "اشترك الآن", href: anchor(ringSectionIds.pricing) },
};

/** Labels for the device placeholder and controls with no visible text in the design. */
export const ringHowItWorksLabels = {
  /** Placeholder until the step's clip is recorded (not Figma copy). */
  videoPlaceholder: (step: string) => `[فيديو الخطوة ${step}]`,
  tabs: "خطوات Keeplo Ring",
  steps: "الخطوات",
} as const;

/** "01", "02", ... */
export const stepNumber = (index: number) => String(index + 1).padStart(2, "0");

/* ----------------------------------------------------------------------------
 * 03 Compare (Figma "Frame 76" 363:21723, mobile "03 Compare · Mobile" 338:14104)
 * ------------------------------------------------------------------------- */

export type RingReceipt = {
  title: string;
  /** In order, top to bottom: what is compared, and its "price". */
  rows: { item: string; value: string }[];
  totalLabel: string;
  totalValue: string;
  /** Small line under the barcode (Keeplo Ring receipt only). */
  footerNote?: string;
};

export type RingCompareContent = {
  eyebrow: string;
  headline: { firstLine: string; secondLine: string };
  subheading: string;
  /** The old way, shown first (right on desktop, top on mobile). */
  pager: RingReceipt;
  swapLabel: string;
  ring: RingReceipt;
  /** Scrolling band at the bottom of the section, in reading order. */
  marquee: string[];
};

export const ringCompareContent: RingCompareContent = {
  eyebrow: "قارن بنفسك",
  headline: { firstLine: "ليش تشيل هم جهاز،", secondLine: "وعميلك معه جواله؟" },
  subheading: "وش يتغيّر لما تستبدل البيجر بجوال عميلك؟",
  pager: {
    title: "جهاز النداء",
    rows: [
      { item: "جهاز ضاع مع عميل", value: "تشتري بداله" },
      { item: "شحن الأجهزة", value: "كل يوم" },
      { item: "جهاز طاح وانكسر", value: "تصلّحه" },
      { item: "أجهزة ما تكفي الزحمة", value: "العميل ينتظر" },
      { item: "كم باقي على طلبي؟", value: "ما يدري" },
    ],
    totalLabel: "المجموع",
    totalValue: "هم يومي",
  },
  swapLabel: "بدّلناه",
  ring: {
    title: ringProductName,
    rows: [
      { item: "الجهاز", value: "جوال العميل" },
      { item: "الشحن", value: "مشحون أصلًا" },
      { item: "الضياع والكسر", value: "ما فيه" },
      { item: "وقت الزحمة", value: "كل عميل معه جواله" },
      { item: "كم باقي على طلبي؟", value: "قدامه على الشاشة" },
    ],
    totalLabel: "المجموع",
    totalValue: "راحة بال",
    footerNote: "شكرًا لزيارتك",
  },
  marquee: ["للمطاعم والكوفيهات", "عميل يرجع لك", "فريق أريح", "زحمة أقل عند الكاونتر", "استلام أسهل", "انتظار أوضح"],
};

/* ----------------------------------------------------------------------------
 * 04 Product video (Figma "04 Product video" 363:22272, mobile 338:14638)
 * ------------------------------------------------------------------------- */

export type RingProductVideo = {
  /** Portrait (9:16) clip. */
  src: string;
  /** Still frame shown on the card before playing. */
  poster: string;
  /** Shown on the card, e.g. "1:30". */
  duration: string;
};

export type RingVideoContent = {
  eyebrow: string;
  /** "شوف Keeplo Ring" / "على أرض الواقع."; the product name is rendered left to right. */
  headline: { before: string; product: string; secondLine: string };
  description: string;
  primaryAction: NavLink;
  secondaryAction: NavLink;
  /** Not recorded yet: null shows the Figma placeholders on the card. */
  video: RingProductVideo | null;
};

export const ringVideoContent: RingVideoContent = {
  eyebrow: "من الواقع",
  headline: { before: "شوف", product: ringProductName, secondLine: "على أرض الواقع." },
  description:
    "شوف كيف يغيّر Keeplo Ring تجربة انتظار الطلبات من أول لحظة. من تسجيل الطلب وربطه بجوال العميل، إلى متابعة حالته واستلام تنبيه فور ما يكون جاهز، بدون أجهزة نداء تقليدية أو انتظار عند الكاونتر.",
  primaryAction: { label: "جرّب بنفسك", href: routes.keeploRingTry },
  secondaryAction: { label: "استعرض الباقات", href: anchor(ringSectionIds.pricing) },
  video: {
    src: "/videos/keeplo-ring-demo.mp4",
    poster: "/images/keeplo-ring-demo-poster.jpg",
    duration: "0:25",
  },
};

/** Figma placeholders on the video card, and labels with no visible text in the design. */
export const ringVideoLabels = {
  durationPlaceholder: "[المدة]",
  posterPlaceholder: "[لقطة من الفيديو]",
  play: "تشغيل فيديو Keeplo Ring",
  comingSoon: "فيديو Keeplo Ring، يُضاف لاحقًا",
} as const;

/* ----------------------------------------------------------------------------
 * 05 For business (Figma "05 For business (what we offer)" 363:19504, mobile 338:14770)
 * ------------------------------------------------------------------------- */

export type RingOfferIcon = "orderBoard" | "pagerSwap" | "monthlyReport" | "askNumbers" | "returning" | "upsell";

export type RingOfferTile = {
  tag: string;
  title: string;
  description: string;
  icon: RingOfferIcon;
  /** Figma "Style=Gold": the highlighted tile. */
  gold?: boolean;
};

export type RingForBusinessContent = {
  eyebrow: string;
  /** "وش يقدّم Keeplo Ring" / "لمنشأتك؟"; the product name is rendered left to right. */
  headline: { before: string; product: string; secondLine: string };
  /** The wide navy tile, with the "جاهز" → phone notification vignette. */
  feature: {
    tag: string;
    title: string;
    description: string;
    staffButton: string;
    notificationTitle: string;
    notificationText: string;
  };
  /** In reading order (right to left, then down): first row after the feature tile, then the second row. */
  tiles: RingOfferTile[];
  primaryAction: NavLink;
  secondaryAction: NavLink;
  faqLink: NavLink;
};

export const ringForBusinessContent: RingForBusinessContent = {
  eyebrow: "للمنشأة",
  headline: { before: "وش يقدّم", product: ringProductName, secondLine: "لمنشأتك؟" },
  feature: {
    tag: "تشغيل",
    title: "ضغطة وحدة: جاهز",
    description: "موظفك يضغط، والعميل يوصله التنبيه. ما يحتاج تدريب.",
    staffButton: "جاهز",
    notificationTitle: "طلبك #118 جاهز",
    notificationText: "تعال استلمه من الكاونتر",
  },
  tiles: [
    { tag: "تشغيل", title: "بدون أجهزة", description: "لا شحن، ولا ضياع، ولا توزيع وجمع.", icon: "pagerSwap" },
    { tag: "تشغيل", title: "لوحة طلباتك", description: "تتابع حالة كل طلب في فرعك لحظة بلحظة.", icon: "orderBoard" },
    { tag: "مبيعات", title: "مبيعات أكثر وقت الانتظار", description: "عروض تزيد قيمة الطلب وعميلك ينتظر.", icon: "upsell", gold: true },
    { tag: "مبيعات", title: "عملاء رجعوا لك", description: "تعرف تقريبًا كم عميل زارك الشهر الماضي ورجع لك.", icon: "returning" },
    { tag: "أرقام", title: "اسأل عن أرقامك", description: "تسأل عن أداء فرعك، ويجيك الجواب على طول.", icon: "askNumbers" },
    { tag: "أرقام", title: "تقرير شهري يوصلك", description: "ملخص أداءك، ووش تقدر تحسّن الشهر الجاي.", icon: "monthlyReport" },
  ],
  // "فعّل" goes to pricing like "اشترك الآن" (client decision, 2026-11-17).
  primaryAction: { label: "فعّل Keeplo Ring لمنشأتك", href: anchor(ringSectionIds.pricing) },
  secondaryAction: { label: "احجز اجتماع", href: routes.bookMeeting },
  faqLink: { label: "عندك سؤال ثاني؟ شوف الأسئلة الشائعة", href: anchor(ringSectionIds.faq) },
};

/* ----------------------------------------------------------------------------
 * 06 Getting started (Figma "06 Getting Started" 363:22161, mobile 338:15731)
 * ------------------------------------------------------------------------- */

export type RingJourneyStep = { title: string; description: string };

export type RingJourneyPhase = {
  label: string;
  /** In order. */
  steps: RingJourneyStep[];
};

export type RingGettingStartedContent = {
  eyebrow: string;
  headline: { firstLine: string; secondLine: string };
  description: string;
  /** In order: الاعداد (steps 1–2), الدفع (3), التشغيل (4–5). */
  phases: RingJourneyPhase[];
  primaryAction: NavLink;
  secondaryAction: NavLink;
  /** Seconds each step stays highlighted on desktop (client: 3, Figma note: 5). */
  stepSeconds: number;
};

export const ringGettingStartedContent: RingGettingStartedContent = {
  eyebrow: "كيف تبدأ",
  headline: { firstLine: "من اختيار الباقة،", secondLine: "لين أول طلب يرن." },
  description: "خمس خطوات واضحة. أغلبها عليك بضغطة، والإعداد علينا. وتقدر تتابع وين وصلت من حسابك.",
  phases: [
    {
      label: "الاعداد",
      steps: [
        { title: "اختر الباقة", description: "قارن الباقات واختر اللي يناسب حجم منشأتك وعدد طلباتك." },
        { title: "سجّل دخولك", description: "أنشئ حساب منشأتك أو ادخل عليه، والباقة اللي اخترتها تنتظرك بعد الدخول." },
      ],
    },
    {
      label: "الدفع",
      steps: [{ title: "أكمل الدفع", description: "ادفع بالطريقة اللي تناسبك، وتوصلك فاتورتك في حسابك." }],
    },
    {
      label: "التشغيل",
      steps: [
        { title: "نجهّز منشأتك", description: "نضبط الكود وصفحة الطلب باسم منشأتك وشعارها، ونعلّم فريقك يضغط «جاهز»." },
        { title: "أول طلب يرن", description: "فريقك يبدأ يستقبل الطلبات، وعميلك يعرف متى طلبه جاهز بدون أجهزة انتظار." },
      ],
    },
  ],
  // "ابدأ الآن" starts at step 1, choosing a plan: the pricing section.
  primaryAction: { label: "ابدأ الآن", href: anchor(ringSectionIds.pricing) },
  secondaryAction: { label: "احجز اجتماعًا", href: routes.bookMeeting },
  stepSeconds: 3,
};

/* ----------------------------------------------------------------------------
 * 08 Product promo (Figma "08 Product promo" 363:19744, mobile 338:16484)
 * ------------------------------------------------------------------------- */

export type PromoBandContent = {
  tag: string;
  title: string;
  description: string;
  primaryAction: NavLink;
  secondaryAction: NavLink;
  /** Product image; null shows the Figma placeholder (`imagePlaceholder`). */
  image: { src: string; alt: string } | null;
  imagePlaceholder: string;
};

export const ringPromoContent: PromoBandContent = {
  tag: ringProductName,
  title: "خلّ انتظار عملائك أريح.",
  description: "حل للمطاعم والكوفيهات يخلّي انتظار الطلب واستلامه أوضح لعميلك، وأخف على فريقك.",
  primaryAction: { label: "استعرض الباقات", href: anchor(ringSectionIds.pricing) },
  secondaryAction: { label: "تواصل معنا", href: routes.contact },
  // Same client mockup as the Keeplo Ring product card.
  image: products.find((product) => product.slug === "keeplo-ring")?.visual ?? null,
  imagePlaceholder: "عرض بصري للمنتج (يُحدد لاحقًا)",
};

/* ----------------------------------------------------------------------------
 * Page nav (desktop pill "Ring / Page nav", mobile "Ring / Mobile bottom bar")
 * ------------------------------------------------------------------------- */

export type RingPageNavItem = NavLink & { sectionId: string };

/** In reading order (right to left). */
export const ringPageNavItems: RingPageNavItem[] = [
  { label: "كيف يشتغل", sectionId: ringSectionIds.howItWorks, href: anchor(ringSectionIds.howItWorks) },
  { label: "للمنشأة", sectionId: ringSectionIds.forBusiness, href: anchor(ringSectionIds.forBusiness) },
  { label: "الباقات", sectionId: ringSectionIds.pricing, href: anchor(ringSectionIds.pricing) },
  { label: "الأسئلة", sectionId: ringSectionIds.faq, href: anchor(ringSectionIds.faq) },
];

/** "اشترك الآن" goes to the pricing section (client decision, 2026-11-17). */
export const ringSubscribeAction: NavLink = { label: "اشترك الآن", href: anchor(ringSectionIds.pricing) };

/** Accessible labels for controls that have no visible text in the design. */
export const ringA11y = {
  pageNav: "أقسام صفحة Keeplo Ring",
  backToTop: "Keeplo Ring، العودة إلى أعلى الصفحة",
  pauseSteps: "إيقاف التنقل التلقائي بين الخطوات",
  playSteps: "تشغيل التنقل التلقائي بين الخطوات",
  pauseMarquee: "إيقاف الشريط المتحرك",
  playMarquee: "تشغيل الشريط المتحرك",
} as const;

/**
 * Ring footer (Figma "09 Footer · Keeplo Ring" 363:19756, mobile 338:16502).
 * Policies, contact details and social accounts are shared with the site
 * footer (src/content/footer.ts, src/content/contact.ts). The Figma address
 * row is hidden, so it is not shown.
 */
/** Id of the Ring footer; the desktop page nav hides while it is on screen. */
export const ringFooterId = "ring-footer";

export const ringFooterContent = {
  description: "بديل رقمي لأجهزة النداء في المطاعم والكوفيهات. منتج من Keeplo.",
  productLinks: {
    heading: ringProductName,
    links: [
      { label: "كيف يشتغل", href: anchor(ringSectionIds.howItWorks) },
      { label: "شوفه بالفيديو", href: anchor(ringSectionIds.video) },
      { label: "للمنشأة", href: anchor(ringSectionIds.forBusiness) },
      { label: "الباقات", href: anchor(ringSectionIds.pricing) },
      { label: "الأسئلة الشائعة", href: anchor(ringSectionIds.faq) },
    ] satisfies NavLink[],
  },
  backToTopLabel: "Keeplo Ring، أعلى الصفحة",
};

/**
 * Header of the ads version (/keeplo-ring; Figma "Landing page ads" 381:19871
 * navbar, mobile menu 342:17591). Replaces the site navbar and the Ring page
 * nav. The mobile menu uses the Ring logo and adds تسجيل الدخول (client
 * decision, 2026-11-17).
 */
export const ringAdsHeaderContent = {
  /** Desktop bar links (Figma: كيف يشتغل, للمنشأة, الباقات, الأسئلة). */
  links: ringPageNavItems,
  /** Mobile menu links (Figma: the five page sections). */
  menuLinks: ringFooterContent.productLinks.links,
  subscribe: ringSubscribeAction,
  login: navActions.login,
  a11y: {
    nav: "أقسام صفحة Keeplo Ring",
    top: "Keeplo Ring، أعلى الصفحة",
  },
};
