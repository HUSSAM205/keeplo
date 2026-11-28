/**
 * Keeplo Ring plans and prices (Figma "05 Pricing Plans (3 plans)" 363:19572,
 * mobile "06 Pricing · Mobile" 338:15336). Edit plans here: names, prices,
 * descriptions, features and buttons. The section and cards update on their own.
 *
 * Plan names, descriptions and features are the client's. Prices are not
 * decided yet: `null` shows `pendingPrice` ("نحددها قريب") instead of an amount.
 */
import { routes, type NavLink } from "./navigation";

export type BillingPeriod = "monthly" | "yearly";

export type PlanFeature = {
  label: string;
  /** Not decided yet: shown in a dashed box, as in Figma. */
  pending?: boolean;
};

export type PricingPlan = {
  /** Stable id, used in the sign-up link (?plan=…). */
  id: string;
  name: string;
  /** Price per period in SAR. null = not decided yet (shows `pendingPrice`). */
  price: Record<BillingPeriod, number | null>;
  /** Text shown instead of a price, e.g. "حسب الطلب". Wins over `price`. */
  priceLabel?: string;
  /** Who the plan is for. */
  description: string;
  features: PlanFeature[];
  action: NavLink;
  /** Figma "Type=Featured": the navy, slightly larger card in the middle. */
  featured?: boolean;
  /** Small label on the featured card, e.g. "مقترحة". */
  badge?: string;
};

export type PricingContent = {
  /** Highlighted offer shown above the section heading. null hides it. */
  offer: string | null;
  eyebrow: string;
  heading: string;
  subheading: string;
  billing: {
    /** In reading order (right to left). */
    options: { period: BillingPeriod; label: string; unit: string }[];
    initial: BillingPeriod;
    /** Chip on the yearly option, e.g. "وفّر 20%". null hides it. */
    yearlySavings: string | null;
    /** Accessible name of the toggle (no visible text in the design). */
    label: string;
  };
  /** Shown after the amount; Thmanyah draws "ر.س" as the riyal symbol. */
  currency: string;
  /** Shown instead of the amount (no currency or period) when a price is null. */
  pendingPrice: string;
  /** In reading order (right to left on desktop, top to bottom on mobile). */
  plans: PricingPlan[];
  footerLink: NavLink;
};

const signup = (planId: string) => `${routes.signup}?plan=${planId}`;
const features = (labels: string[]): PlanFeature[] => labels.map((label) => ({ label }));

export const ringPricingContent: PricingContent = {
  offer: "تجربة مجانية شهر لفترة محدودة",
  eyebrow: "الباقات",
  heading: "باقات واضحة، تناسب منشأتك.",
  subheading: "اختَر اللي يناسب احتياج منشأتك وميزانيتك، وخلّ علينا تجهيز الباقي.",
  billing: {
    options: [
      { period: "monthly", label: "شهري", unit: "/ شهر" },
      { period: "yearly", label: "سنوي", unit: "/ سنة" },
    ],
    initial: "monthly",
    // Hidden until the yearly discount is decided (e.g. "وفّر 20%").
    yearlySavings: null,
    label: "مدة الاشتراك",
  },
  currency: "ر.س",
  pendingPrice: "نحددها قريب",
  plans: [
    {
      id: "basic",
      name: "الأساسية",
      price: { monthly: null, yearly: null },
      description: "لمنشأة تبي تستغني عن البيجر وتنظّم الاستلام",
      features: features([
        "متابعة حالة الطلب من الجوال",
        "الوقت المتوقع لجهوزية الطلب",
        "إشعار للعميل لما يجهز طلبه",
        "بدون أجهزة بيجر، فلا شحن ولا صيانة ولا فقدان",
        "لوحة تحكم لإدارة الطلبات والاستلام",
        "Chatbot للرد على استفسارات العملاء",
        "تقرير شهري مختصر بأوقات الانتظار وعدد الطلبات",
      ]),
      action: { label: "اشترك الآن", href: signup("basic") },
    },
    {
      id: "growth",
      name: "النمو",
      price: { monthly: null, yearly: null },
      description: "للمنشآت اللي تبي ترفع تجربة الانتظار والمبيعات",
      features: features([
        "كل مزايا الأساسية",
        "طلب منتجات إضافية من الجوال أثناء الانتظار",
        "ألعاب تفاعلية فردية وجماعية في شاشة الانتظار",
        "تجربة انتظار بهوية علامتكم: ألوانكم وشعاركم وشاشتكم",
        "تقرير شهري مفصّل بمؤشرات الأداء والبيانات التشغيلية",
      ]),
      action: { label: "اشترك الآن", href: signup("growth") },
      featured: true,
      badge: "مقترحة",
    },
    {
      id: "scale",
      name: "التوسع",
      price: { monthly: null, yearly: null },
      priceLabel: "حسب الطلب",
      description: "للسلاسل والمنشآت متعددة الفروع، بإعداد يناسب حجمكم",
      features: features([
        "كل مزايا النمو",
        "لوحة تحكم موحّدة لكل الفروع",
        "مقارنة أداء الفروع وأوقات الانتظار بينها",
        "ربط مع نظام نقاط البيع (حسب النظام المستخدم)",
        "صلاحيات للمدراء حسب الفرع أو المنطقة",
        "مدير حساب ودعم مخصص",
      ]),
      action: { label: "احجز اجتماعًا", href: routes.bookMeeting },
    },
  ],
  footerLink: { label: "عندك أكثر من فرع أو سؤال عن الباقات؟ تواصل معنا", href: routes.contact },
};
