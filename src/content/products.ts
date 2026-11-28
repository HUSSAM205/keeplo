/**
 * Keeplo products, shown in the homepage "حلولنا" section (and later on other
 * pages). Edit this list to add, remove, reorder or update products; the
 * section adapts on its own:
 *   - 1 product  -> one large featured card (Figma "Product card: Keeplo Ring").
 *   - 2+ products -> a draggable carousel on tablet/desktop (Figma "Product
 *     carousel") and an accordion of stacked cards on mobile (Figma "Our
 *     Solutions · Option B (stacked)"), numbered (01), (02)... in this order.
 *
 * Copy comes from the Figma homepage frames. Products without an approved
 * image keep `visual: null` (a dashed placeholder shows instead).
 */
import { routes } from "./navigation";
import ringMockups from "@/assets/images/keeplo-ring-mockups.webp";

/** Card background in the carousel (Figma uses these tints per product). */
export type ProductAccent = "coral" | "navy" | "gold";

export type ProductVisual = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Product = {
  /** Stable id, used as the React key. */
  slug: string;
  /** Product name, written in English. */
  name: string;
  /** Sector tag on the featured card, e.g. "للمطاعم والكوفيهات". */
  audience: string;
  /** Short line under the name on the mobile stacked cards. */
  tagline: string;
  /** One sentence: what the product is. */
  summary: string;
  problem: string;
  benefit: string;
  /** The product's page. */
  href: string;
  accent: ProductAccent;
  /** Approved product image; null shows the placeholder. */
  visual: ProductVisual | null;
};

const keeploRing: Product = {
  slug: "keeplo-ring",
  name: "Keeplo Ring",
  audience: "للمطاعم والكوفيهات",
  tagline: "تنبيه استلام الطلب على الجوال",
  summary: "حل للمطاعم والكوفيهات يحسّن تجربة عميلك وهو ينتظر طلبه ويستلمه.",
  problem: "انتظار الطلب واستلامه بالطريقة التقليدية",
  benefit: "تجربة انتظار واستلام أريح لعميلك",
  href: routes.keeploRing,
  accent: "coral",
  /** Client mockup: the customer's phone and the orders screen on a tablet, on a light background. */
  visual: {
    src: ringMockups.src,
    alt: "شاشة Keeplo Ring على جوال العميل تعرض أن الطلب 47 يتحضّر، وشاشة الطلبات على جهاز لوحي مقسّمة إلى جديد ويتحضّر وجاهز",
    width: ringMockups.width,
    height: ringMockups.height,
  },
};

/** Copy from the Figma "Our Solutions" frames (238:3422, 238:9677). */
const keeploLine: Product = {
  slug: "keeplo-line",
  name: "Keeplo Line",
  audience: "للعيادات والمستشفيات",
  tagline: "نظام دور ذكي",
  summary: "نظام دور ذكي يرسل للمراجع رقمه ووقت انتظاره المتوقع على جواله، وينبهه قبل دوره بدقائق.",
  problem: "انتظار طويل بدون معرفة الدور أو الوقت",
  benefit: "صالة انتظار أهدأ ومراجع يعرف متى دوره",
  href: routes.keeploLine,
  accent: "navy",
  visual: null,
};

/** Homepage "حلولنا" section (client decision: Keeplo Ring only at launch). */
export const products: Product[] = [keeploRing];

/**
 * Our Solutions page (client decision: the first two products for now; the
 * Figma frames also draw Keeplo Stay and Keeplo Table).
 */
export const solutionsProducts: Product[] = [keeploRing, keeploLine];

/** Fixed labels used on every product card. */
export const productLabels = {
  problem: "المشكلة",
  benefit: "الفائدة الأساسية",
  visualPlaceholder: "عرض بصري للمنتج",
  /** Featured card button, e.g. "اكتشف Keeplo Ring". */
  cta: (name: string) => `اكتشف ${name}`,
  /** Carousel accessibility labels. */
  carousel: "منتجات كيبلو",
  previous: "المنتج السابق",
  next: "المنتج التالي",
  drag: "اسحب",
  /** Accordion toggle, e.g. "عرض تفاصيل Keeplo Ring". */
  toggle: (name: string) => `عرض تفاصيل ${name}`,
  position: (index: number, total: number) => `الموضع ${index} من ${total}`,
} as const;
