"use client";

import Link from "next/link";
import { textLinkClass } from "@/components/ui/form-control";
import { revealOrder } from "@/components/motion/reveal-order";
import { authFields, authMessages, loginContent } from "@/content/auth";
import type { AuthAction, LoginValues } from "@/lib/auth/types";
import { readText, useAuthForm, type AuthFormState } from "@/lib/auth/use-auth-form";
import { validateLogin } from "@/lib/auth/validate";
import { useDevPreset } from "@/lib/dev-preview";
import { AuthField } from "./AuthField";
import { AuthAlternatives, AuthFormAlert, AuthHeading, AuthLegal, AuthPrompt, AuthSubmitButton } from "./AuthParts";

/*
 * "تسجيل الدخول" (Figma 260:13416; states Filled 266:15273, Error 266:15324,
 * Loading 266:15390).
 *
 * Dev previews of the server-driven states: /login?preview=error | loading |
 * request-failed (the form alert every auth form shows when a request fails).
 */

type Preset = { values: LoginValues; state: Partial<AuthFormState<keyof LoginValues>> };

const sample: LoginValues = { email: "name@company.com", password: "Password123" };

const previews: Record<string, Preset> = {
  error: { values: sample, state: { errors: { password: authMessages.fromFigma.wrongPassword } } },
  loading: { values: sample, state: { submitting: true } },
  "request-failed": { values: sample, state: { formError: authMessages.proposed.requestFailed } },
};

function read(form: HTMLFormElement): LoginValues {
  const data = new FormData(form);
  return { email: readText(data, "email").trim(), password: readText(data, "password") };
}

export function LoginForm({ action }: { action?: AuthAction<LoginValues> }) {
  const preview = useDevPreset(previews);
  // A preview remounts the form so its sample values become the defaults.
  return <LoginFormBody key={preview?.name ?? "live"} action={action} preset={preview?.preset} />;
}

function LoginFormBody({ action, preset }: { action?: AuthAction<LoginValues>; preset?: Preset }) {
  const { errors, formError, announcement, submitting, formProps } = useAuthForm({
    read,
    validate: validateLogin,
    action,
    initial: preset?.state,
  });
  const content = loginContent;

  return (
    <>
      <AuthHeading content={content.heading} style={revealOrder(1)} />

      <form {...formProps} aria-label={content.heading.title} className="flex w-full flex-col gap-xl">
        <AuthFormAlert error={formError} announcement={announcement} />
        <div data-reveal="" style={revealOrder(2)} className="flex flex-col gap-md">
          <AuthField field={authFields.email} error={errors.email} defaultValue={preset?.values.email} readOnly={submitting} />
          <AuthField
            field={authFields.loginPassword}
            error={errors.password}
            defaultValue={preset?.values.password}
            readOnly={submitting}
          />
          <Link href={content.forgotPassword.href} className={`self-start type-body-sm-semibold ${textLinkClass}`}>
            {content.forgotPassword.label}
          </Link>
        </div>

        <div data-reveal="" style={revealOrder(3)} className="flex flex-col gap-xl">
          <AuthSubmitButton label={content.submit.label} loadingLabel={content.submit.loading} loading={submitting} />
          <AuthPrompt content={content.signupPrompt} />
        </div>
      </form>

      <AuthAlternatives googleLabel={content.google} style={revealOrder(4)} />
      <AuthLegal style={revealOrder(5)} />
    </>
  );
}
