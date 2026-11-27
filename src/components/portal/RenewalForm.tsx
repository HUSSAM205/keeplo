"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/Button";
import { renewalContent } from "@/content/portal";
import { useDevPreview } from "@/lib/dev-preview";
import type { RenewalPaymentAction } from "@/lib/portal/types";
import { ErrorAlert } from "./ui";

/*
 * Renewal payment flow (Figma "Portal - Renewal Payment" 282:4536 and its
 * states). The payment itself happens at the payment gateway:
 *   - `action` (a Server Action) receives the form (paymentChoice = "saved"
 *     or "other") and redirects to the gateway.
 *   - While it runs, "إتمام الدفع" shows the "Processing" state (282:4949).
 *   - After the gateway redirects back, the backend sets `result`: "failed"
 *     shows the alert and "إعادة المحاولة" (282:5099); "succeeded" shows the
 *     confirmation (282:5248, rendered by the page).
 * Without an action, "إتمام الدفع" is disabled (Figma "Disabled" button).
 * Dev previews: ?preview=processing, ?preview=failed, ?preview=success.
 */

/** Whether the form has a payment action to call. */
const CanPayContext = createContext(false);

export function RenewalForm({ action, children }: { action?: RenewalPaymentAction; children: ReactNode }) {
  return (
    <form
      action={action}
      // React sets the method for a Server Action; without one, post so a
      // submit before hydration never puts the choice in the URL.
      method={action ? undefined : "post"}
      onSubmit={(event) => {
        // No backend yet: don't let the browser submit the form to this URL.
        if (!action) event.preventDefault();
      }}
    >
      <CanPayContext value={Boolean(action)}>{children}</CanPayContext>
    </form>
  );
}

export function RenewalFailedAlert({ failed }: { failed: boolean }) {
  const preview = useDevPreview();
  if (!failed && preview !== "failed") return null;
  return <ErrorAlert>{renewalContent.failed}</ErrorAlert>;
}

/** "إتمام الدفع" / "إعادة المحاولة", with the Figma "Loading" state while the payment starts. */
export function PayButton({ failed }: { failed: boolean }) {
  const { pending } = useFormStatus();
  const canPay = useContext(CanPayContext);
  const preview = useDevPreview();
  const retry = failed || preview === "failed";
  return (
    <Button
      type="submit"
      variant="primary"
      size="sm-lg"
      className="w-full"
      // Design review previews show the button as drawn, even without a backend.
      disabled={!canPay && !preview}
      loading={pending || preview === "processing"}
      loadingLabel={renewalContent.paying}
    >
      {retry ? renewalContent.retry : renewalContent.pay}
    </Button>
  );
}
