import { contactFormErrors, type ContactFieldName, type ContactFormValues } from "@/content/contact-page";
import { isValidPhone } from "@/lib/phone";

/*
 * Contact form rules (approved by the client):
 *   name, email, message  required
 *   email                 must look like an address
 *   phone                 optional; when given it must include the country
 *                         code ("+" or "00"), 8 to 15 digits (src/lib/phone.ts,
 *                         same rule as sign-up)
 *   company               optional, no rule
 */

export type ContactFormErrors = Partial<Record<ContactFieldName, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactField(name: ContactFieldName, rawValue: string): string | undefined {
  const value = rawValue.trim();
  switch (name) {
    case "name":
      return value ? undefined : contactFormErrors.nameRequired;
    case "email":
      if (!value) return contactFormErrors.emailRequired;
      return emailPattern.test(value) ? undefined : contactFormErrors.emailInvalid;
    case "phone":
      return !value || isValidPhone(value) ? undefined : contactFormErrors.phoneInvalid;
    case "message":
      return value ? undefined : contactFormErrors.messageRequired;
    default:
      return undefined;
  }
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  for (const name of Object.keys(values) as ContactFieldName[]) {
    const error = validateContactField(name, values[name]);
    if (error) errors[name] = error;
  }
  return errors;
}
