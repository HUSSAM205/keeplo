/**
 * Contact Us page copy, taken from the approved Figma frames ("Contact Us -
 * Desktop (designed)" 266:17050, "Contact Us - iPhone 14 (390)" 383:21209 and
 * their Confirmation frames 266:17405 / 383:21335). Edit text here, not in the
 * components. Phone, email and social links live in ./contact.ts.
 */
import { phoneMaxLength } from "@/lib/phone";
import { contact } from "./contact";
import { routes, solutionsHref, type NavLink } from "./navigation";

export type ContactHeroContent = {
  /** H1: the first line is white, the second muted (Figma). */
  headline: { firstLine: string; secondLine: string };
  description: string;
};

export const contactHeroContent: ContactHeroContent = {
  headline: { firstLine: "تواصل معنا،", secondLine: "فريقنا يسمعك." },
  description: "عندك سؤال عن Keeplo أو حلولنا؟ أرسل لنا رسالتك وسيرد عليك فريقنا.",
};

export type ContactFieldName = "name" | "email" | "phone" | "company" | "message";

export type ContactField = {
  name: ContactFieldName;
  label: string;
  placeholder: string;
  required: boolean;
  control: "text" | "email" | "tel" | "textarea";
  /** Browser autofill hint. */
  autoComplete: string;
  /** Latin content (email, phone) is typed and shown left to right. */
  ltr?: boolean;
  maxLength?: number;
};

/**
 * In reading order. On desktop the first four sit two per row (name | email,
 * company | phone); on mobile Figma stacks them name, email, phone, company,
 * which the form reorders with CSS.
 */
export const contactFormFields: ContactField[] = [
  { name: "name", label: "الاسم الكامل", placeholder: "اكتب اسمك", required: true, control: "text", autoComplete: "name" },
  {
    name: "email",
    label: "البريد الإلكتروني",
    placeholder: "name@company.com",
    required: true,
    control: "email",
    autoComplete: "email",
    ltr: true,
  },
  {
    name: "company",
    label: "اسم المنشأة",
    placeholder: "اكتب اسم المنشأة",
    required: false,
    control: "text",
    autoComplete: "organization",
  },
  {
    name: "phone",
    label: "رقم الجوال",
    placeholder: "+966 5X XXX XXXX",
    required: false,
    control: "tel",
    autoComplete: "tel",
    ltr: true,
    maxLength: phoneMaxLength,
  },
  {
    name: "message",
    label: "رسالتك",
    placeholder: "اكتب رسالتك هنا",
    required: true,
    control: "textarea",
    autoComplete: "off",
  },
];

export const contactFormContent = {
  title: "أرسل لنا رسالتك",
  submit: "إرسال",
  /** "بإرسال هذا النموذج فإنك توافق على سياسة الخصوصية." with the policy name linked. */
  privacyNote: {
    before: "بإرسال هذا النموذج فإنك توافق على ",
    link: { label: "سياسة الخصوصية", href: routes.privacy } satisfies NavLink,
    after: ".",
  },
} as const;

/**
 * Validation messages. NOT from Figma: the design's error state only has the
 * placeholder "رسالة الخطأ". Wording approved by the client.
 */
export type ContactFormValues = Record<ContactFieldName, string>;

export const contactFormErrors = {
  nameRequired: "اكتب اسمك الكامل.",
  emailRequired: "اكتب بريدك الإلكتروني.",
  emailInvalid: "اكتب بريدًا إلكترونيًا صحيحًا، مثل name@company.com.",
  phoneInvalid: "اكتب رقم جوال صحيحًا مع مفتاح الدولة.",
  messageRequired: "اكتب رسالتك.",
} as const;

export type ContactChannel = {
  key: "email" | "phone";
  label: string;
  /** Approved value from ./contact.ts (Figma shows a placeholder). */
  value: string;
  href: string;
  /** Opens in a new tab (WhatsApp). */
  external?: boolean;
};

export const contactChannels: ContactChannel[] = [
  { key: "email", label: "البريد الإلكتروني", value: contact.email, href: `mailto:${contact.email}` },
  // The phone opens a WhatsApp chat (client request, 2026-11-20).
  { key: "phone", label: "رقم التواصل", value: contact.phoneDisplay, href: contact.whatsappHref, external: true },
];

/** Navy "book a meeting" card under the contact channels. */
export const contactMeetingPrompt = {
  title: "تريد مناقشة مشكلة بالتفصيل؟",
  action: { label: "احجز اجتماعًا", href: routes.bookMeeting } satisfies NavLink,
} as const;

/** Shown in place of the form once a message has been received (Figma "Confirmation"). */
export const contactConfirmationContent = {
  title: "تم استلام رسالتك",
  subtitle: "سيتواصل معك فريقنا عبر البريد الإلكتروني.",
  primaryAction: { label: "اكتشف حلولنا", href: solutionsHref } satisfies NavLink,
  secondaryAction: { label: "العودة إلى الرئيسية", href: routes.home } satisfies NavLink,
} as const;

/** Page metadata. The description reuses the hero copy until an approved one exists. */
export const contactMeta = {
  title: "تواصل معنا",
  description: contactHeroContent.description,
} as const;
