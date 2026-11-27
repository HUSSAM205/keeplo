"use client";

import type { ReactNode } from "react";
import { revealOrder } from "@/components/motion/reveal-order";
import { authFields, authMessages, signupContent } from "@/content/auth";
import type { AuthAction, SignupValues } from "@/lib/auth/types";
import { readText, useAuthForm, type AuthFormState } from "@/lib/auth/use-auth-form";
import { validateSignup } from "@/lib/auth/validate";
import { useDevPreset } from "@/lib/dev-preview";
import { normalizePhone } from "@/lib/phone";
import { AuthField } from "./AuthField";
import { AuthAlternatives, AuthFormAlert, AuthHeading, AuthPrompt, AuthSubmitButton } from "./AuthParts";
import { TermsCheckbox } from "./TermsCheckbox";

/*
 * "إنشاء حساب" (Figma 260:13705; states Filled 266:15448, Errors 266:15521,
 * Loading 266:15594).
 *
 * `planField` is the hidden `plan` input for the pricing plan the visitor
 * picked (?plan=<id> from the Keeplo Ring pricing cards). The page streams
 * it in, so the form itself stays static. Its value is sent with the others
 * so the backend can start that subscription after sign-up.
 *
 * Dev previews: /portal/signup?preview=errors | loading.
 */

type Preset = { values: Omit<SignupValues, "plan">; state: Partial<AuthFormState<keyof SignupValues>> };

const sample = {
  fullName: "محمد العتيبي",
  email: "name@company.com",
  phone: "+966 55 123 4567",
  password: "Keeplo2026",
  terms: true,
};

const previews: Record<string, Preset> = {
  errors: {
    values: { ...sample, email: "name@company", password: "keeplo", terms: false },
    state: {
      errors: { email: authMessages.fromFigma.emailInvalid, password: authMessages.fromFigma.passwordWeak },
    },
  },
  loading: { values: sample, state: { submitting: true } },
};

function read(form: HTMLFormElement): SignupValues {
  const data = new FormData(form);
  return {
    fullName: readText(data, "fullName").trim(),
    email: readText(data, "email").trim(),
    // Sent as "+966551234567", whatever spacing or digits were typed.
    phone: normalizePhone(readText(data, "phone")),
    password: readText(data, "password"),
    plan: readText(data, "plan"),
    terms: data.get("terms") === "on",
  };
}

type Props = { planField?: ReactNode; action?: AuthAction<SignupValues> };

export function SignupForm(props: Props) {
  const preview = useDevPreset(previews);
  return <SignupFormBody key={preview?.name ?? "live"} {...props} preset={preview?.preset} />;
}

function SignupFormBody({ planField, action, preset }: Props & { preset?: Preset }) {
  const { errors, formError, announcement, submitting, formProps } = useAuthForm({
    read,
    validate: validateSignup,
    action,
    initial: preset?.state,
  });
  const content = signupContent;
  const values = preset?.values;

  return (
    <>
      <AuthHeading content={content.heading} style={revealOrder(1)} />

      <form {...formProps} aria-label={content.heading.title} className="flex w-full flex-col gap-xl">
        {planField}
        <AuthFormAlert error={formError} announcement={announcement} />
        <div data-reveal="" style={revealOrder(2)} className="flex flex-col gap-md">
          <AuthField field={authFields.fullName} error={errors.fullName} defaultValue={values?.fullName} readOnly={submitting} />
          <AuthField field={authFields.email} error={errors.email} defaultValue={values?.email} readOnly={submitting} />
          <AuthField field={authFields.phone} error={errors.phone} defaultValue={values?.phone} readOnly={submitting} />
          <AuthField
            field={authFields.signupPassword}
            error={errors.password}
            defaultValue={values?.password}
            readOnly={submitting}
          />
          <TermsCheckbox label={content.terms} error={errors.terms} defaultChecked={values?.terms} disabled={submitting} />
        </div>

        <div data-reveal="" style={revealOrder(3)} className="flex flex-col gap-xl">
          <AuthSubmitButton label={content.submit.label} loadingLabel={content.submit.loading} loading={submitting} />
          <AuthPrompt content={content.loginPrompt} />
        </div>
      </form>

      <AuthAlternatives googleLabel={content.google} style={revealOrder(4)} />
    </>
  );
}
