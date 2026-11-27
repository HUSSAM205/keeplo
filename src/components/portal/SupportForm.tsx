"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { portalMessages, supportContent } from "@/content/portal";
import { readText, useAuthForm } from "@/lib/auth/use-auth-form";
import { compact } from "@/lib/auth/validate";
import { useDevPreview } from "@/lib/dev-preview";
import type { SupportRequestAction, SupportRequestValues } from "@/lib/portal/types";
import { PortalField } from "./PortalField";
import { useFormPreview } from "./form-preview";
import { ErrorAlert, FormAnnouncement, SuccessAlert, portalCardClass, portalCardTitleClass } from "./ui";

/*
 * "طلب دعم جديد" (Figma 266:18995; "Request Sent" 282:6105). Subject and
 * message are required (the "*" in Figma), the subscription is optional.
 * After the optional `action` resolves to `{ ok: true }` the form clears and
 * shows "تم إرسال طلبك…" at the top. Without an action a valid submit does
 * nothing. Dev previews: ?preview=sent, ?preview=error, ?preview=loading.
 */

const content = supportContent;

function read(form: HTMLFormElement): SupportRequestValues {
  const data = new FormData(form);
  return {
    subscriptionId: readText(data, "subscriptionId"),
    subject: readText(data, "subject").trim(),
    message: readText(data, "message").trim(),
  };
}

function validate(values: SupportRequestValues) {
  return compact<keyof SupportRequestValues>({
    subscriptionId: undefined,
    subject: values.subject ? undefined : portalMessages.subjectRequired,
    message: values.message ? undefined : portalMessages.messageRequired,
  });
}

export function SupportForm({
  subscriptions,
  action,
}: {
  subscriptions: { value: string; label: string }[];
  action?: SupportRequestAction;
}) {
  const preview = useDevPreview();
  const previewState = useFormPreview();
  const [sent, setSent] = useState(false);
  const { errors, formError, announcement, submitting, formProps } = useAuthForm({
    read,
    validate,
    action,
    onSuccess: (form) => {
      form.reset();
      setSent(true);
    },
  });
  const fields = content.fields;

  return (
    <form
      {...formProps}
      onChange={(event) => {
        setSent(false);
        formProps.onChange(event);
      }}
      aria-labelledby="support-form-title"
      className={`flex flex-col gap-lg ${portalCardClass}`}
    >
      <h3 id="support-form-title" className={portalCardTitleClass}>
        {content.formTitle}
      </h3>
      {(sent || preview === "sent") && <SuccessAlert>{content.sent}</SuccessAlert>}
      {(formError ?? previewState.formError) && <ErrorAlert>{formError ?? previewState.formError}</ErrorAlert>}
      <FormAnnouncement message={announcement} />
      <PortalField
        control="select"
        name="subscriptionId"
        label={fields.subscriptionId.label}
        placeholder={fields.subscriptionId.placeholder}
        options={subscriptions}
      />
      <PortalField
        name="subject"
        label={fields.subject.label}
        placeholder={fields.subject.placeholder}
        maxLength={150}
        required
        error={errors.subject}
      />
      <PortalField
        control="textarea"
        name="message"
        label={fields.message.label}
        placeholder={fields.message.placeholder}
        maxLength={3000}
        required
        error={errors.message}
      />
      <Button
        type="submit"
        variant="primary"
        size="sm-lg"
        className="w-full md:w-auto md:self-start"
        loading={submitting || previewState.loading}
        loadingLabel={content.submitting}
      >
        {content.submit}
      </Button>
    </form>
  );
}
