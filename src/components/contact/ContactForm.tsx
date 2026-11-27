"use client";

import Link from "next/link";
import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  contactFormContent,
  contactFormFields,
  type ContactField,
  type ContactFieldName,
  type ContactFormValues,
} from "@/content/contact-page";
import { buttonClassName } from "@/components/ui/Button";
import { inputControlClass } from "@/components/ui/form-control";
import { ArrowUpLeftIcon } from "@/components/ui/icons";
import { normalizePhone } from "@/lib/phone";
import { stylisticAlternates } from "@/lib/typography";
import { validateContactField, validateContactForm, type ContactFormErrors } from "./validate-contact";

/*
 * "أرسل لنا رسالتك" form (Figma "Form card": desktop 266:17050, mobile
 * 383:21209; field states from the "Form field" component set 238:10251).
 *
 * Frontend and validation only. Checks run on submit; after that, a field
 * with an error is re-checked as the visitor edits it. A valid submit calls
 * `onValidSubmit`, which nothing passes yet: there is no backend, so the form
 * deliberately sends nothing and shows no success state.
 *
 * Fields: name | email and company | phone side by side from tablet up;
 * stacked on mobile as name, email, phone, company (Figma order).
 */

const fieldNames = contactFormFields.map((field) => field.name);

function readValues(form: HTMLFormElement): ContactFormValues {
  const data = new FormData(form);
  return Object.fromEntries(fieldNames.map((name) => [name, String(data.get(name) ?? "")])) as ContactFormValues;
}


function Field({ field, error, className = "" }: { field: ContactField; error?: string; className?: string }) {
  const id = `contact-${field.name}`;
  const errorId = `${id}-error`;
  const shared = {
    id,
    name: field.name,
    placeholder: field.placeholder,
    required: field.required,
    autoComplete: field.autoComplete,
    maxLength: field.maxLength,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    // Latin values read left to right but stay on the right edge, like the other fields.
    ...(field.ltr && { dir: "ltr" as const }),
  };

  return (
    <div className={`flex flex-col gap-xs ${className}`}>
      <label htmlFor={id} className="flex items-center gap-2xs self-start type-body-sm-semibold text-text-primary">
        {field.label}
        {field.required && (
          <span aria-hidden="true" className="text-text-brand">
            *
          </span>
        )}
      </label>
      {field.control === "textarea" ? (
        <textarea {...shared} rows={3} className={`${inputControlClass} min-h-[120px] resize-y py-sm`} />
      ) : (
        <input
          {...shared}
          type={field.control}
          inputMode={field.control === "tel" ? "tel" : undefined}
          className={`${inputControlClass} h-12 ${field.ltr ? "text-end" : ""}`}
        />
      )}
      {error && (
        <p id={errorId} className="type-body-xs-regular text-text-error">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm({
  titleId,
  onValidSubmit,
}: {
  titleId: string;
  /** For the future API call. Not passed today, so a valid form goes nowhere. */
  onValidSubmit?: (values: ContactFormValues) => void;
}) {
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const content = contactFormContent;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = readValues(event.currentTarget);
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);

    const firstInvalid = fieldNames.find((name) => nextErrors[name]);
    if (firstInvalid) {
      // The field's error is its description, so screen readers read it on focus.
      event.currentTarget.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    // The phone is sent as "+966551234567", whatever spacing or digits were typed.
    onValidSubmit?.({ ...values, phone: normalizePhone(values.phone) });
  }

  /** Once a field shows an error, re-check it on every edit so the message clears as soon as it is fixed. */
  function handleChange(event: ChangeEvent<HTMLFormElement>) {
    const target = event.target as unknown as HTMLInputElement | HTMLTextAreaElement;
    const name = target.name as ContactFieldName;
    if (!errors[name]) return;
    setErrors((current) => ({ ...current, [name]: validateContactField(name, target.value) }));
  }

  return (
    <form
      // Post, so a submit before the JavaScript runs never puts personal data in the URL.
      method="post"
      noValidate
      aria-labelledby={titleId}
      onSubmit={handleSubmit}
      onChange={handleChange}
      className="flex flex-col gap-lg md:gap-xl"
    >
      <h2 id={titleId} style={stylisticAlternates} className="type-display-md-bold text-text-primary md:type-display-xs-bold">
        {content.title}
      </h2>

      <div className="grid gap-lg md:grid-cols-2 md:gap-x-md md:gap-y-xl">
        {contactFormFields.map((field) => (
          <Field
            key={field.name}
            field={field}
            error={errors[field.name]}
            className={
              field.control === "textarea"
                ? "max-md:order-2 md:col-span-2"
                : field.name === "company"
                  ? "max-md:order-1"
                  : ""
            }
          />
        ))}
      </div>

      {/* Mobile: full-width button, then the note. From tablet: note at the start, button at the end. */}
      <div className="flex flex-col-reverse gap-md max-md:pt-2xs md:flex-row md:items-center md:justify-between">
        <p className="type-body-xs-regular text-text-tertiary max-md:text-center">
          {content.privacyNote.before}
          <Link
            href={content.privacyNote.link.href}
            className="rounded-xs text-text-link underline underline-offset-2 hover:text-coral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800"
          >
            {content.privacyNote.link.label}
          </Link>
          {content.privacyNote.after}
        </p>
        <button type="submit" className={buttonClassName("primary", "md-lg", "max-md:w-full")}>
          <span className="type-button-lg">{content.submit}</span>
          <ArrowUpLeftIcon className="hidden size-5 md:block" />
        </button>
      </div>
    </form>
  );
}
