/**
 * "احجز اجتماعًا" page copy (/book-a-meeting), from the approved Figma frames
 * ("Book a Meeting - Desktop (designed v2)" 238:10607, Step 2 Details
 * 238:10839, Step 3 Confirmation 251:11400; iPhone 14 Steps 1–4 251:11824,
 * 251:12730, 251:12071, 266:16885). Edit text here, not in the components.
 *
 * The page sends a meeting REQUEST: the visitor picks a preferred day and
 * time, and the team confirms later. Nothing checks availability, so the
 * Figma words "المتاحة" (available) and the booking confirmation were
 * replaced with request wording approved by the client on 2026-11-19
 * (marked "approved, not in Figma" below). The Figma "القطاع" field is left
 * out until there is an approved list of sectors.
 */
import { phoneMaxLength } from "@/lib/phone";
import { contactFormErrors } from "./contact-page";
import { routes, solutionsHref, type NavLink } from "./navigation";

export const bookMeetingHeroContent = {
  eyebrow: "احجز اجتماع",
  /** H1: the first line is white, the second muted (Figma). */
  headline: { firstLine: "احجز اجتماعًا", secondLine: "مع فريق Keeplo." },
  description: "حدثنا عن التحدي الذي تواجهه في تجربة عملائك، وسنناقشه معًا ونبحث عن الحل المناسب.",
} as const;

/** "ماذا يحدث في الاجتماع؟" list beside the card. The lead sentence of each item is bold. */
export const meetingAgenda = {
  label: "ماذا يحدث في الاجتماع؟",
  items: [
    { lead: "نسمع منك.", text: "نتعرف على نشاطك والتحدي الذي تواجهه." },
    { lead: "نناقش رحلة عميلك.", text: "نحدد مواضع الاحتكاك معًا." },
    { lead: "نتفق على الخطوة التالية.", text: "نوضح الحل المناسب وما يلزم للبدء." },
  ],
} as const;

/* ---------- Preferred day and time ---------- */

/** All times are Riyadh time; the request carries this zone. */
export const meetingTimeZone = "Asia/Riyadh";

/**
 * Preferred start times (the Figma "Time slot" pills), in the order shown.
 * `value` is 24-hour "HH:mm" Riyadh time, as sent to the backend.
 */
export const meetingTimeSlots = [
  { value: "12:00", label: "12:00 م" },
  { value: "13:00", label: "1:00 م" },
  { value: "14:00", label: "2:00 م" },
  { value: "15:00", label: "3:00 م" },
  { value: "16:00", label: "4:00 م" },
  { value: "17:00", label: "5:00 م" },
  { value: "18:00", label: "6:00 م" },
  { value: "19:00", label: "7:00 م" },
  { value: "20:00", label: "8:00 م" },
  { value: "21:00", label: "9:00 م" },
] as const;

export type MeetingTime = (typeof meetingTimeSlots)[number]["value"];

/**
 * Which days can be picked (client decision, 2026-11-19): from today to the
 * end of the current month, plus the whole next month (`monthsAhead`).
 * Friday and Saturday are closed (0 = Sunday … 6 = Saturday). Today only
 * counts while one of its times is still ahead. Public holidays are not blocked.
 */
export const meetingCalendarRules = {
  closedWeekdays: [5, 6] as readonly number[],
  monthsAhead: 1,
} as const;

/** Day and month names as written in Figma (Gregorian calendar, Latin digits). */
export const weekdayNames = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"] as const;
export const monthNames = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
] as const;

/* ---------- The request card ---------- */

export const meetingSteps = {
  /** Desktop stepper (three steps). */
  desktop: [
    { number: "01", label: "الموعد" },
    { number: "02", label: "بياناتك" },
    { number: "03", label: "التأكيد" },
  ],
  /** Mobile progress bar (four steps): "الخطوة 1 من 4" and the step label. */
  mobile: {
    count: (step: number, total: number) => `الخطوة ${step} من ${total}`,
    labels: ["اختر اليوم", "اختر الوقت", "بياناتك", "التأكيد"],
  },
} as const;

export const meetingScheduleContent = {
  title: "حدد موعد اجتماعك",
  /** Desktop: day and time on one step. Shortened from Figma (approved, not in Figma). */
  subtitleDesktop: "اختر اليوم والوقت المناسب لك.",
  /** Mobile step 1. Shortened from Figma (approved, not in Figma). */
  subtitleMobile: "اختر اليوم المناسب لك.",
  dayLabel: "اختر اليوم",
  /** Screen-reader names of the month arrows (not visible). */
  previousMonth: "الشهر السابق",
  nextMonth: "الشهر التالي",
  /** Screen-reader text while the calendar loads (not visible). */
  loadingDays: "جارٍ تحميل الأيام…",
  /** Desktop button that moves on to the details (client request, 2026-11-19). */
  next: "التالي",
  /** Approved, not in Figma (was "الأوقات المتاحة"). */
  timeLabel: "الوقت المفضل",
  /** Approved, not in Figma. */
  timeZoneLabel: "بتوقيت الرياض",
} as const;

/** Mobile step 2. */
export const meetingTimeStepContent = {
  title: "اختر الوقت",
  /** Shortened from Figma (approved, not in Figma). */
  subtitle: "اختر الوقت اللي يناسبك.",
  chosenDayLabel: "اليوم المختار",
  changeDay: "تغيير اليوم",
} as const;

/** Longest name, email and company the inputs accept (the backend caps them too). */
export const textMaxLength = 200;
/** Longest message the textareas accept. */
export const messageMaxLength = 2000;

export type MeetingFieldName = "fullName" | "email" | "phone" | "company" | "message";

