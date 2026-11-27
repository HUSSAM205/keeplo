/**
 * Copy for the account portal (/portal/...), from the "Portal - …" frames
 * in the Figma "UI Design" page. Empty states come from the "wireframe"
 * page (11:2469, 11:2558, 11:2654), restyled with the portal design
 * (client decision, 2026-11-19). Edit text here, not in the components.
 *
 * Customer data (names, plans, dates, invoices) is not copy: it comes from
 * src/lib/portal/data.ts.
 */
import type { PaymentStatus, SubscriptionStatus } from "@/lib/portal/types";
import { navActions, routes, solutionsHref, type NavLink } from "./navigation";

/** Page titles for <title> (all portal pages are noindex). */
export const portalMeta = {
  overview: { path: routes.portal, title: "نظرة عامة" },
  subscriptions: { path: routes.portalSubscriptions, title: "اشتراكاتي" },
  subscription: { title: "تفاصيل الاشتراك" },
  renewal: { title: "تجديد الاشتراك" },
  billing: { path: routes.portalBilling, title: "الفواتير والمدفوعات" },
  settings: { path: routes.portalSettings, title: "إعدادات الحساب" },
  support: { path: routes.portalSupport, title: "الدعم" },
} as const;

/** Accessible names for controls with no visible text (not in Figma). */
export const portalA11y = {
  breadcrumb: "مسار التنقل",
  paymentFilter: "تصفية حسب حالة الدفع",
  /** Read instead of "ـــ" in the invoice column of a failed payment. Not in Figma; wording chosen by the client (2026-11-19). */
  noInvoice: "لا توجد فاتورة لأن عملية الدفع لم تتم",
} as const;

/** Currency after amounts (Figma "ر.س"; Thmanyah draws it as the riyal symbol). */
export const currency = "ر.س";

/** Figma "Portal header": greeting and supporting line, above the section tabs. */
export const portalHeader = {
  greeting: (firstName: string) => `مرحبًا، ${firstName}`,
  subtitle: "اشتراكاتك وفواتيرك في مكان واحد.",
  /** Accessible name of the section tabs (not in Figma). */
  tabsLabel: "أقسام الحساب",
} as const;

/** Figma "Badge" labels per subscription status. */
export const subscriptionStatusLabels: Record<SubscriptionStatus, string> = {
  active: "نشط",
  expired: "منتهي",
};

/** Figma "Badge" labels per payment status. */
export const paymentStatusLabels: Record<PaymentStatus, string> = {
  paid: "مدفوع",
  failed: "فشل الدفع",
};

/** Labels shared by the subscription summaries. */
export const subscriptionLabels = {
  plan: "الباقة",
  billingCycle: "دورة الفوترة",
  nextRenewal: "التجديد القادم",
  manage: "إدارة الاشتراك",
} as const;

/** Figma "Portal - Overview (designed)" 266:17634 and its states. */
export const overviewContent = {
  subscriptionsTitle: "اشتراكاتك",
  billingTitle: "الفوترة",
  paymentMethod: {
    title: "طريقة الدفع",
    /** Followed by the card's last four digits. */
    cardEndingIn: "بطاقة تنتهي بـ",
    update: "تحديث طريقة الدفع",
  },
  invoices: {
    title: "آخر الفواتير",
    download: "تنزيل الفاتورة",
    viewAll: { label: "عرض كل الفواتير", href: routes.portalBilling } satisfies NavLink,
  },
  /** Wireframe "Portal - Overview (No Subscriptions)" 11:2469. */
  empty: {
    title: "لا توجد اشتراكات بعد",
    text: "استكشف حلول Keeplo، أو ناقش احتياجك مع فريقنا.",
    primary: { label: "اكتشف حلولنا", href: solutionsHref } satisfies NavLink,
    secondary: navActions.bookMeeting,
  },
} as const;

/** Figma "Portal - My Subscriptions (designed)" 266:17985 and mobile 282:17524. */
export const subscriptionsContent = {
  title: "اشتراكاتي",
  subtitle: "كل اشتراك في حلول Keeplo يُدار بشكل منفصل.",
  columns: {
    product: "المنتج",
    plan: "الباقة",
    status: "الحالة",
    date: "التجديد أو الانتهاء",
    /** The actions column has no visible header in Figma (screen readers only). */
    actions: "الإجراءات",
  },
  manage: "إدارة الاشتراك",
  viewDetails: "عرض التفاصيل",
  /** Wireframe "Portal - My Subscriptions (Empty)" 11:2558. */
  empty: {
    title: "لا توجد اشتراكات بعد",
    text: "ستظهر اشتراكاتك هنا بعد الاشتراك في أحد حلولنا.",
    primary: { label: "اكتشف حلولنا", href: solutionsHref } satisfies NavLink,
    secondary: navActions.bookMeeting,
  },
} as const;

