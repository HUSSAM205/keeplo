/**
 * Keeplo Ring plans and prices (Figma "05 Pricing Plans (3 plans)" 363:19572,
 * mobile "06 Pricing · Mobile" 338:15336). Edit plans here: names, prices,
 * descriptions, features and buttons. The section and cards update on their own.
 *
 * Everything marked "(يُحدد لاحقًا)" / "(تُحدد لاحقًا)" or priced `null` is a
 * Figma placeholder: the real plans and prices are not decided yet.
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
  /** Price per period in SAR. null = not decided yet (shows "—"). */
  price: Record<BillingPeriod, number | null>;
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
  /** Shown instead of the amount when a price is null. */
  pendingPrice: string;
  /** In reading order (right to left on desktop, top to bottom on mobile). */
  plans: PricingPlan[];
  footerLink: NavLink;
};

const signup = (planId: string) => `${routes.signup}?plan=${planId}`;
const pendingFeature: PlanFeature = { label: "ميزة إضافية (تُحدد لاحقًا)", pending: true };
const coreFeatures: PlanFeature[] = [
  { label: "مسح الكود بدون تطبيق" },
  { label: "جوال العميل يرن لما يجهز طلبه" },
  { label: "شاشة طلبات لفريقك" },
];

export const ringPricingContent: PricingContent = {
  eyebrow: "الباقات",
  heading: "باقات واضحة، تناسب منشأتك.",
  subheading: "اختَر اللي يناسب احتياج منشأتك وميزانيتك، وخلّ علينا تجهيز الباقي.",
  billing: {
    options: [
      { period: "monthly", label: "شهري", unit: "/ شهر" },
      { period: "yearly", label: "سنوي", unit: "/ سنة" },
    ],
    initial: "monthly",
    yearlySavings: "وفّر —%",
    label: "مدة الاشتراك",
  },
  currency: "ر.س",
  pendingPrice: "—",
  plans: [
    {
      id: "plan-1",
      name: "اسم الباقة 1",
      price: { monthly: null, yearly: null },
      description: "لمنشأة بفرع واحد وطلبات يومية بسيطة (يُحدد لاحقًا).",
      features: [...coreFeatures, pendingFeature],
      action: { label: "اشترك الآن", href: signup("plan-1") },
    },
    {
      id: "plan-2",
      name: "اسم الباقة 2",
      price: { monthly: null, yearly: null },
      description: "للمنشآت اللي عندها زحمة يومية (يُحدد لاحقًا).",
      features: [...coreFeatures, pendingFeature, pendingFeature],
      action: { label: "اشترك الآن", href: signup("plan-2") },
      featured: true,
      badge: "مقترحة",
    },
    {
      id: "plan-3",
      name: "اسم الباقة 3",
      price: { monthly: null, yearly: null },
      description: "لأكثر من فرع، مع إعداد يناسبك (يُحدد لاحقًا).",
      features: [...coreFeatures, pendingFeature, pendingFeature],
      action: { label: "احجز اجتماعًا", href: routes.bookMeeting },
    },
  ],
  footerLink: { label: "عندك أكثر من فرع أو سؤال عن الباقات؟ تواصل معنا", href: routes.contact },
};
