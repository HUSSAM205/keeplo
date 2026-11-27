"use client";

import { useEffect, useId, useRef, useState } from "react";
import { revealOrder } from "@/components/motion/reveal-order";
import { textLinkClass } from "@/components/ui/form-control";
import { authMessages, codeLength, resendContent, type AuthHeadingContent } from "@/content/auth";
import type { AuthAction, CodeValues, ResendCodeAction } from "@/lib/auth/types";
import { readText, useAuthForm, type AuthFormState } from "@/lib/auth/use-auth-form";
import { validateCode } from "@/lib/auth/validate";
import { useDevPreset } from "@/lib/dev-preview";
import { AuthFormAlert, AuthHeading, AuthPrompt, AuthSubmitButton, type AuthNotice } from "./AuthParts";
import { OtpInput } from "./OtpInput";

/*
 * Verification code screen, shared by "تأكيد حسابك" (after sign-up, Figma
 * 260:13791) and "أدخل رمز التحقق" (password reset, 260:13901). States from
 * "Auth states": Code complete 266:15723, Wrong code 266:15757, Code resent
 * 266:15801.
 *
 * - `action` checks the code (server). A wrong code comes back as
 *   `formError`; the boxes are then cleared for a new try, as in Figma.
 * - `onResend` asks for a new code. When it succeeds the "أرسلنا رمز جديد"
 *   alert shows and the link is locked for `resendContent.cooldownSeconds`
 *   with a live countdown.
 * - `email` is where the code was sent; it comes from the backend session,
 *   so nothing is shown until one exists.
 *
 * Dev previews: ?preview=complete | wrong-code | resent | loading.
 */

type Preset = {
  digits?: string;
  email: string;
  state?: Partial<AuthFormState<keyof CodeValues>>;
  resent?: boolean;
};

const sampleEmail = "name@company.com";

const previews: Record<string, Preset> = {
  complete: { digits: "482193", email: sampleEmail },
  "wrong-code": { email: sampleEmail, state: { formError: authMessages.fromFigma.wrongCode } },
  resent: { email: sampleEmail, resent: true },
  loading: { digits: "482193", email: sampleEmail, state: { submitting: true } },
};

const emptyCode = () => Array.from({ length: codeLength }, () => "");

function read(form: HTMLFormElement): CodeValues {
  return { code: readText(new FormData(form), "code") };
}

/** "00:45" */
function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  return `${String(minutes).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

/**
 * Locks the resend link for a number of seconds and counts down once a
 * second. The backend enforces the real limit; this only mirrors it.
 */
function useCountdown(initialSeconds = 0) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setTimeout(() => setSecondsLeft((seconds) => seconds - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft]);

  return { secondsLeft, start: setSecondsLeft };
}

type Props = {
  heading: AuthHeadingContent;
  badge?: "mail";
  submit: { label: string; loading: string };
  email?: string;
  action?: AuthAction<CodeValues>;
  onResend?: ResendCodeAction;
};

export function CodeForm(props: Props) {
  const preview = useDevPreset(previews);
  return <CodeFormBody key={preview?.name ?? "live"} {...props} preset={preview?.preset} />;
}

function CodeFormBody({ heading, badge, submit, email, action, onResend, preset }: Props & { preset?: Preset }) {
  const alertId = useId();
  const [digits, setDigits] = useState(() => (preset?.digits ? preset.digits.split("") : emptyCode()));
  const [resendNotice, setResendNotice] = useState<AuthNotice | null>(
    preset?.resent ? { tone: "success", message: authMessages.fromFigma.codeResent } : null,
  );
  const [resending, setResending] = useState(false);
  const countdown = useCountdown(preset?.resent ? resendContent.cooldownSeconds : 0);
  const secondsLeft = countdown.secondsLeft;
  const formRef = useRef<HTMLFormElement>(null);

  // A wrong code clears the boxes and puts the caret back in the first one (Figma "Wrong code").
  const checkCode: AuthAction<CodeValues> | undefined = action
    ? async (values) => {
        const result = await action(values);
        if (result && !result.ok) {
          setDigits(emptyCode());
          requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[data-field="code"]')?.focus());
        }
        return result;
      }
    : undefined;

  const { errors, formError, submitting, formProps, clearErrors } = useAuthForm({
    read,
    validate: validateCode,
    action: checkCode,
    initial: preset?.state,
  });

  /** Any edit to the code clears the error and the "code resent" notice. */
  function updateDigits(next: string[]) {
    setDigits(next);
    clearErrors();
    setResendNotice(null);
  }

  async function resend() {
    if (!onResend || resending || secondsLeft > 0) return;
    setResending(true);
    try {
      const result = await onResend();
      if (result.ok) {
        // Clear the boxes and any error, then show "أرسلنا رمز جديد" (set last:
        // updateDigits would hide it again).
        setDigits(emptyCode());
        clearErrors();
        setResendNotice({ tone: "success", message: authMessages.fromFigma.codeResent });
        countdown.start(resendContent.cooldownSeconds);
      } else {
        setResendNotice({ tone: "error", message: result.formError ?? authMessages.proposed.requestFailed });
      }
    } catch (error) {
      console.error(error);
      setResendNotice({ tone: "error", message: authMessages.proposed.requestFailed });
    } finally {
      setResending(false);
    }
  }

  const error = errors.code ?? formError;
  const notice: AuthNotice | null = error ? { tone: "error", message: error } : resendNotice;

  return (
    <>
      <AuthHeading content={heading} badge={badge} email={email ?? preset?.email} style={revealOrder(1)} />

      <form
        ref={formRef}
        {...formProps}
        // The boxes report edits through updateDigits instead.
        onChange={undefined}
        aria-label={heading.title}
        className="flex w-full flex-col items-center gap-xl"
      >
        {/* Wrong code, incomplete code, "code resent" or a failed request; announced as it appears. */}
        <AuthFormAlert id={alertId} notice={notice} />

        <div data-reveal="" style={revealOrder(2)} className="flex w-full justify-center">
          <OtpInput
            digits={digits}
            onChange={updateDigits}
            invalid={Boolean(error)}
            describedBy={notice ? alertId : undefined}
            disabled={submitting}
          />
        </div>

        <div data-reveal="" style={revealOrder(3)} className="flex w-full flex-col gap-xl">
          <AuthSubmitButton label={submit.label} loadingLabel={submit.loading} loading={submitting} />
          <AuthPrompt content={{ prompt: resendContent.prompt }}>
            {secondsLeft > 0 ? (
              <span className="type-body-sm-semibold text-text-tertiary" aria-live="off">
                {resendContent.countdown(formatTime(secondsLeft))}
              </span>
            ) : (
              <button
                type="button"
                onClick={resend}
                aria-disabled={resending || undefined}
                className={`type-body-sm-semibold ${textLinkClass}`}
              >
                {resendContent.action}
              </button>
            )}
          </AuthPrompt>
        </div>
      </form>
    </>
  );
}