/** Figma "Portal - Subscription Details (designed)" 266:18223, mobile 282:17773. */
export const subscriptionDetailsContent = {
  breadcrumbParent: { label: "اشتراكاتي", href: routes.portalSubscriptions } satisfies NavLink,
  detailsTitle: "تفاصيل الاشتراك",
  labels: {
    status: "الحالة",
    plan: "الباقة",
    date: "التجديد القادم أو الانتهاء",
    billingCycle: "دورة الفوترة",
  },
  autoRenew: {
    title: "التجديد التلقائي",
    description: "يتجدد الاشتراك تلقائيًا في تاريخ التجديد.",
  },
  renew: {
    title: "التجديد أو إعادة التفعيل",
    description: "متاح عندما يكون الاشتراك مؤهلًا.",
    button: "تجديد الاشتراك",
  },
  cancel: {
    title: "إلغاء الاشتراك",
    /** "يخضع الإلغاء ل سياسة الاشتراك." with the policy linked (underlined in Figma). */
    descriptionBefore: "يخضع الإلغاء ل ",
    policy: { label: "سياسة الاشتراك", href: routes.subscriptionPolicy } satisfies NavLink,
    descriptionAfter: ".",
    link: "طلب إلغاء الاشتراك",
  },
} as const;

/** Figma "Portal - Cancel Subscription Dialog (designed)" 282:5746, mobile sheet 287:29269. */
export const cancelDialogContent = {
  title: (productName: string) => `إلغاء اشتراك ${productName}؟`,
  body: "يخضع الإلغاء لسياسة الاشتراك المعتمدة. أخبرنا بالسبب عشان نحسّن تجربتك.",
  reason: { label: "سبب الإلغاء", placeholder: "اختر السبب" },
  notes: { label: "ملاحظات (اختياري)", placeholder: "اكتب أي تفاصيل تساعدنا" },
  confirm: "تأكيد طلب الإلغاء",
  confirming: "جارٍ الإرسال…",
  back: "تراجع",
} as const;

/**
 * APPROVED by the client 2026-11-19, NOT IN FIGMA: the options of
 * "سبب الإلغاء" (the frame only shows the placeholder). `value` is what the
 * backend receives.
 */
export const cancelReasons = [
  { value: "price", label: "السعر لا يناسبني" },
  { value: "not-needed", label: "لم أعد بحاجة للخدمة" },
  { value: "switched", label: "انتقلت إلى حل آخر" },
  { value: "technical", label: "واجهت مشاكل تقنية" },
  { value: "other", label: "سبب آخر" },
] as const;

/** Figma "Portal - Billing & Payments (designed)" 266:18463 and its filter states. */
export const billingContent = {
  title: "الفواتير والمدفوعات",
  subtitle: "طريقة الدفع وسجل المدفوعات والفواتير الضريبية.",
  paymentMethodLabel: "طريقة الدفع",
  updatePaymentMethod: "تحديث طريقة الدفع",
  historyTitle: "سجل المدفوعات والفواتير الضريبية",
  filters: { all: "الكل", paid: "مدفوع", failed: "فشل الدفع" },
  columns: {
    date: "التاريخ",
    product: "المنتج",
    amount: "المبلغ",
    status: "الحالة",
    invoice: "الفاتورة الضريبية",
  },
  download: "تنزيل الفاتورة",
  /** APPROVED by the client 2026-11-19, NOT IN FIGMA: a filter with no matching payments. */
  noMatches: "لا توجد مدفوعات بهذه الحالة.",
  /** Wireframe "Portal - Billing & Payments (Empty)" 11:2654. */
  empty: {
    title: "لا توجد مدفوعات أو فواتير بعد",
    text: "ستظهر مدفوعاتك وفواتيرك الضريبية هنا بعد أول عملية دفع.",
    primary: { label: "اكتشف حلولنا", href: solutionsHref } satisfies NavLink,
    secondary: navActions.bookMeeting,
  },
} as const;

