/*
 * Contract between the auth forms and a future backend.
 *
 * Every auth form takes an optional `action`: an async function (for
 * example a Next.js Server Action) that receives the validated values and
 * resolves to an `AuthActionResult`. On success the action is expected to
 * move the visitor on itself (e.g. `redirect()` to the portal or the next
 * step). On failure it returns the messages to show, normally picked from
 * `authMessages` in src/content/auth.ts.
 *
 * No page passes an action yet: there is no backend, so a valid submit
 * only runs the client checks and nothing else happens. Backend
 * requirements for wiring these up: docs/auth-backend.md.
 */

export type FieldErrors<Field extends string> = Partial<Record<Field, string>>;

export type AuthActionResult<Field extends string> =
  | { ok: true }
  | {
      ok: false;
      /** Messages shown under specific fields (e.g. wrong password). */
      fieldErrors?: FieldErrors<Field>;
      /** A message for the whole form (e.g. wrong verification code). */
      formError?: string;
    };

/**
 * Resolving to nothing (`void`) means the action is navigating away, e.g. a
 * Server Action that called `redirect()`: the form stays in its loading state.
 * A rejected promise (network failure, server crash) shows a generic form
 * message. See docs/auth-backend.md for what the backend must provide.
 */
export type AuthAction<Values extends object> = (
  values: Values,
) => Promise<AuthActionResult<Extract<keyof Values, string>> | void>;

export type LoginValues = { email: string; password: string };

export type SignupValues = {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  /** Pricing plan the visitor came from (?plan=<id>), or "" when none. */
  plan: string;
  /** "أوافق على الشروط والأحكام وسياسة الخصوصية" is ticked. */
  terms: boolean;
};

export type EmailValues = { email: string };

export type CodeValues = { code: string };

export type NewPasswordValues = { newPassword: string; confirmPassword: string };

/** Asks the backend to send a new verification code. */
export type ResendCodeAction = () => Promise<{ ok: true } | { ok: false; formError?: string }>;