export type MeetingField = {
  name: MeetingFieldName;
  label: string;
  placeholder: string;
  required: boolean;
  control: "text" | "email" | "tel" | "textarea";
  autoComplete: string;
  /** Latin content (email, phone) is typed and shown left to right. */
  ltr?: boolean;
  maxLength?: number;
};

/**
 * In reading order. From tablet up the first four sit two per row
 * (name | email, phone | company); on mobile they stack.
 */
export const meetingFields: MeetingField[] = [
  {
    name: "fullName",
    label: "الاسم الكامل",
    placeholder: "اكتب اسمك",
    required: true,
    control: "text",
    autoComplete: "name",
    maxLength: textMaxLength,
  },
  {
    name: "email",
    label: "البريد الإلكتروني",
    placeholder: "name@company.com",
    required: true,
    control: "email",
    autoComplete: "email",
    maxLength: textMaxLength,
    ltr: true,
  },
  {
    name: "phone",
    label: "رقم الجوال",
    placeholder: "+966 5X XXX XXXX",
    required: true,
    control: "tel",
    autoComplete: "tel",
    ltr: true,
    maxLength: phoneMaxLength,
  },
  {
    name: "company",
    label: "اسم المنشأة",
    placeholder: "اكتب اسم المنشأة",
    required: true,
    control: "text",
    autoComplete: "organization",
    maxLength: textMaxLength,
  },
  {
    name: "message",
    label: "ماذا تود مناقشته؟",
    placeholder: "اكتب نبذة عن المشكلة أو الاحتياج",
    required: false,
    control: "textarea",
    autoComplete: "off",
    maxLength: messageMaxLength,
  },
];

export const meetingDetailsContent = {
  title: "بياناتك",
  subtitle: "عرّفنا عليك وعلى منشأتك عشان نجهز للاجتماع.",
  /** Approved, not in Figma (was "موعدك"). */
  summaryLabel: "موعدك المفضل",
  change: "تغيير",
  /** Approved, not in Figma (was "تأكيد"). */
  submit: { label: "إرسال الطلب", loading: "جارٍ الإرسال…" },
  back: "رجوع",
  /** "بإرسال هذا النموذج فإنك توافق على سياسة الخصوصية." with the policy name linked. */
  privacyNote: {
    before: "بإرسال هذا النموذج فإنك توافق على ",
    link: { label: "سياسة الخصوصية", href: routes.privacy } satisfies NavLink,
    after: ".",
  },
} as const;

/** Shown in the card once the request has been received (Figma Step 3 / Step 4). */
export const meetingSubmittedContent = {
  /** From the mobile frame; the desktop frame said "تم حجز اجتماعك بنجاح." (approved change). */
  title: "تم استلام طلب الاجتماع",
  subtitle: "سيتواصل معك فريقنا لتأكيد الموعد.",
  /** Approved, not in Figma (were "التاريخ" / "الوقت"). */
  rows: { date: "التاريخ المفضل", time: "الوقت المفضل", email: "البريد الإلكتروني" },
  primaryAction: { label: "اكتشف حلولنا", href: solutionsHref } satisfies NavLink,
  secondaryAction: { label: "العودة إلى الرئيسية", href: routes.home } satisfies NavLink,
} as const;

/**
 * Validation messages. Name, email and phone format reuse the Contact page
 * wording; the rest was approved by the client on 2026-11-19 (not in Figma).
 */
export const meetingErrors = {
  dateRequired: "اختر اليوم المناسب.",
  timeRequired: "اختر الوقت المناسب.",
  nameRequired: contactFormErrors.nameRequired,
  emailRequired: contactFormErrors.emailRequired,
  emailInvalid: contactFormErrors.emailInvalid,
  phoneRequired: "اكتب رقم جوالك.",
  phoneInvalid: contactFormErrors.phoneInvalid,
  companyRequired: "اكتب اسم المنشأة.",
  questionRequired: "اكتب سؤالك.",
} as const;

/* ---------- "مو جاهز للاجتماع؟" section ---------- */

export type QuickMessageFieldName = "name" | "email" | "message";

export const quickMessageContent = {
  eyebrow: "عندك سؤال؟",
  heading: { firstLine: "مو جاهز للاجتماع؟", secondLine: "راسلنا بدالها." },
  description: "اسألنا أي شي عن تجربة عملائك، نقرأ كل رسالة ونرد عليك.",
  fields: [
    {
      name: "name",
      label: "الاسم",
      placeholder: "اكتب اسمك",
      required: true,
      control: "text",
      autoComplete: "name",
      maxLength: textMaxLength,
    },
    {
      name: "email",
      label: "البريد الإلكتروني",
      placeholder: "name@company.com",
      required: true,
      control: "email",
      autoComplete: "email",
      maxLength: textMaxLength,
      ltr: true,
    },
    {
      name: "message",
      label: "كيف نقدر نساعدك؟",
      placeholder: "اكتب سؤالك أو التحدي اللي تواجهه مع عملائك",
      required: true,
      control: "textarea",
      autoComplete: "off",
      maxLength: messageMaxLength,
    },
  ] satisfies (Omit<MeetingField, "name"> & { name: QuickMessageFieldName })[],
  submit: { label: "إرسال", loading: "جارٍ الإرسال…" },
  /** Shown above the button once a message is received (the approved Contact page title). */
  sent: "تم استلام رسالتك",
} as const;

/** Page metadata. The description reuses the hero copy until an approved one exists. */
export const bookMeetingMeta = {
  title: "احجز اجتماعًا",
  description: bookMeetingHeroContent.description,
} as const;
