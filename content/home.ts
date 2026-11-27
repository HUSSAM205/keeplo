/**
 * Homepage copy, taken from the approved Figma frames ("Keeplo Homepage",
 * Desktop and Mobile). Edit text here, not in the components.
 */
import { routes, solutionsHref, type NavLink } from "./navigation";
import type { CtaContent } from "./cta";

export type FeatureIcon = "operations" | "customer" | "waiting";

export type FeatureCard = {
  /** Label on the navy tab above the white panel. */
  eyebrow: string;
  title: string;
  description: string;
  icon: FeatureIcon;
};

export type HeroContent = {
  eyebrow: string;
  /**
   * Headline: the first line plays the "Closing Distance" animation, so it is
   * split around the kashida (tatweel) that shrinks away. `firstLine` is the
   * plain reading of that line, used by screen readers and search engines;
   * the split parts are only drawn (CSS), never part of the page text.
   */
  headline: {
    firstLine: string;
    closingStart: string;
    closingEnd: string;
    secondLine: string;
  };
  description: string;
  primaryAction: NavLink;
  secondaryAction: NavLink;
  featuresHeading: string;
  /** In reading order (right to left). */
  features: FeatureCard[];
};

export const heroContent: HeroContent = {
  eyebrow: "Keep Customers Closer",
  headline: {
    firstLine: "نقرّب المسافة",
    closingStart: "نـ",
    closingEnd: "ـقرّب المسـافة",
    secondLine: "بينك وبين عملائك",
  },
  description:
    "في كيبلو، نفهم رحلة عملائك، ونكتشف وين تبدأ التحديات اللي تأثر على تجربتهم. بعدها نطوّر حلول تقنية باستخدام الذكاء الاصطناعي والتقنيات الحديثة، تخلي كل خطوة أسهل، وكل تجربة أكثر سلاسة، وعلاقتك بعملائك أقوى.",
  primaryAction: { label: "اكتشف حلولنا", href: solutionsHref },
  secondaryAction: { label: "احجز اجتماعًا", href: routes.bookMeeting },
  featuresHeading: "الفرق اللي نصنعه",
  features: [
    {
      eyebrow: "تجربة أفضل",
      title: "انتظار أقل",
      description: "نقلل وقت الانتظار ونخلي الخدمة أسرع وأوضح للعميل.",
      icon: "waiting",
    },
    {
      eyebrow: "تجربة العميل",
      title: "تجربة تريح العميل",
      description: "تنبيه واضح واستلام أسهل بدون زحمة أو لخبطة.",
      icon: "customer",
    },
    {
      eyebrow: "كفاءة التشغيل",
      title: "خدمة أسهل",
      description: "ننظم الخدمات بطريقة تسهل على فريقك وتسرع خدمتك.",
      icon: "operations",
    },
  ],
};

/** Accessible labels for controls that have no visible text in the design. */
export const heroA11y = {
  carouselLabel: "الفرق اللي نصنعه",
  slideLabel: (index: number, total: number) => `البطاقة ${index} من ${total}`,
  pauseAutoplay: "إيقاف الحركة التلقائية",
  playAutoplay: "تشغيل الحركة التلقائية",
} as const;

export type KeepLoopContent = {
  eyebrow: string;
  /** Two lines, split as in Figma. */
  statement: [string, string];
  description: string;
  primaryAction: NavLink;
  secondaryAction: NavLink;
  /** Labels on the two loops of the infinity graphic (left loop first). */
  keep: { word: string; tagline: string };
  loop: { word: string; tagline: string };
};

/** "ليش أسسنا كيبلو؟" section (Figma section-2, "Infographic" / "Why Keeplo"). */
export const keepLoopContent: KeepLoopContent = {
  eyebrow: "ليش أسسنا كيبلو؟",
  statement: ["العميل هو أساس", "نجاح أي مشروع."],
  description:
    "ونؤمن إن تحسين تجربته والحفاظ عليه هو المؤثر الأول على ربحية المنشآت واستمرارها. عشان كذا نفهم رحلته، ونكتشف مشاكلها، وبعدها نبني الحل.",
  primaryAction: { label: "من نحن", href: routes.about },
  secondaryAction: { label: "اكتشف حلولنا", href: solutionsHref },
  keep: { word: "Keep", tagline: "نحافظ عليه" },
  loop: { word: "Loop", tagline: "ويرجع لك" },
};

export type ApproachStep = {
  /** Shown as a large numeral, e.g. "01". */
  number: string;
  title: string;
  description: string;
};

export type ApproachContent = {
  eyebrow: string;
  heading: string;
  description: string;
  steps: ApproachStep[];
};

