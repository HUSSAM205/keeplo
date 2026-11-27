/**
 * Our Solutions page copy, taken from the approved Figma frames ("Our
 * Solutions - Desktop (designed)" 238:3422, "Our Solutions - iPhone 14 (390)
 * v2 · Option B (stacked)" 238:9677). Edit text here, not in the components.
 */
import { routes, type NavLink } from "./navigation";
import type { CtaContent } from "./cta";

/** Section ids, so in-page links and their targets stay in step. */
export const solutionsSectionIds = {
  products: "products",
} as const;

export type SolutionsHeroContent = {
  eyebrow: string;
  /** H1: the first line is faded, the second full white (Figma). */
  headline: { firstLine: string; secondLine: string };
  description: string;
  /** Scroll cue: jumps down to the products section. */
  scrollCue: NavLink;
};

export const solutionsHeroContent: SolutionsHeroContent = {
  eyebrow: "حلولنا",
  headline: { firstLine: "حلول مختلفة.", secondLine: "هدف واحد: عملاء أقرب." },
  description:
    "نطوّر منتجات تقنية تعالج تحديات حقيقية في رحلة العميل، وتساعد منشأتك تقدّم تجربة أسهل وأريح لعملائها.",
  scrollCue: { label: "شوف المنتجات", href: `#${solutionsSectionIds.products}` },
};

/** "منتجاتنا" section heading (Figma "02 Our products"). Products: src/content/products.ts. */
export const solutionsProductsContent = {
  eyebrow: "منتجاتنا",
  heading: "حلول لقطاع الضيافة",
} as const;

export type SolutionsProcessContent = {
  eyebrow: string;
  /** H2 in two lines (Figma line break). */
  heading: { firstLine: string; secondLine: string };
  /** In order 01 → 03; the number is the position. The first card is tinted coral. */
  steps: { title: string; description: string }[];
};

/** "كيف نبني" section (Figma "03 How every product starts"). */
export const solutionsProcessContent: SolutionsProcessContent = {
  eyebrow: "كيف نبني",
  heading: { firstLine: "كل منتج يبدأ", secondLine: "من مشكلة حقيقية." },
  steps: [
    { title: "نفهم التحدي", description: "نبدأ نفهم المشكلة اللي يعيشها عميلك في رحلته." },
    { title: "نختار التقنية", description: "نختار التقنية اللي تخدم الهدف، مو أدوات عامة بلا هدف واضح." },
    { title: "نحسّن التجربة", description: "نطوّر حل عملي يخدم منشأتك وعملاءها." },
  ],
};

/** "مو متأكد أي حل يناسب منشأتك؟" closing call to action (Figma "04 Final CTA" 238:3524, mobile 238:9776). */
export const solutionsCtaContent: CtaContent = {
  heading: ["مو متأكد أي حل", "يناسب منشأتك؟"],
  description:
    "خلّنا نساعدك تختار من حلول كيبلو الجاهزة الأنسب لاحتياجك، ونوضح لك كيف ممكن نهيّئها لطبيعة عملك.",
  primaryAction: { label: "احجز اجتماعًا", href: routes.bookMeeting },
  secondaryAction: { label: "تواصل معنا", href: routes.contact },
};

/** Page metadata. The description reuses the hero copy until an approved one exists. */
export const solutionsMeta = {
  title: "حلولنا",
  description: solutionsHeroContent.description,
} as const;
