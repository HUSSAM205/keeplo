import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { buttonClassName } from "@/components/ui/Button";
import { textLinkClass } from "@/components/ui/form-control";
import { CheckIcon, LockIcon, MailIcon } from "@/components/ui/icons";
import { authLegalNote, authShared, type AuthHeadingContent, type AuthPromptLink } from "@/content/auth";
import type { NavLink } from "@/content/navigation";
import { stylisticAlternates } from "@/lib/typography";

/* Building blocks of the auth cards (Figma "Login card" and its siblings). */

const badges = {
  lock: { className: "bg-surface-accent-navy", icon: <LockIcon className="size-6" /> },
  mail: { className: "bg-surface-accent-navy", icon: <MailIcon className="size-6" /> },
  success: { className: "bg-brand-tertiary", icon: <CheckIcon className="h-3 w-4" /> },
} as const;

/** Optional badge, H1 title, subtitle and (verification screens) the email the code went to. */
export function AuthHeading({
  content,
  badge,
  email,
  style,
}: {
  content: AuthHeadingContent;
  badge?: keyof typeof badges;
  email?: string;
  style?: CSSProperties;
}) {
  return (
    <div data-reveal="" style={style} className="flex w-full flex-col items-center gap-xs text-center">
      {badge && (
        <span
          aria-hidden="true"
          className={`mb-2xs grid size-12 place-items-center rounded-full text-brand-primary ${badges[badge].className}`}
        >
          {badges[badge].icon}
        </span>
      )}
      <h1 style={stylisticAlternates} className="type-display-sm-bold text-text-primary">
        {content.title}
      </h1>
      <p className="type-body-md-regular text-text-secondary">{content.subtitle}</p>
      {email && (
        <p dir="ltr" className="type-body-md-semibold break-all text-text-primary">
          {email}
        </p>
      )}
    </div>
  );
}

function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="size-4 animate-spin rounded-full border-2 border-white/35 border-t-white motion-reduce:animate-[spin_1.5s_linear_infinite]"
    />
  );
}

/** Full-width primary submit button; shows the Figma "Loading" variant while the form is sent. */
export function AuthSubmitButton({ label, loadingLabel, loading }: { label: string; loadingLabel: string; loading: boolean }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className={buttonClassName("primary", "md", "w-full disabled:pointer-events-none")}
    >
      {loading && <Spinner />}
      <span className="type-button-lg">{loading ? loadingLabel : label}</span>
    </button>
  );
}

/** Full-width primary link (e.g. "تسجيل الدخول" after the password changed). */
export function AuthButtonLink({ link, style }: { link: NavLink; style?: CSSProperties }) {
  return (
    <Link data-reveal="" style={style} href={link.href} className={buttonClassName("primary", "md", "w-full")}>
      <span className="type-button-lg">{link.label}</span>
    </Link>
  );
}

/** "ليس لديك حساب؟ إنشاء حساب" style line. */
export function AuthPrompt({ content, children }: { content: AuthPromptLink | { prompt: string }; children?: ReactNode }) {
  return (
    <p className="flex flex-wrap items-center justify-center gap-2xs text-center">
      <span className="type-body-sm-regular text-text-secondary">{content.prompt}</span>
      {"link" in content ? (
        <Link href={content.link.href} className={`type-body-sm-semibold ${textLinkClass}`}>
          {content.link.label}
        </Link>
      ) : (
        children
      )}
    </p>
  );
}

/** "→ العودة إلى تسجيل الدخول". */
export function BackToLogin() {
  return (
    <Link href={authShared.backToLogin.href} className={`type-body-sm-semibold ${textLinkClass}`}>
      {authShared.backToLogin.label}
    </Link>
  );
}

/* Google "G" mark (Figma "logo googleg 48dp", 20×20). */
function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" className="size-5 shrink-0">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

/**
 * "أو" divider and the Google button (Figma "Button / Google").
 * Google sign-in isn't connected yet (needs OAuth on the backend): the button
 * is shown as designed and does nothing until `onGoogle` is passed.
 */
export function AuthAlternatives({ googleLabel, onGoogle, style }: { googleLabel: string; onGoogle?: () => void; style?: CSSProperties }) {
  return (
    <div data-reveal="" style={style} className="flex w-full flex-col gap-xl">
      <div className="flex items-center gap-md" role="presentation">
        <span className="h-px flex-1 bg-border-default" />
        <span className="type-body-sm-regular text-text-tertiary">{authShared.orDivider}</span>
        <span className="h-px flex-1 bg-border-default" />
      </div>
      <button
        type="button"
        onClick={onGoogle}
        className={
          "flex h-12 w-full items-center justify-center gap-sm rounded-full border border-border-strong bg-surface-primary px-xl " +
          "type-body-md-semibold text-text-primary transition-colors duration-200 ease-out hover:bg-surface-subtle active:bg-navy-50 " +
          "focus-visible:shadow-[0_0_0_3px_var(--navy-300)] focus-visible:outline-none"
        }
      >
        <GoogleIcon />
        {googleLabel}
      </button>
    </div>
  );
}

/** "بالمتابعة، أنت توافق على الشروط والأحكام وسياسة الخصوصية." under a rule. */
export function AuthLegal({ style }: { style?: CSSProperties }) {
  const note = authLegalNote;
  const link = "underline underline-offset-2 " + textLinkClass;
  return (
    <div data-reveal="" style={style} className="flex w-full flex-col gap-xl">
      <hr className="border-border-default" />
      <p className="text-center type-body-xs-regular text-text-tertiary">
        {note.before}
        <Link href={note.terms.href} className={link}>
          {note.terms.label}
        </Link>
        {note.between}
        <Link href={note.privacy.href} className={link}>
          {note.privacy.label}
        </Link>
        {note.after}
      </p>
    </div>
  );
}

export type AuthNotice = { tone: "error" | "success"; message: string };

/**
 * Form-level message of every auth form: the Figma "Alert" when there is a
 * notice (e.g. wrong code, request failed), plus a hidden live region so
 * screen readers announce it, or `announcement` (server field errors), as
 * soon as it appears. Pass `error` for a plain error message or `notice`
 * for either tone. `id` lets a control point at the alert with
 * aria-describedby.
 */
export function AuthFormAlert({
  id,
  error,
  notice = error ? { tone: "error", message: error } : null,
  announcement,
}: {
  id?: string;
  error?: string;
  notice?: AuthNotice | null;
  announcement?: string;
}) {
  return (
    <>
      {notice && (
        <div id={id} className="flex w-full justify-center">
          <AuthAlert tone={notice.tone}>{notice.message}</AuthAlert>
        </div>
      )}
      <p role="status" aria-live="polite" className="sr-only">
        {notice?.message ?? announcement}
      </p>
    </>
  );
}

/** Figma "Alert" (Error / Success): round icon and a one-line message. */
export function AuthAlert({ tone, children }: { tone: "error" | "success"; children: ReactNode }) {
  const error = tone === "error";
  return (
    <p className={`flex items-center justify-center gap-sm type-body-sm-semibold ${error ? "text-text-error" : "text-text-success"}`}>
      <span
        aria-hidden="true"
        className={`grid size-6 shrink-0 place-items-center rounded-full text-text-inverse ${error ? "bg-status-error" : "bg-status-success"}`}
      >
        {error ? (
          <svg viewBox="0 0 24 24" className="size-6" focusable="false">
            <path d="M12 7v6M12 16.5v.5" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
          </svg>
        ) : (
          <CheckIcon className="h-2 w-2.5" />
        )}
      </span>
      {children}
    </p>
  );
}
