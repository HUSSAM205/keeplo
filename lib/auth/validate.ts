import { authMessages, codeLength } from "@/content/auth";
import { isValidPhone, normalizePhone, toLatinDigits } from "@/lib/phone";
import type { CodeValues, EmailValues, FieldErrors, LoginValues, NewPasswordValues, SignupValues } from "./types";

/*
 * Client-side checks for the auth forms. They only catch input mistakes;
 * whether an email exists, a password is right or a code is valid is for
 * the backend to decide.
 *
 *   email      required, must look like an address
 *   phone      required on sign-up; must include the country code ("+" or
 *              "00"), 8 to 15 digits (src/lib/phone.ts, same rule as the
 *              Contact form)
 *   password   on sign-up and reset: at least 8 characters with at least
 *              one letter and one digit; on log-in: only required
 *   code       exactly `codeLength` digits
 */

const { fromFigma, proposed } = authMessages;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const minPasswordLength = 8;

export function checkEmail(value: string) {
  const email = value.trim();
  if (!email) return proposed.emailRequired;
  return emailPattern.test(email) ? undefined : fromFigma.emailInvalid;
}

export function checkPhone(value: string) {
  if (!normalizePhone(value)) return proposed.phoneRequired;
  return isValidPhone(value) ? undefined : proposed.phoneInvalid;
}

export function isStrongPassword(value: string) {
  return value.length >= minPasswordLength && /\p{L}/u.test(value) && /\d/.test(toLatinDigits(value));
}

export function checkNewPassword(value: string) {
  if (!value) return proposed.passwordRequired;
  return isStrongPassword(value) ? undefined : fromFigma.passwordWeak;
}

/** Drops fields without an error, so `Object.keys(errors).length` means "has errors". */
export function compact<F extends string>(errors: Record<F, string | undefined>): FieldErrors<F> {
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message)) as FieldErrors<F>;
}

export function validateLogin(values: LoginValues) {
  return compact({
    email: checkEmail(values.email),
    password: values.password ? undefined : proposed.passwordRequired,
  });
}

export function validateSignup(values: SignupValues) {
  return compact<keyof SignupValues>({
    fullName: values.fullName.trim() ? undefined : proposed.fullNameRequired,
    email: checkEmail(values.email),
    phone: checkPhone(values.phone),
    password: checkNewPassword(values.password),
    plan: undefined,
    terms: values.terms ? undefined : proposed.termsRequired,
  });
}

export function validateEmail(values: EmailValues) {
  return compact({ email: checkEmail(values.email) });
}

export function validateCode(values: CodeValues) {
  return compact({
    code: new RegExp(`^\\d{${codeLength}}$`).test(values.code) ? undefined : proposed.codeIncomplete,
  });
}

export function validateNewPassword(values: NewPasswordValues) {
  return compact({
    newPassword: checkNewPassword(values.newPassword),
    confirmPassword: !values.confirmPassword
      ? proposed.confirmPasswordRequired
      : values.confirmPassword === values.newPassword
        ? undefined
        : fromFigma.passwordMismatch,
  });
}
