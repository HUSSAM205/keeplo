import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { DownloadIcon } from "@/components/ui/icons";
import { overviewContent } from "@/content/portal";
import type { GatewayRedirectAction, PortalInvoice, PortalPaymentMethod } from "@/lib/portal/types";
import { Divider, portalCardClass, portalLinkClass } from "./ui";

/*
 * Billing cards of the Overview (Figma "Payment method card" 266:17696 and
 * "Invoices card" 266:17703; mobile 282:17397 / 282:17404).
 */

/** Small navy card with a gold chip (Figma "Card visual": 48×32, or 64×40 on Billing). */
export function CardVisual({ size = "sm" }: { size?: "sm" | "lg" }) {
  return size === "sm" ? (
    <span aria-hidden="true" className="flex h-8 w-12 shrink-0 flex-col items-start rounded-sm bg-surface-brand p-1">
      <span className="h-2 w-2.5 rounded-xs bg-brand-tertiary" />
    </span>
  ) : (
    <span aria-hidden="true" className="flex h-10 w-16 shrink-0 flex-col items-start rounded-md bg-surface-brand p-xs">
      <span className="h-2.5 w-3.5 rounded-xs bg-brand-tertiary" />
    </span>
  );
}

/**
 * "تحديث طريقة الدفع": card details are entered at the payment gateway, not
 * here (client decision, 2026-11-19). `action` sends the customer there
 * (see GatewayRedirectAction); without it the control is disabled (Figma
 * "Disabled" button, or the text/disabled colour for the link).
 */
export function UpdatePaymentMethodButton({
  action,
  label,
  appearance = "link",
}: {
  action?: GatewayRedirectAction;
  label: string;
  /** Coral text link (Overview) or secondary button (Billing). */
  appearance?: "link" | "button";
}) {
  const type = action ? "submit" : "button";
  const control =
    appearance === "link" ? (
      <button
        type={type}
        disabled={!action}
        className={`${portalLinkClass} disabled:pointer-events-none disabled:text-text-disabled`}
      >
        {label}
      </button>
    ) : (
      <Button type={type} disabled={!action} variant="secondary" size="sm-lg" className="w-full md:w-auto">
        {label}
      </Button>
    );
  return action ? (
    // A Server Action form always posts (React sets the method).
    <form action={action} className={appearance === "button" ? "w-full md:w-auto" : undefined}>
      {control}
    </form>
  ) : (
    control
  );
}

export function PaymentMethodCard({
  paymentMethod,
  updateAction,
}: {
  paymentMethod: PortalPaymentMethod;
  updateAction?: GatewayRedirectAction;
}) {
  const content = overviewContent.paymentMethod;
  return (
    <section aria-labelledby="payment-method-title" className={`flex flex-col items-start gap-md ${portalCardClass}`}>
      <h3 id="payment-method-title" className="type-body-md-semibold text-text-primary">
        {content.title}
      </h3>
      <div className="flex items-center gap-sm">
        <CardVisual />
        <p className="type-body-md-regular text-text-secondary">
          {content.cardEndingIn} <span dir="ltr">{paymentMethod.last4}</span>
        </p>
      </div>
      <UpdatePaymentMethodButton action={updateAction} label={content.update} />
    </section>
  );
}

export function InvoiceDownload({ invoice }: { invoice: Pick<PortalInvoice, "date" | "downloadUrl"> }) {
  const label = overviewContent.invoices.download;
  const content = (
    <>
      <DownloadIcon className="size-4" />
      {label}
    </>
  );
  // No file until the backend provides one: shown as drawn, but not a link.
  if (!invoice.downloadUrl) {
    return <span className={portalLinkClass}>{content}</span>;
  }
  return (
    <a href={invoice.downloadUrl} download className={portalLinkClass}>
      {content}
      <span className="sr-only">{` ${invoice.date}`}</span>
    </a>
  );
}

export function RecentInvoicesCard({ invoices }: { invoices: PortalInvoice[] }) {
  const content = overviewContent.invoices;
  return (
    <section aria-labelledby="recent-invoices-title" className={`flex flex-col items-start gap-md ${portalCardClass}`}>
      <h3 id="recent-invoices-title" className="type-body-md-semibold text-text-primary">
        {content.title}
      </h3>
      <ul className="flex w-full flex-col gap-md">
        {invoices.map((invoice, index) => (
          <li key={invoice.id} className="flex flex-col gap-md">
            {index > 0 && <Divider />}
            <div className="flex items-center justify-between gap-md">
              <div className="flex flex-col">
                <span className="type-body-md-medium text-text-primary">{invoice.date}</span>
                <span dir="auto" className="self-start type-body-xs-regular text-text-tertiary">
                  {invoice.productName}
                </span>
              </div>
              <InvoiceDownload invoice={invoice} />
            </div>
          </li>
        ))}
      </ul>
      <Link href={content.viewAll.href} className={portalLinkClass}>
        {content.viewAll.label}
      </Link>
    </section>
  );
}
