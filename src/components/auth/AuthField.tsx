"use client";

import { useId, useState } from "react";
import { inputControlClass } from "@/components/ui/form-control";
import { EyeIcon, EyeOffIcon } from "@/components/ui/icons";
import { authShared, type AuthField as AuthFieldContent } from "@/content/auth";

/*
 * Labelled input of the auth forms (Figma "Form field", Type = Text /
 * Password). Password fields get the eye button at the inline end (left)
 * to show or hide what was typed. The error message is the input's
 * description, so screen readers read it with the field.
 */
export function AuthField({
  field,
  error,
  defaultValue,
  readOnly,
}: {
  field: AuthFieldContent;
  error?: string;
  defaultValue?: string;
  readOnly?: boolean;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [error && errorId, field.hint && hintId].filter(Boolean).join(" ") || undefined;
  const isPassword = field.type === "password";
  const [visible, setVisible] = useState(false);

  return (
    <div className="flex w-full flex-col gap-xs">
      <label htmlFor={id} className="self-start type-body-sm-semibold text-text-primary">
        {field.label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={field.name}
          data-field={field.name}
          type={isPassword && visible ? "text" : field.type}
          inputMode={field.type === "tel" ? "tel" : field.type === "email" ? "email" : undefined}
          autoComplete={field.autoComplete}
          maxLength={field.maxLength}
          placeholder={field.placeholder}
          defaultValue={defaultValue}
          readOnly={readOnly}
          required
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          // Latin values read left to right but stay on the right edge, like the other fields.
          dir={field.ltr ? "ltr" : undefined}
          spellCheck={isPassword || field.ltr ? false : undefined}
          // Room for the eye button, which sits at the page's inline end (left):
          // that's the input's start in an LTR input and its end otherwise.
          className={`${inputControlClass} h-12 ${field.ltr ? "text-end" : ""} ${isPassword ? (field.ltr ? "ps-12" : "pe-12") : ""}`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((shown) => !shown)}
            aria-label={visible ? authShared.a11y.hidePassword : authShared.a11y.showPassword}
            className="absolute inset-y-0 end-sm my-auto grid size-8 place-items-center rounded-md text-text-tertiary hover:text-text-primary focus-visible:outline-2 focus-visible:outline-navy-800"
          >
            {visible ? <EyeOffIcon className="size-5" /> : <EyeIcon className="size-5" />}
          </button>
        )}
      </div>
      {error && (
        <p id={errorId} className="type-body-xs-regular text-text-error">
          {error}
        </p>
      )}
      {field.hint && (
        <p id={hintId} className="type-body-xs-regular text-text-tertiary">
          {field.hint}
        </p>
      )}
    </div>
  );
}
