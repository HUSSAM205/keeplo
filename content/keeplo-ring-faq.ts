/**
 * Keeplo Ring FAQ (Figma "07 FAQ" 363:19689, mobile "08 FAQ · Mobile" 338:16394).
 * Edit questions and answers here: add, remove or reorder items freely; the
 * accordion updates on its own.
 *
 * Only the first answer exists in Figma. The others are `null` and show a
 * marked placeholder until the real answers are written; never guess them.
 */
import { routes, type NavLink } from "./navigation";

export type FaqItem = {
  question: string;
  /** null = not written yet: shows `answerPlaceholder`. */
  answer: string | null;
};

export type FaqContent = {
  eyebrow: string;
  headline: { firstLine: string; secondLine: string };
  /** In display order. */
  items: FaqItem[];
  /** Index of the item open when the page loads (Figma: the first); null for none. */
  initiallyOpen: number | null;
  answerPlaceholder: string;
  /** "سؤالك مو موجود؟" card. */
  contact: {
    title: string;
    text: string;
    primaryAction: NavLink;
    secondaryAction: NavLink;
  };
};

export const ringFaqContent: FaqContent = {
  eyebrow: "الأسئلة الشائعة",
  headline: { firstLine: "عندك سؤال؟", secondLine: "غالبًا جوابه هنا." },
  items: [
    {
      question: "هل يحتاج العميل يحمّل تطبيق؟",
      answer: "لا. يمسح الكود اللي على الفاتورة بكاميرا جواله، وتفتح له صفحة طلبه على طول. بدون تطبيق وبدون حساب.",
    },
    { question: "كيف يعرف العميل إن طلبه جاهز؟", answer: null },
    { question: "هل يشتغل مع نظام الطلبات اللي عندي؟", answer: null },
    { question: "كيف أفعّل الخدمة لمنشأتي؟", answer: null },
    { question: "الاشتراك شهري ولا سنوي؟ ويتجدد تلقائي؟", answer: null },
    { question: "كيف ألغي الاشتراك أو أطلب دعم؟", answer: null },
  ],
  initiallyOpen: 0,
  answerPlaceholder: "[الإجابة تُضاف لاحقًا]",
  contact: {
    title: "سؤالك مو موجود؟",
    text: "اكتب لنا أو احجز اجتماع قصير، وفريقنا يرد عليك.",
    primaryAction: { label: "تواصل معنا", href: routes.contact },
    secondaryAction: { label: "احجز اجتماع", href: routes.bookMeeting },
  },
};
