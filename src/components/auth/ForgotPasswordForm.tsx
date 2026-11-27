"use client";

import { revealOrder } from "@/components/motion/reveal-order";
import { authFields, authMessages, forgotPasswordContent } from "@/content/auth";
import type { AuthAction, EmailValues } from "@/lib/auth/types";
import { readText, useAuthForm, type AuthFormState } from "@/lib/auth/use-auth-form";
import { validateEmail } from "@/lib/auth/validate";
import { useDevPreset } from "@/lib/dev-preview";
import { AuthField } from "./AuthField";
import { AuthFormAlert, AuthHeading, AuthSubmitButton, BackToLogin } from "./AuthParts";

/*
 * "نسيت كلمة المرور؟" (Figma 260:13850; states Filled 266:15841, Not found
 * 266:15869, Loading 266:15898). On success the action is expected to send
 * the code and move on to the reset-code screen.
 *
 * Dev previews: /forgot-password?preview=not-found | loading.
 */

type Preset = { values: EmailValues; state: Partial<AuthFormState<keyof EmailValues>> };

const sample: EmailValues = { email: "name@company.com" };

const previews: Record<string, Preset> = {
  "not-found": { values: sample, state: { errors: { email: authMessages.fromFigma.emailNotFound } } },
  loading: { values: sample, state: { submitting: true } },
};

function read(form: HTMLFormElement): EmailValues {
  return { email: readText(new FormData(form), "email").trim() };
}

type Props = { action?: AuthAction<EmailValues> };

export function ForgotPasswordForm(props: Props) {
  const preview = useDevPreset(previews);
  return <ForgotPasswordFormBody key={preview?.name ?? "live"} {...props} preset={preview?.preset} />;
}

function ForgotPasswordFormBody({ action, preset }: Props & { preset?: Preset }) {
  const { errors, formError, announcement, submitting, formProps } = useAuthForm({
    read,
    validate: validateEmail,
    action,
    initial: preset?.state,
  });
  const content = forgotPasswordContent;

  return (
    <>
      <AuthHeading content={content.heading} badge="lock" style={revealOrder(1)} />

      <form {...formProps} aria-label={content.heading.title} className="flex w-full flex-col gap-xl">
        <AuthFormAlert error={formError} announcement={announcement} />
        <div data-reveal="" style={revealOrder(2)}>
          <AuthField field={authFields.email} error={errors.email} defaultValue={preset?.values.email} readOnly={submitting} />
        </div>
        <div data-reveal="" style={revealOrder(3)} className="flex flex-col items-center gap-xl">
          <AuthSubmitButton label={content.submit.label} loadingLabel={content.submit.loading} loading={submitting} />
          <BackToLogin />
        </div>
      </form>
    </>
  );
}