/** Figma "Portal - Renewal Payment (designed)" 282:4536 and its states. */
export const renewalContent = {
  title: "تجديد الاشتراك",
  paymentTitle: "طريقة الدفع",
  savedCardMeta: "البطاقة المحفوظة",
  otherMethod: "استخدام طريقة دفع أخرى",
  accepted: { label: "نقبل:", methods: ["مدى", "Visa", "Mastercard", "Apple Pay"] },
  billingTitle: "بيانات الفوترة",
  edit: { label: "تعديل", href: routes.portalSettings } satisfies NavLink,
  summaryTitle: "ملخص الطلب",
  labels: {
    plan: "الباقة",
    period: "فترة التجديد",
    nextRenewal: "التجديد القادم",
    amount: "المبلغ",
    vat: "ضريبة القيمة المضافة",
    total: "الإجمالي",
  },
  terms: "شروط التجديد تظهر هنا بعد اعتمادها.",
  pay: "إتمام الدفع",
  paying: "جارٍ الدفع…",
  retry: "إعادة المحاولة",
  failed: "لم تتم عملية الدفع. تحقق من بيانات الدفع أو اختر طريقة أخرى، ثم أعد المحاولة.",
  /** Figma "Portal - Renewal Success (designed)" 282:5248. */
  success: {
    title: "تم تجديد اشتراكك",
    subtitle: (productName: string, nextRenewal: string) => `اشتراكك في ${productName} فعّال حتى ${nextRenewal}.`,
    product: "المنتج",
    paid: "المبلغ المدفوع",
    nextRenewal: "التجديد القادم",
    invoice: "تنزيل الفاتورة",
    back: { label: "العودة إلى اشتراكاتي", href: routes.portalSubscriptions } satisfies NavLink,
  },
} as const;

/** Figma "Portal - Account Settings (designed)" 266:18729 and its states. */
export const settingsContent = {
  title: "إعدادات الحساب",
  subtitle: "بياناتك الشخصية وبيانات منشأتك وأمان الحساب.",
  profile: {
    title: "البيانات الشخصية وبيانات المنشأة",
    fields: {
      fullName: { label: "الاسم الكامل", placeholder: "اسم المستخدم" },
      email: { label: "البريد الإلكتروني", placeholder: "name@company.com" },
      companyName: { label: "اسم المنشأة", placeholder: "اسم المنشأة" },
      phone: { label: "رقم الجوال", placeholder: "+966 5X XXX XXXX" },
      taxNumber: { label: "الرقم الضريبي", placeholder: "" },
    },
    save: "حفظ التغييرات",
    saving: "جارٍ الحفظ…",
    saved: "تم حفظ التغييرات.",
  },
  password: {
    title: "كلمة المرور والأمان",
    fields: {
      currentPassword: { label: "كلمة المرور الحالية", placeholder: "أدخل كلمة المرور" },
      newPassword: { label: "كلمة المرور الجديدة", placeholder: "أدخل كلمة المرور" },
      confirmPassword: { label: "تأكيد كلمة المرور", placeholder: "أعد الإدخال" },
    },
    submit: "تغيير كلمة المرور",
    submitting: "جارٍ الحفظ…",
    /** Server message (Figma "Password error" 282:6456), returned by the backend. */
    wrongCurrent: "كلمة المرور الحالية غير صحيحة.",
  },
} as const;

/** Figma "Portal - Support (designed)" 266:18995 and "Request Sent" 282:6105. */
export const supportContent = {
  title: "الدعم",
  subtitle: "أرسل طلبك وسيتواصل معك فريق الدعم.",
  formTitle: "طلب دعم جديد",
  fields: {
    subscriptionId: { label: "الاشتراك المعني", placeholder: "اختر الاشتراك" },
    subject: { label: "الموضوع", placeholder: "اكتب موضوع الطلب" },
    message: { label: "رسالتك", placeholder: "اكتب تفاصيل طلبك" },
  },
  submit: "إرسال الطلب",
  submitting: "جارٍ الإرسال…",
  sent: "تم إرسال طلبك. سيتواصل معك فريق الدعم.",
  channelsTitle: "قنوات التواصل",
  channels: { email: "البريد الإلكتروني", phone: "رقم التواصل" },
} as const;

/**
 * APPROVED by the client 2026-11-19, NOT IN FIGMA: client-side check
 * messages for the portal forms. Shared checks reuse the approved auth
 * messages (src/content/auth.ts).
 */
export const portalMessages = {
  reasonRequired: "اختر سبب الإلغاء.",
  subjectRequired: "أدخل موضوع الطلب.",
  messageRequired: "اكتب تفاصيل طلبك.",
  currentPasswordRequired: "أدخل كلمة المرور الحالية.",
} as const;

/** One-time notices after a redirect (Figma "Portal - Overview · Payment updated" 282:10839). */
export const portalNotices = {
  paymentMethodUpdated: "تم تحديث طريقة الدفع. بنستخدم البطاقة الجديدة في التجديدات القادمة.",
} as const;
