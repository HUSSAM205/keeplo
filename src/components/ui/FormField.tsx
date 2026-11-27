"use client";

import { useId } from "react";
import { inputControlClass } from "./form-control";

/*
 * Labelled text input or textarea (Figma "Form field" component set
 * 238:10251) with the coral "*" on required fields. The error message is the
 * control's description, so screen readers read it with the field.
 * `data-field` lets useAuthForm focus the first field with an error.
 */

export type FormFieldContent = {
  name: string;
  label: string;
  placeholder: string;
  required: boolean;
  control: "text" | "email" | "tel" | "textarea";
  autoComplete: string;
  /** Latin content (email, phone) is typed and shown left to right. */
  ltr?: boolean;
  maxLength?: number;
};

export function FormField({
  field,
  error,
  defaultValue,
  readOnly,
  className = "",
}: {
  field: FormFieldContent;
  error?: string;
  defaultValue?: string;
  readOnly?: boolean;
  className?: string;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const shared = {
    id,
    name: field.name,
    "data-field": field.name,
    placeholder: field.placeholder,
    required: field.required,
    autoComplete: field.autoComplete,
    maxLength: field.maxLength,
    defaultValue,
    readOnly,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    // Latin values read left to right but stay on the right edge, like the other fields.
    ...(field.ltr && { dir: "ltr" as const, spellCheck: false }),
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
          inputMode={field.control === "tel" ? "tel" : field.control === "email" ? "email" : undefined}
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
