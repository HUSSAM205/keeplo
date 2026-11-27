"use client";

import { useId, useState } from "react";
import { inputControlClass } from "@/components/ui/form-control";
import { ChevronDownIcon, EyeIcon, EyeOffIcon } from "@/components/ui/icons";
import { authShared } from "@/content/auth";

/*
 * Labelled control of the portal forms (Figma "Form field": Text,
 * Password, Select, Textarea). Same look and behaviour as the auth and
 * contact fields: the error is the control's description, a required
 * field shows the coral "*", password fields get the show/hide eye at the
 * inline end, selects get the chevron there.
 */

type Option = { value: string; label: string };

type FieldProps = {
  name: string;
  label: string;
  placeholder?: string;
  error?: string;
  /** Sets aria-required and, unless `requiredMark` is false, shows "*" after the label (Figma). */
  required?: boolean;
  /** Set to false where the Figma frame draws no "*" on a required field. */
  requiredMark?: boolean;
  defaultValue?: string;
  autoComplete?: string;
  /** Latin values (email, phone, passwords) are typed left to right, still aligned right. */
  ltr?: boolean;
  /** Help text under the control (stays under the error). */
  hint?: string;
} & (
  | { control?: "input"; type?: "text" | "email" | "tel" | "password"; maxLength?: number }
  | { control: "select"; options: readonly Option[] }
  | { control: "textarea"; maxLength?: number }
);

export function PortalField(props: FieldProps) {
  const { name, label, placeholder, error, required, requiredMark = true, defaultValue, autoComplete, ltr, hint } = props;
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [error && errorId, hint && hintId].filter(Boolean).join(" ") || undefined;
  const [visible, setVisible] = useState(false);

  const shared = {
    id,
    name,
    "data-field": name,
    defaultValue,
    autoComplete,
    "aria-required": required || undefined,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
  } as const;

  let control;
  if (props.control === "select") {
    control = (
      <div className="relative">
        <select
          {...shared}
          defaultValue={defaultValue ?? ""}
          className={`${inputControlClass} h-12 appearance-none pe-12 has-[option[value=""]:checked]:text-text-tertiary`}
          required={required}
        >
          <option value="" disabled={required}>
            {placeholder}
          </option>
          {props.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute inset-y-0 end-md my-auto size-3 text-text-tertiary" />
      </div>
    );
  } else if (props.control === "textarea") {
    control = (
      <textarea
        {...shared}
        placeholder={placeholder}
        maxLength={props.maxLength}
        rows={4}
        className={`${inputControlClass} min-h-[104px] resize-y py-sm`}
      />
    );
  } else {
    const type = props.type ?? "text";
    const isPassword = type === "password";
    control = (
      <div className="relative">
        <input
          {...shared}
          type={isPassword && visible ? "text" : type}
          inputMode={type === "tel" ? "tel" : type === "email" ? "email" : undefined}
          placeholder={placeholder}
          maxLength={props.maxLength}
          dir={ltr ? "ltr" : undefined}
          spellCheck={isPassword || ltr ? false : undefined}
          className={`${inputControlClass} h-12 ${ltr ? "text-end" : ""} ${isPassword ? (ltr ? "ps-12" : "pe-12") : ""}`}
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
    );
  }

  return (
    <div className="flex w-full flex-col gap-xs">
      <label htmlFor={id} className="flex items-center gap-2xs self-start type-body-sm-semibold text-text-primary">
        {label}
        {required && requiredMark && (
          <span aria-hidden="true" className="text-brand-secondary">
            *
          </span>
        )}
      </label>
      {control}
      {error && (
        <p id={errorId} className="type-body-xs-regular text-text-error">
          {error}
        </p>
      )}
      {hint && (
        <p id={hintId} className="type-body-xs-regular text-text-tertiary">
          {hint}
        </p>
      )}
    </div>
  );
}
