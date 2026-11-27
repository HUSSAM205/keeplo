import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { CardVisual, UpdatePaymentMethodButton } from "@/components/portal/BillingCards";
import { BillingHistory } from "@/components/portal/BillingHistory";
import { DevPreviewSwitch } from "@/components/portal/DevPreviewSwitch";
import { PortalEmptyState } from "@/components/portal/PortalEmptyState";
import { PortalNotice } from "@/components/portal/PortalNotice";
import { PageHeading, portalCardClass, portalContentClass } from "@/components/portal/ui";
import { billingContent, overviewContent, portalMeta } from "@/content/portal";
import { getPortalBilling } from "@/lib/portal/data";
import type { PortalPaymentMethod } from "@/lib/portal/types";
import { createPageMetadata } from "@/lib/metadata";

/* Account page: never indexed and not listed in the sitemap (src/config/routes.ts). */
export const metadata = createPageMetadata({ ...portalMeta.billing, noIndex: true });

const content = billingContent;

/*
 * Billing & Payments (Figma desktop 266:18463, mobile 282:18022): saved
 * payment method with "تحديث طريقة الدفع" (hands off to the payment
 * gateway, see UpdatePaymentMethodButton), then the payment history with
 * its filter. States: payment method updated (notice from the backend,
 * ?preview=payment-updated), no payments yet (wireframe 11:2654, replaces
 * both cards; ?preview=empty).
 */
export default async function PortalBillingPage() {
  const billing = await getPortalBilling();
  const empty = <PortalEmptyState {...content.empty} headingLevel="h3" />;

  return (
    <RevealGroup as="section" aria-labelledby="billing-title" className={portalContentClass}>
      <PortalNotice notice={billing.notice} />
      <div data-reveal="" style={revealOrder(0)}>
        <PageHeading id="billing-title" title={content.title} subtitle={content.subtitle} />
      </div>
      <DevPreviewSwitch previews={{ empty }}>
        {billing.payments.length === 0 && !billing.paymentMethod ? (
          empty
        ) : (
          <>
            {billing.paymentMethod && (
              <div data-reveal="" style={revealOrder(1)}>
                <PaymentMethodRow paymentMethod={billing.paymentMethod} />
              </div>
            )}
            {billing.payments.length > 0 && (
              <div data-reveal="" style={revealOrder(2)}>
                <BillingHistory payments={billing.payments} />
              </div>
            )}
          </>
        )}
      </DevPreviewSwitch>
    </RevealGroup>
  );
}

/** Figma "Payment method card" 266:18657 (mobile 282:18226). */
function PaymentMethodRow({ paymentMethod }: { paymentMethod: PortalPaymentMethod }) {
  return (
    <div className={`flex flex-col gap-md md:flex-row md:items-center md:justify-between ${portalCardClass}`}>
      <div className="flex items-center gap-md">
        <CardVisual size="lg" />
        <div className="flex flex-col">
          <span className="type-body-xs-semibold text-text-tertiary">{content.paymentMethodLabel}</span>
          <span className="type-body-lg-semibold text-text-primary">
            {overviewContent.paymentMethod.cardEndingIn} <span dir="ltr">{paymentMethod.last4}</span>
          </span>
        </div>
      </div>
      <UpdatePaymentMethodButton label={content.updatePaymentMethod} appearance="button" />
    </div>
  );
}
