"use client";

import { useEffect, useId, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { cancelDialogContent, cancelReasons, portalMessages, subscriptionDetailsContent } from "@/content/portal";
import { readText, useAuthForm } from "@/lib/auth/use-auth-form";
import { compact } from "@/lib/auth/validate";
import { useDevPreview } from "@/lib/dev-preview";
import type { CancelSubscriptionAction, CancelSubscriptionValues } from "@/lib/portal/types";
import { PortalField } from "./PortalField";
import { useFormPreview } from "./form-preview";
import { FormAnnouncement } from "./ui";

/*
 * "طلب إلغاء الاشتراك" and its confirmation (Figma "Dialog: Cancel" in
 * 282:5746; mobile bottom sheet 287:29269, misnamed "Update payment sheet").
 *   desktop / tablet  centred 480px dialog
 *   mobile            bottom sheet with a handle
 * A native modal <dialog>: focus moves in, Escape and the scrim close it.
 *
 * Confirming needs a backend: `action` receives the reason and notes and
 * either redirects or returns `{ ok: true }` (the dialog closes) or errors.
 * Without it a valid form does nothing. Closing the dialog clears the form.
 * Dev previews open it: ?preview=cancel, ?preview=cancel-error,
 * ?preview=cancel-loading.
 */

const content = cancelDialogContent;

function read(form: HTMLFormElement): CancelSubscriptionValues {
  const data = new FormData(form);
  return {
    subscriptionId: readText(data, "subscriptionId"),
    reason: readText(data, "reason"),
    notes: readText(data, "notes").trim(),
  };
}

function validate(values: CancelSubscriptionValues) {
  return compact<keyof CancelSubscriptionValues>({
    subscriptionId: undefined,
    reason: values.reason ? undefined : portalMessages.reasonRequired,
    notes: undefined,
  });
}

export function CancelSubscriptionDialog({
  subscriptionId,
  productName,
  action,
}: {
  subscriptionId: string;
  productName: string;
  action?: CancelSubscriptionAction;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const titleId = useId();
  const bodyId = useId();
  const preview = useDevPreview();
  const previewState = useFormPreview("cancel-");

  const close = () => dialogRef.current?.close();
  const { errors, formError, announcement, submitting, formProps, clearErrors } = useAuthForm({
    read,
    validate,
    action,
    onSuccess: close,
  });
  const shownError = formError ?? previewState.formError;

  useEffect(() => {
    if (preview === "cancel" || preview?.startsWith("cancel-")) dialogRef.current?.showModal();
  }, [preview]);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="self-start rounded-xs type-body-sm-semibold text-status-error transition-colors duration-150 ease-out hover:text-error-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800"
      >
        {subscriptionDetailsContent.cancel.link}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        aria-describedby={bodyId}
        onClose={() => {
          // "تراجع", Escape or the scrim: start fresh next time.
          formRef.current?.reset();
          clearErrors();
        }}
        onClick={(event) => {
          // A click on the backdrop (the dialog element itself, outside the panel) closes it.
          if (event.target === event.currentTarget) close();
        }}
        className={
          "m-0 max-h-[none] w-full max-w-[none] bg-transparent p-0 backdrop:bg-navy-900/55 " +
          // Mobile: bottom sheet. From md: centred panel.
          "fixed inset-x-0 top-auto bottom-0 md:inset-0 md:m-auto md:h-fit md:w-[480px]"
        }
      >
        <div className="flex max-h-[90dvh] flex-col gap-md overflow-y-auto rounded-t-3xl bg-surface-primary px-lg pt-md pb-4xl md:gap-lg md:rounded-3xl md:p-2xl">
          <span aria-hidden="true" className="mx-auto h-1 w-10 shrink-0 rounded-full bg-border-strong md:hidden" />
          <div className="flex flex-col gap-xs md:gap-lg">
            <h2 id={titleId} className="type-display-xs-bold text-text-primary">
              {content.title(productName)}
            </h2>
            <p id={bodyId} className="type-body-md-regular text-text-secondary">
              {content.body}
            </p>
          </div>

          <form ref={formRef} {...formProps} className="flex flex-col gap-3xl md:gap-lg">
            <input type="hidden" name="subscriptionId" value={subscriptionId} />
            <div className="flex flex-col gap-md">
              <PortalField
                control="select"
                name="reason"
                required
                requiredMark={false}
                label={content.reason.label}
                placeholder={content.reason.placeholder}
                options={cancelReasons}
                error={errors.reason}
              />
              <PortalField
                control="textarea"
                name="notes"
                label={content.notes.label}
                placeholder={content.notes.placeholder}
                maxLength={1000}
              />
              {shownError && (
                <p role="alert" className="type-body-sm-semibold text-text-error">
                  {shownError}
                </p>
              )}
              <FormAnnouncement message={announcement} />
            </div>
            <div className="flex flex-col gap-md md:flex-row md:items-center md:gap-sm">
              <Button
                type="submit"
                variant="danger"
                size="sm-lg"
                loading={submitting || previewState.loading}
                loadingLabel={content.confirming}
              >
                {content.confirm}
              </Button>
              <Button variant="tertiary" size="sm-lg" onClick={close}>
                {content.back}
              </Button>
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
}
