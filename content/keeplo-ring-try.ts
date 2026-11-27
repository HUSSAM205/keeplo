/**
 * "جرّب Keeplo Ring بنفسك" page (/solutions/keeplo-ring/try).
 * Figma: desktop "Keeplo Ring - Try it (desktop)" 344:18210, mobile tabs
 * 367:22358 (Cashier) and 367:22528 (Customer).
 *
 * The interactive demo is NOT built yet: the devices hold a marked
 * placeholder, and the restart button and the stepper are shown inactive
 * (client decision, 2026-11-19). The demo will drive them later.
 */
import { routes, type NavLink } from "./navigation";

export type RingTryDeviceId = "cashier" | "customer";

export type RingTryDevice = {
  id: RingTryDeviceId;
  title: string;
  /** Mobile hint under the tabs; the title also labels the desktop device. */
  text: string;
};

export const ringTryMeta = {
  title: "جرّب Keeplo Ring بنفسك",
  description: "هذي محاكاة لطلب حقيقي. أنت الكاشير على التابلت، وأنت العميل على الجوال.",
};

export const ringTryContent = {
  tag: "تجربة حيّة",
  title: "جرّب Keeplo Ring بنفسك",
  /** Desktop subtitle. */
  description: "هذي محاكاة لطلب حقيقي. أنت الكاشير على التابلت، وأنت العميل على الجوال.",
  /** Mobile subtitle (the devices are tabs there). */
  mobileDescription: "أنت الكاشير وأنت العميل، بدّل بين الشاشتين.",
  /** Desktop stepper; step 1 is current until the demo drives it. */
  steps: ["سوِّ الطلب", "تابعه من الجوال", "اضغط «جاهز»"],
  devices: [
    { id: "cashier", title: "شاشة الكاشير", text: "هنا تسوي الطلب، وتضغط «جاهز» لما يخلص." },
    { id: "customer", title: "جوال العميل", text: "هنا تتابع طلبك، وجوالك يرن أول ما يجهز." },
  ] satisfies RingTryDevice[],
  /** Restarts the demo; disabled until the demo exists. */
  restart: "ابدأ من جديد",
  activate: { label: "فعّل Keeplo Ring لمنشأتك", href: `${routes.keeploRing}#pricing` } satisfies NavLink,
  /** The Ring logo leads back to the product page. */
  home: { label: "Keeplo Ring", href: routes.keeploRing } satisfies NavLink,
  /** Shown inside the device screens until the demo is embedded. */
  devicePlaceholder: {
    cashier: "[شاشة الكاشير التفاعلية تُضاف لاحقًا]",
    customer: "[جوال العميل التفاعلي يُضاف لاحقًا]",
  } satisfies Record<RingTryDeviceId, string>,
  a11y: {
    steps: "خطوات التجربة",
    tabs: "اختر الشاشة",
    home: "Keeplo Ring، صفحة المنتج",
  },
};
