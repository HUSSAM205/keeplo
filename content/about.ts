/**
 * About page copy, taken from the approved Figma frames ("About" desktop
 * 195:9094, "About - iPhone 14 (390)" 215:18156). Edit text here, not in the
 * components.
 */
import { routes, solutionsHref, type NavLink } from "./navigation";
import type { CtaContent } from "./cta";

export type AboutHeroContent = {
  eyebrow: string;
  /** H1: the first line is bold, the second regular and faded (Figma). */
  headline: { firstLine: string; secondLine: string };
  description: string;
  primaryAction: NavLink;
  secondaryAction: NavLink;
};

export const aboutHeroContent: AboutHeroContent = {
  eyebrow: "مين كيبلو؟",
  headline: {
    firstLine: "شركة تقنية سعودية،",
    secondLine: "تقرب المنشآت من عملائها.",
  },
  description: "نبني حلول جاهزة تساعد المنشآت تحسّن تجربة عملائها، وتقرّبهم منها.",
  primaryAction: { label: "اكتشف حلولنا", href: solutionsHref },
  secondaryAction: { label: "تواصل معنا", href: routes.contact },
};

export type AboutWhoWeAreContent = {
  eyebrow: string;
  /** H2 in two lines; both use the font's stylistic alternates (Figma "SALT"). */
  heading: { firstLine: string; secondLine: string };
  description: string;
  /** Process chips in reading order (right to left), joined by arrows. */
  process: string[];
  vision: { title: string; text: string };
  mission: { title: string; text: string };
  /** Coral card: the loop diagram around the Keeplo disc. */
  loop: {
    centre: string;
    /** Highlighted moment on the top of the loop. */
    top: string;
    right: string;
    bottom: string;
    left: string;
  };
  /** Gold card: the meaning of the name. */
  name: { question: string; keep: string; loop: string; tagline: string; wordmarkLabel: string };
};

export const aboutWhoWeAreContent: AboutWhoWeAreContent = {
  eyebrow: "ليش أسسنا كيبلو؟",
  heading: { firstLine: "العميل هو أساس", secondLine: "نجاح أي مشروع." },
  description:
    "نؤمن إن تحسين تجربته والحفاظ عليه هو المؤثر الأول على ربحية المنشآت واستمرارها. عشان كذا نفهم رحلته، ونكتشف مشاكلها، وبعدها نبني الحل.",
  process: ["نفهم الرحلة", "نكتشف المشاكل", "نبني الحل"],
  vision: {
    title: "رؤيتنا",
    text: "نكون من الشركات الرائدة في تقنيات تجربة العميل، ونساهم في مستقبل تكون فيه التجربة أسهل، والعلاقة بين المنشآت وعملائها أقوى وأدوم.",
  },
  mission: {
    title: "رسالتنا",
    text: "نساعد المنشآت تقدّم تجربة أفضل لعملائها: نفهم احتياجاتهم، ونكتشف مشاكلهم، ونحوّلها لحلول تسهّل رحلتهم وتحقق قيمة حقيقية للمنشأة.",
  },
  loop: {
    centre: "Keeplo",
    top: "تجربة أفضل",
    right: "علاقة مستمرة",
    bottom: "عودة العميل",
    left: "رضا وثقة",
  },
  name: {
    question: "ليش كيبلو؟",
    keep: "Keep",
    loop: "Loop",
    tagline: "«Keep the customer in the loop»",
    wordmarkLabel: "Keeplo",
  },
};

export type AboutPhilosophyContent = {
  eyebrow: string;
  /** H2: the second line is struck through by a coral line. */
  heading: { firstLine: string; struckLine: string };
  description: string;
  /** Label above each principle ("حلولنا" = our solutions are…). */
  principlesLabel: string;
  /** In reading order (right to left). */
  principles: { title: string; detail: string }[];
};

export const aboutPhilosophyContent: AboutPhilosophyContent = {
  eyebrow: "فلسفتنا",
  heading: { firstLine: "نبدأ بالمشكلة،", struckLine: "مو بالتقنية." },
  description:
    "قيمة التقنية مو في مدى تطورها أو حداثتها، بل في قدرتها على حل مشكلة حقيقية وصناعة فرق ملموس. ما نبني منتج لمجرد إن فكرته جديدة، ولا نستخدم تقنية لمجرد إنها متاحة. نبدأ بفهم العميل ورحلته، ونبحث عن المشاكل اللي تأثر على تجربته، وبعدها نختار التقنية الأنسب لحلها.",
  principlesLabel: "حلولنا",
  principles: [
    { title: "بسيطة", detail: "في استخدامها" },
    { title: "واضحة", detail: "في قيمتها" },
    { title: "فايدة حقيقية", detail: "للعميل والمنشأة" },
  ],
};

export type AboutGoalsContent = {
  eyebrow: string;
  /** H2: the second line is grey (Figma). */
  heading: { firstLine: string; secondLine: string };
  description: string;
  /** In order 01 → 05; the number is the position. */
  goals: { title: string; description: string }[];
};

export const aboutGoalsContent: AboutGoalsContent = {
  eyebrow: "أهدافنا",
  heading: { firstLine: "أهداف واضحة،", secondLine: "وأثر يتعدّى التوقعات." },
  description: "نطوّر حلول تسهّل تجربة العميل، وترفع كفاءة المنشآت، وتبني علاقات تدوم.",
  goals: [
    {
      title: "تحسين تجربة العميل",
      description: "نطوّر منتجات وحلول تخلي رحلة العميل أسهل وأريح، وتقلل المشاكل اللي تأثر على رضاه.",
    },
    {
      title: "رفع الكفاءة التشغيلية",
      description: "نساعد المنشآت تحسّن عملياتها اليومية، وتقلل الإجراءات غير الضرورية، وتوفر الوقت والجهد.",
    },
    {
      title: "تعزيز العلاقة مع العملاء",
      description: "نساعد المنشآت تبني علاقة أقوى مع عملائها: تجربة أحسن، رضا وثقة أكثر، وعودة واستمرار.",
    },
    {
      title: "قيمة تجارية حقيقية",
      description: "حلول ما تكتفي بتحسين التجربة، بل تساعد المنشآت تخفض تكاليفها، وتزيد إيراداتها، وتحافظ على عملائها.",
    },
    {
      title: "منتجات قابلة للتوسع",
      description: "نبني منتجات تحل مشاكل مشتركة بين منشآت كثيرة، عشان نوصل بنفس القيمة لعملاء أكثر وقطاعات وأسواق مختلفة.",
    },
  ],
};

/** "خلّنا نقرّب عملاءك لك." closing call to action (Figma "Reveal / CTA" 195:9346, mobile 215:18346). */
export const aboutCtaContent: CtaContent = {
  heading: ["خلّنا نقرّب", "عملاءك لك."],
  description:
    "نؤمن إن كل تجربة أفضل تبني علاقة أقوى. عشان كذا، نطوّر حلول تقنية تسهّل تقديم الخدمة، وتخفّف الأعباء على منشأتك، وتساعدك تكسب رضا عملائك وثقتهم، وتخليهم يرجعون لك مرة بعد مرة.",
  primaryAction: { label: "اكتشف حلولنا", href: solutionsHref },
  secondaryAction: { label: "تواصل معنا", href: routes.contact },
};

/** Page metadata. The description reuses the hero copy until an approved one exists. */
export const aboutMeta = {
  title: "من نحن",
  description: aboutHeroContent.description,
} as const;