/** "منهجنا" steps timeline (Figma section-2, "Content" / "Our approach"). */
export const approachContent: ApproachContent = {
  eyebrow: "منهجنا",
  heading: "حلول جاهزة نخصصها لك",
  description:
    "اختر الحل اللي يناسب منشأتك، وخلّ الباقي علينا. نجهّزه لك بما يتناسب مع احتياجك، عشان تبدأ تحسّن تجربة عملائك بكل سهولة.",
  steps: [
    {
      number: "01",
      title: "اختر الحل المناسب",
      description: "تصفّح حلول كيبلو واختر اللي يناسب منشأتك واحتياج عملائك.",
    },
    {
      number: "02",
      title: "نجهّزه لك",
      description: "نضبط الحل ونهيّئه بما يتناسب مع طبيعة منشأتك وطريقة عملك.",
    },
    {
      number: "03",
      title: "ابدأ تجربة أفضل",
      description: "شغّل الحل وابدأ تقدم خدمة أسهل، وتجربة أفضل لعملائك.",
    },
  ],
};

/** "حلولنا" products section heading (Figma section-3). Products: src/content/products.ts. */
export const productsSectionContent = {
  eyebrow: "حلولنا",
  heading: "حلول تبدأ من مشكلة يعيشها عميلك",
  description: "نبدأ من مشكلة واضحة في تجربة العميل، ونبني لها حل يناسب منشأتك.",
} as const;

export type QuestionTone = "gold" | "navy" | "coral";

export type QuestionCard = {
  /** Short reason shown at the top of the card, e.g. "نبدأ من المشكلة". */
  reason: string;
  question: string;
  answer: string;
  tone: QuestionTone;
};

/** "ليش Keeplo؟" question deck (Figma section-3 196:10385, mobile 202:16011). */
export const whyKeeploContent = {
  eyebrow: "ليش Keeplo؟",
  /** Two lines: the first muted, the second in full colour (as in Figma). */
  heading: ["ما نبدأ بالتقنية.", "نبدأ من عميلك."] as [string, string],
  description:
    "قبل ما نفكر بالحل، نفهم التحديات اللي تواجه عملاءك. اسحب البطاقات واكتشف الأسئلة اللي تساعدنا نحدد وين نقدر نصنع الفرق.",
  primaryAction: { label: "اكتشف حلولنا", href: solutionsHref } satisfies NavLink,
  secondaryAction: { label: "تعرف علينا", href: routes.about } satisfies NavLink,
  questions: [
    {
      reason: "نبدأ من المشكلة",
      question: "وين يواجه عميلك أكثر شي صعوبة؟",
      answer: "نفهم رحلة عميلك ونكتشف التحديات اللي تأثر على تجربته.",
      tone: "gold",
    },
    {
      reason: "نسهّل الخدمة",
      question: "وش أكثر شي يعطّل سير الخدمة؟",
      answer: "نبحث عن الخطوات اللي تستهلك وقت وجهد فريقك وعميلك.",
      tone: "navy",
    },
    {
      reason: "نخلي العميل بالصورة",
      question: "هل عميلك يعرف وش يصير في كل خطوة؟",
      answer: "نكتشف وين ينقطع التواصل وكيف نخلي التجربة أوضح وأسهل.",
      tone: "coral",
    },
    {
      reason: "نبني علاقة تدوم",
      question: "وش يخلي عميلك يرجع لك مرة ثانية؟",
      answer: "نركّز على التفاصيل اللي تعزز رضا العميل وثقته بمنشأتك.",
      tone: "gold",
    },
  ] satisfies QuestionCard[],
  labels: {
    drag: "اسحب",
    deck: "أسئلة كيبلو",
    next: "السؤال التالي",
    previous: "السؤال السابق",
    pauseAutoplay: "إيقاف الحركة التلقائية",
    playAutoplay: "تشغيل الحركة التلقائية",
    position: (index: number, total: number) => `سؤال ${index} من ${total}`,
    /** Shown on the card, e.g. "1 من 4". */
    counter: (index: number, total: number) => `${index} من ${total}`,
  },
};

/** "مقالات" blog teaser (Figma "Reveal / Blog", mobile 202:16112). Posts: src/content/blog.ts. */
export const blogSectionContent = {
  eyebrow: "المدونة",
  heading: "مقالات",
  description: "أفكار عملية عن رحلة العميل، وكيف تخلي خدمتك أسهل وأوضح.",
  action: { label: "تصفّح كل المقالات", href: routes.blog } satisfies NavLink,
  /** How many of the newest posts the homepage shows. */
  count: 3,
};

/** "خلّنا نجهّزها لك." call to action (Figma "Reveal / CTA", mobile 202:16146). */
export const ctaContent: CtaContent = {
  heading: ["خلّنا نجهّزها لك."],
  description:
    "اكتشف حلول كيبلو التقنية المصممة لتسهّل تقديم الخدمة، وتوفّر وقت وجهد فريقك، وتحسّن تجربة عملائك. اختر الحل اللي يناسب منشأتك، وخلّ علينا تهيئته وتخصيصه حسب احتياجك.",
  primaryAction: { label: "اكتشف حلولنا", href: solutionsHref },
  secondaryAction: { label: "تواصل معنا", href: routes.contact },
};

/**
 * Homepage SEO, built from the approved hero copy above (headline and
 * description), so nothing new is written here. The brand comes first on
 * the home page; other pages use "<page> | Keeplo".
 */
export const homeMeta = {
  title: `Keeplo | ${heroContent.headline.firstLine} ${heroContent.headline.secondLine}`,
  description: heroContent.description,
} as const;
