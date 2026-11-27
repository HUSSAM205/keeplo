/*
 * Phone and digit helpers shared by the sign-up and Contact forms.
 *
 * Rule (client decision, 2026-11-19): a phone number must include its
 * country code, written with "+" or "00" (e.g. +966 5X XXX XXXX), then 8 to
 * 15 digits in all. Spaces, dashes, dots and brackets are allowed while
 * typing; Arabic-Indic and Persian digits are accepted. Forms send the
 * normalised value, e.g. "+966551234567" (E.164).
 */

/** Longest value the phone inputs accept (digits plus spacing). */
export const phoneMaxLength = 20;

/** Arabic-Indic (٠–٩) and Eastern Arabic / Persian (۰–۹) digits to Latin. */
export function toLatinDigits(value: string) {
  return value
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0));
}

/** "+٩٦٦ 55 (123) 45-67" or "00966 55 123 4567" → "+966551234567". */
export function normalizePhone(value: string) {
  const phone = toLatinDigits(value.trim()).replace(/[\s\-().]/g, "");
  return phone.startsWith("00") ? `+${phone.slice(2)}` : phone;
}

/** True for a normalised number with its country code. */
export function isValidPhone(value: string) {
  return /^\+\d{8,15}$/.test(normalizePhone(value));
}
