"use client";

import { useState } from "react";
import { quickMessageContent } from "@/content/book-meeting";
import { authMessages } from "@/content/auth";
import { AuthFormAlert } from "@/components/auth/AuthParts";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { ArrowUpLeftIcon } from "@/components/ui/icons";
import { readText, useAuthForm, type AuthFormState } from "@/lib/auth/use-auth-form";
import type { QuickMessageAction, QuickMessageValues } from "@/lib/book-meeting/types";
import { validateQuickMessage } from "@/lib/book-meeting/validate";
import { useDevPreset } from "@/lib/dev-preview";

/*
 * "مو جاهز للاجتماع؟" message card (Figma "Message card", desktop 251:11160):
 * name | email side by side from tablet up, then the question, then "إرسال".
 *
 * Same contract as the request card: client checks, then the optional
 * `action`; without one a valid form sends nothing. After { ok: true } the
 * form clears and shows "تم استلام رسالتك" above the button.
 *
 * Dev previews: /book-a-meeting?preview=message-loading | message-failed |
 * message-sent.
 */

type Preset = { values?: Partial<QuickMessageValues>; state?: Partial<AuthFormState<keyof QuickMessageValues>>; sent?: boolean };

const sample: Partial<QuickMessageValues> = {
  name: "محمد أحمد",
  email: "name@company.com",
  message: "عندنا زحمة وقت استلام الطلبات، وش الحل المناسب لنا؟",
};

const previews: Record<string, Preset> = {
  "message-loading": { values: sample, state: { submitting: true } },
  "message-failed": { values: sample, state: { formError: authMessages.proposed.requestFailed } },
  "message-sent": { sent: true },
};

function read(form: HTMLFormElement): QuickMessageValues {
  const data = new FormData(form);
  return {
    name: readText(data, "name").trim(),
    email: readText(data, "email").trim(),
    message: readText(data, "message").trim(),
  };
}

export function QuickMessageForm({ action, titleId }: { action?: QuickMessageAction; titleId: string }) {
  const preview = useDevPreset(previews);
  return <QuickMessageBody key={preview?.name ?? "live"} action={action} titleId={titleId} preset={preview?.preset} />;
}

function QuickMessageBody({ action, titleId, preset }: { action?: QuickMessageAction; titleId: string; preset?: Preset }) {
  const [sent, setSent] = useState(preset?.sent ?? false);
  const { errors, formError, announcement, submitting, formProps } = useAuthForm({
    read,
    validate: validateQuickMessage,
    action,
    initial: preset?.state,
    onSuccess: (form) => {
      form.reset();
      setSent(true);
    },
  });
  const content = quickMessageContent;

  return (
    <form
      {...formProps}
      onChange={(event) => {
        setSent(false);
        formProps.onChange(event);
      }}
      aria-labelledby={titleId}
      className="grid gap-lg md:grid-cols-2 md:gap-x-lg md:gap-y-xl"
    >
      {content.fields.map((field) => (
        <FormField
          key={field.name}
          field={field}
          error={errors[field.name]}
          defaultValue={preset?.values?.[field.name]}
          readOnly={submitting}
          className={field.control === "textarea" ? "md:col-span-2" : ""}
        />
      ))}

      <div className="flex flex-col gap-md md:col-span-2 md:flex-row md:items-center md:justify-between">
        {/* The request-failed or "message received" alert, with its live region. */}
        <div className="md:[&>div]:w-auto">
          <AuthFormAlert
            notice={formError ? { tone: "error", message: formError } : sent ? { tone: "success", message: content.sent } : null}
            announcement={announcement}
          />
        </div>
        <Button
          type="submit"
          variant="primary"
          size="md-lg"
          loading={submitting}
          loadingLabel={content.submit.loading}
          className="max-md:w-full md:ms-auto"
        >
          <span className="flex items-center gap-xs">
            {content.submit.label}
            {!submitting && <ArrowUpLeftIcon className="size-5" />}
          </span>
        </Button>
      </div>
    </form>
  );
}
