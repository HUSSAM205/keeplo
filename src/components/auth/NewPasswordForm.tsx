"use client";

import { revealOrder } from "@/components/motion/reveal-order";
import { authFields, authMessages, newPasswordContent } from "@/content/auth";
import type { AuthAction, NewPasswordValues } from "@/lib/auth/types";
import { readText, useAuthForm, type AuthFormState } from "@/lib/auth/use-auth-form";
import { validateNewPassword } from "@/lib/auth/validate";
import { useDevPreset } from "@/lib/dev-preview";
import { AuthField } from "./AuthField";
import { AuthFormAlert, AuthHeading, AuthSubmitButton, BackToLogin } from "./AuthParts";

/*
 * "كلمة مرور جديدة" (Figma 260:13962; states Filled 266:15933, Mismatch
 * 266:15979, Loading 266:16026). The mismatch is a client check; on success
 * the action is expected to move on to "تم تغيير كلمة المرور".
 *
 * Dev previews: /reset-password?preview=mismatch | loading.
 */

type Preset = { values: NewPasswordValues; state: Partial<AuthFormState<keyof NewPasswordValues>> };

const sample: NewPasswordValues = { newPassword: "Keeplo2026", confirmPassword: "Keeplo2026" };

const previews: Record<string, Preset> = {
  mismatch: {
    values: { ...sample, confirmPassword: "Keeplo2025" },
    state: { errors: { confirmPassword: authMessages.fromFigma.passwordMismatch } },
  },
  loading: { values: sample, state: { submitting: true } },
};

function read(form: HTMLFormElement): NewPasswordValues {
  const data = new FormData(form);
  return { newPassword: readText(data, "newPassword"), confirmPassword: readText(data, "confirmPassword") };
}

type Props = { action?: AuthAction<NewPasswordValues> };

export function NewPasswordForm(props: Props) {
  const preview = useDevPreset(previews);
  return <NewPasswordFormBody key={preview?.name ?? "live"} {...props} preset={preview?.preset} />;
}

function NewPasswordFormBody({ action, preset }: Props & { preset?: Preset }) {
  const { errors, formError, announcement, submitting, formProps } = useAuthForm({
    read,
    validate: validateNewPassword,
    action,
    initial: preset?.state,
  });
  const content = newPasswordContent;

  return (
    <>
      <AuthHeading content={content.heading} style={revealOrder(1)} />

      <form {...formProps} aria-label={content.heading.title} className="flex w-full flex-col gap-xl">
        <AuthFormAlert error={formError} announcement={announcement} />
        <div data-reveal="" style={revealOrder(2)} className="flex flex-col gap-md">
          <AuthField
            field={authFields.newPassword}
            error={errors.newPassword}
            defaultValue={preset?.values.newPassword}
            readOnly={submitting}
          />
          <AuthField
            field={authFields.confirmPassword}
            error={errors.confirmPassword}
            defaultValue={preset?.values.confirmPassword}
            readOnly={submitting}
          />
        </div>
        <div data-reveal="" style={revealOrder(3)} className="flex flex-col items-center gap-xl">
          <AuthSubmitButton label={content.submit.label} loadingLabel={content.submit.loading} loading={submitting} />
          <BackToLogin />
        </div>
      </form>
    </>
  );
}
