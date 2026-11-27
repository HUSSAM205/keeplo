/**
 * Copy for the authentication screens, taken from the Figma frames in the
 * "UI Design" page: Log In 260:13416, Sign Up 260:13705, Verification
 * 260:13791, Forgot Password 260:13850, Reset Code 260:13901, New Password
 * 260:13962, Password Changed 260:14022, and their states in the "Auth
 * states" section 266:15267. Edit text here, not in the components.
 */
import { phoneMaxLength } from "@/lib/phone";
import { routes, type NavLink } from "./navigation";

/* ------------------------------------------------------------------ */
/* Shared                                                             */
/* ------------------------------------------------------------------ */

export const authShared = {
  backHome: { label: "→ العودة إلى الرئيسية", href: routes.home } satisfies NavLink,
  backToLogin: { label: "→ العودة إلى تسجيل الدخول", href: routes.login } satisfies NavLink,
  orDivider: "أو",
  /** Accessible labels for controls with no visible text (not in Figma). */
  a11y: {
    showPassword: "إظهار كلمة المرور",
    hidePassword: "إخفاء كلمة المرور",
    codeGroup: "رمز التحقق",
    codeDigit: (position: number, total: number) => `الرقم ${position} من ${total}`,
  },
} as const;

/** "بالمتابعة، أنت توافق على الشروط والأحكام وسياسة الخصوصية." with both policy names linked. */
export const authLegalNote = {
  before: "بالمتابعة، أنت توافق على ",
  terms: { label: "الشروط والأحكام", href: routes.terms } satisfies NavLink,
  between: " و",
  privacy: { label: "سياسة الخصوصية", href: routes.privacy } satisfies NavLink,
  after: ".",
} as const;

/* ------------------------------------------------------------------ */
/* Fields                                                             */
/* ------------------------------------------------------------------ */

export type AuthFieldName = "fullName" | "email" | "phone" | "password" | "newPassword" | "confirmPassword";

export type AuthField = {
  name: AuthFieldName;
  label: string;
  placeholder: string;
  type: "text" | "email" | "tel" | "password";
  /** Browser autofill hint. */
  autoComplete: string;
  /**
   * Latin content (email, phone, passwords) is typed and shown left to right,
   * still aligned to the right edge like the other fields.
   */
  ltr?: boolean;
  /** Help text under the input (stays under the error message when there is one). */
  hint?: string;
  maxLength?: number;
};

/**
 * Password rule hint (NOT in Figma; added so visitors know what "اختر كلمة
 * مرور أقوى." asks for). Matches `isStrongPassword` in src/lib/auth/validate.ts.
 */
export const passwordHint = "8 أحرف على الأقل، فيها حروف وأرقام.";

export const authFields = {
  fullName: { name: "fullName", label: "الاسم الكامل", placeholder: "اكتب اسمك", type: "text", autoComplete: "name" },
  email: {
    name: "email",
    label: "البريد الإلكتروني",
    placeholder: "name@company.com",
    type: "email",
    autoComplete: "email",
    ltr: true,
  },
  phone: {
    name: "phone",
    label: "رقم الجوال",
    placeholder: "+966 5X XXX XXXX",
    type: "tel",
    autoComplete: "tel",
    ltr: true,
    maxLength: phoneMaxLength,
  },
  loginPassword: {
    name: "password",
    label: "كلمة المرور",
    placeholder: "أدخل كلمة المرور",
    type: "password",
    ltr: true,
    autoComplete: "current-password",
  },
  signupPassword: {
    name: "password",
    label: "كلمة المرور",
    placeholder: "أنشئ كلمة مرور",
    type: "password",
    ltr: true,
    autoComplete: "new-password",
    hint: passwordHint,
  },
  newPassword: {
    name: "newPassword",
    label: "كلمة المرور الجديدة",
    placeholder: "أدخل كلمة المرور الجديدة",
    type: "password",
    ltr: true,
    autoComplete: "new-password",
    hint: passwordHint,
  },
  confirmPassword: {
    name: "confirmPassword",
    label: "تأكيد كلمة المرور",
    placeholder: "أعد كتابة كلمة المرور",
    type: "password",
    ltr: true,
    autoComplete: "new-password",
  },
} as const satisfies Record<string, AuthField>;

/* ------------------------------------------------------------------ */
/* Messages                                                           */
/* ------------------------------------------------------------------ */

/**
 * Error and status messages.
 *
 * `fromFigma`: wording shown in the "Auth states" frames. The server ones
 * (wrong password, unknown email, wrong code, code resent) are shown only
 * when a future API returns them.
 *
 * `proposed`: NOT in Figma, written for the client-side checks the frames
 * don't cover (empty fields, phone format, terms, incomplete code).
 * Awaiting client approval.
 */
export const authMessages = {
  fromFigma: {
    emailInvalid: "أدخل بريد إلكتروني صحيح.",
    passwordWeak: "اختر كلمة مرور أقوى.",
    passwordMismatch: "كلمتا المرور غير متطابقتين.",
    wrongPassword: "كلمة المرور غير صحيحة.",
    emailNotFound: "ما لقينا حساب مرتبط بهذا البريد.",
    wrongCode: "الرمز غير صحيح، تأكد منه وحاول مرة ثانية.",
    codeResent: "أرسلنا رمز جديد إلى بريدك.",
  },
  proposed: {
    fullNameRequired: "أدخل اسمك الكامل.",
    emailRequired: "أدخل بريدك الإلكتروني.",
    phoneRequired: "أدخل رقم جوالك.",
    phoneInvalid: "أدخل رقم جوال صحيح مع مفتاح الدولة.",
    passwordRequired: "أدخل كلمة المرور.",
    confirmPasswordRequired: "أعد كتابة كلمة المرور.",
    termsRequired: "وافق على الشروط والأحكام وسياسة الخصوصية للمتابعة.",
    codeIncomplete: "أدخل الرمز كاملًا.",
    /**
     * Request didn't go through (network down, server error). Added with the
     * auth review fixes; wording approved 2026-11-19.
     */
    requestFailed: "تعذّر إرسال الطلب، تأكد من اتصالك وحاول مرة ثانية.",
  },
} as const;

