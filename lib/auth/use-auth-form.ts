"use client";

import { useRef, useState, type FormEvent } from "react";
import { authMessages } from "@/content/auth";
import type { AuthAction, FieldErrors } from "./types";

/*
 * Shared submit / validation flow for the auth forms.
 *
 * - Submit reads the form, runs the client checks and focuses the first
 *   field with an error (its message is the field's description, so screen
 *   readers announce it).
 * - Once a field shows an error it is re-checked on every edit, so the
 *   message clears as soon as it's fixed. Editing also clears a form-level
 *   message (e.g. "wrong code").
 * - A valid submit calls `action` when one is given and shows the loading
 *   state until it resolves. Without an action (no backend yet) nothing
 *   happens: no fake success, no fake error.
 * - If the action rejects (network down, server error) the form leaves the
 *   loading state and shows a generic form message. If it resolves to
 *   nothing it is navigating away (Server Action `redirect()`), so the
 *   loading state stays.
 * - Server results are also put in `announcement` for a screen-reader live
 *   region: a field error can land on the field that already has focus,
 *   which screen readers wouldn't read again.
 * - The form posts (method="post"), so if it is submitted before the
 *   JavaScript runs nothing typed ends up in the URL.
 */

export type AuthFormState<Field extends string> = {
  errors: FieldErrors<Field>;
  formError?: string;
  /** Text for the screen-reader live region (server field errors). */
  announcement?: string;
  submitting: boolean;
};

type Options<Values extends object> = {
  /** Reads the current values from the form element. */
  read: (form: HTMLFormElement) => Values;
  validate: (values: Values) => FieldErrors<Extract<keyof Values, string>>;
  action?: AuthAction<Values>;
  /** Starting state (dev previews of server-driven states). */
  initial?: Partial<AuthFormState<Extract<keyof Values, string>>>;
  /**
   * Called when the action resolves to `{ ok: true }` (forms that stay on the page, e.g. "تم حفظ التغييرات"),
   * with the values that were sent (the form may have changed since).
   */
  onSuccess?: (form: HTMLFormElement, values: Values) => void;
};

export function useAuthForm<Values extends object>({ read, validate, action, initial, onSuccess }: Options<Values>) {
  type Field = Extract<keyof Values, string>;
  const [state, setState] = useState<AuthFormState<Field>>({ errors: {}, submitting: false, ...initial });
  const submittingRef = useRef(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;
    const form = event.currentTarget;
    const values = read(form);
    const errors = validate(values);
    const firstInvalid = Object.keys(errors)[0];

    if (firstInvalid) {
      setState({ errors, submitting: false });
      form.querySelector<HTMLElement>(`[data-field="${firstInvalid}"]`)?.focus();
      return;
    }
    setState({ errors: {}, submitting: false });
    if (!action) return;

    submittingRef.current = true;
    setState({ errors: {}, submitting: true });
    try {
      const result = await action(values);
      // Nothing returned: the action is navigating (e.g. redirect()).
      if (!result) return;
      if (!result.ok) {
        const fieldErrors: FieldErrors<Field> = result.fieldErrors ?? {};
        const messages = Object.values(fieldErrors).filter(Boolean).join(" ");
        setState({
          errors: fieldErrors,
          formError: result.formError,
          // The form alert already announces a form-level message.
          announcement: result.formError ? undefined : messages || undefined,
          submitting: false,
        });
        // Focus the first field with an error, in the order the fields appear.
        const field = form.querySelector<HTMLElement>(
          Object.keys(fieldErrors)
            .map((name) => `[data-field="${name}"]`)
            .join(",") || ":not(*)",
        );
        field?.focus();
        return;
      }
      setState({ errors: {}, submitting: false });
      onSuccess?.(form, values);
    } catch (error) {
      console.error(error);
      setState({ errors: {}, formError: authMessages.proposed.requestFailed, submitting: false });
    } finally {
      submittingRef.current = false;
    }
  }

  function onChange(event: FormEvent<HTMLFormElement>) {
    const shown = Object.keys(state.errors) as Field[];
    if (!shown.length && !state.formError && !state.announcement) return;
    const checked = validate(read(event.currentTarget));
    const errors: FieldErrors<Field> = {};
    for (const field of shown) if (checked[field]) errors[field] = checked[field];
    setState((current) => ({ ...current, errors, formError: undefined, announcement: undefined }));
  }

  /** Hides all messages (for controls that don't go through the form's change event). */
  function clearErrors() {
    setState((current) => ({ ...current, errors: {}, formError: undefined, announcement: undefined }));
  }

  return {
    ...state,
    clearErrors,
    formProps: {
      method: "post",
      noValidate: true,
      onSubmit,
      onChange,
      "aria-busy": state.submitting || undefined,
    } as const,
  };
}

/** Text value of a named form control ("" when missing). */
export function readText(data: FormData, name: string) {
  return String(data.get(name) ?? "");
}