/* ------------------------------------------------------------------ */
/* Screens                                                            */
/* ------------------------------------------------------------------ */

export type AuthHeadingContent = {
  /** The page's H1. */
  title: string;
  subtitle: string;
};

export type AuthPromptLink = {
  /** Plain text before the link, e.g. "ليس لديك حساب؟". */
  prompt: string;
  link: NavLink;
};

export const loginContent = {
  heading: { title: "تسجيل الدخول", subtitle: "ادخل إلى حسابك لإدارة اشتراكاتك وفواتيرك." },
  forgotPassword: { label: "نسيت كلمة المرور؟", href: routes.forgotPassword } satisfies NavLink,
  submit: { label: "تسجيل الدخول", loading: "جارٍ تسجيل الدخول…" },
  signupPrompt: { prompt: "ليس لديك حساب؟", link: { label: "إنشاء حساب", href: routes.signup } },
  google: "المتابعة باستخدام Google",
} as const satisfies {
  heading: AuthHeadingContent;
  forgotPassword: NavLink;
  submit: { label: string; loading: string };
  signupPrompt: AuthPromptLink;
  google: string;
};

export const signupContent = {
  heading: { title: "إنشاء حساب", subtitle: "حساب واحد لإدارة اشتراكاتك في حلول Keeplo." },
  /**
   * "أوافق على الشروط والأحكام وسياسة الخصوصية", with both policy names
   * linked so visitors can read them before agreeing (approved 2026-11-19).
   * The links open in a new tab, so what was typed in the form isn't lost.
   */
  terms: {
    before: "أوافق على ",
    terms: authLegalNote.terms,
    between: " و",
    privacy: authLegalNote.privacy,
  },
  submit: { label: "إنشاء الحساب", loading: "جارٍ إنشاء الحساب…" },
  loginPrompt: { prompt: "لديك حساب؟", link: { label: "تسجيل الدخول", href: routes.login } },
  google: "التسجيل باستخدام Google",
} as const;

/** Shared by "تأكيد حسابك" (after sign-up) and "أدخل رمز التحقق" (password reset). */
export const codeLength = 6;

export const resendContent = {
  prompt: "لم يصلك الرمز؟",
  action: "إعادة الإرسال",
  /** Shown while the resend link is locked, e.g. "إعادة الإرسال بعد 00:45". */
  countdown: (time: string) => `إعادة الإرسال بعد ${time}`,
  /** Seconds before another code can be requested (Figma shows 00:45). */
  cooldownSeconds: 45,
} as const;

export const verifyAccountContent = {
  heading: { title: "تأكيد حسابك", subtitle: "أدخل رمز التحقق الذي أرسلناه إلى بريدك الإلكتروني." },
  submit: { label: "تأكيد الحساب", loading: "جارٍ التأكيد…" },
} as const;

export const forgotPasswordContent = {
  heading: {
    title: "نسيت كلمة المرور؟",
    subtitle: "أدخل بريدك الإلكتروني وسنرسل لك رمز التحقق لإعادة تعيين كلمة المرور.",
  },
  submit: { label: "إرسال الرمز", loading: "جارٍ الإرسال…" },
} as const;

export const resetCodeContent = {
  heading: { title: "أدخل رمز التحقق", subtitle: "أرسلنا رمز التحقق إلى بريدك الإلكتروني." },
  submit: { label: "تحقق من الرمز", loading: "جارٍ التحقق…" },
} as const;

export const newPasswordContent = {
  heading: { title: "كلمة مرور جديدة", subtitle: "اختر كلمة مرور جديدة لحسابك." },
  submit: { label: "حفظ كلمة المرور", loading: "جارٍ الحفظ…" },
} as const;

export const passwordChangedContent = {
  heading: { title: "تم تغيير كلمة المرور", subtitle: "تقدر الحين تسجّل دخولك بكلمة المرور الجديدة." },
  action: { label: "تسجيل الدخول", href: routes.login } satisfies NavLink,
} as const;

/** Page metadata. Descriptions reuse each screen's subtitle; all auth pages are noindex. */
export const authMeta = {
  login: { path: routes.login, title: loginContent.heading.title, description: loginContent.heading.subtitle },
  signup: { path: routes.signup, title: signupContent.heading.title, description: signupContent.heading.subtitle },
  verifyAccount: {
    path: routes.verifyAccount,
    title: verifyAccountContent.heading.title,
    description: verifyAccountContent.heading.subtitle,
  },
  forgotPassword: {
    path: routes.forgotPassword,
    title: forgotPasswordContent.heading.title,
    description: forgotPasswordContent.heading.subtitle,
  },
  resetCode: {
    path: routes.resetCode,
    title: resetCodeContent.heading.title,
    description: resetCodeContent.heading.subtitle,
  },
  resetPassword: {
    path: routes.resetPassword,
    title: newPasswordContent.heading.title,
    description: newPasswordContent.heading.subtitle,
  },
  passwordChanged: {
    path: routes.passwordChanged,
    title: passwordChangedContent.heading.title,
    description: passwordChangedContent.heading.subtitle,
  },
} as const;
