import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { PaymentMethodCard, RecentInvoicesCard } from "@/components/portal/BillingCards";
import { DevPreviewSwitch } from "@/components/portal/DevPreviewSwitch";
import { PortalEmptyState } from "@/components/portal/PortalEmptyState";
import { PortalNotice } from "@/components/portal/PortalNotice";
import { SubscriptionSummaryCard } from "@/components/portal/SubscriptionSummaryCard";
import { portalContentClass, portalSectionTitleClass } from "@/components/portal/ui";
import { overviewContent, portalMeta } from "@/content/portal";
import { getPortalOverview } from "@/lib/portal/data";
import { createPageMetadata } from "@/lib/metadata";

/* Account page: never indexed and not listed in the sitemap (src/config/routes.ts). */
export const metadata = createPageMetadata({ ...portalMeta.overview, noIndex: true });

/** The Figma frame shows the two latest invoices. */
const recentInvoiceCount = 2;

/*
 * Portal Overview (Figma desktop 266:17634, mobile 282:17319).
 *   desktop  subscriptions (780) and billing (396) side by side
 *   tablet   stacked like mobile, with the desktop card layout and the two
 *            billing cards side by side (derived)
 *   mobile   subscriptions, then billing
 * States: payment method updated (notice from the backend), no
 * subscriptions (wireframe 11:2469, ?preview=no-subscriptions in dev).
 * Payment and invoice cards only show once there is something to show,
 * like the wireframe annotation for Billing ("until the first payment").
 */
export default async function PortalOverviewPage() {
  const overview = await getPortalOverview();
  const invoices = overview.recentInvoices.slice(0, recentInvoiceCount);
  const hasBilling = overview.paymentMethod !== null || invoices.length > 0;

  const empty = (
    <RevealGroup>
      <div data-reveal="" style={revealOrder(0)}>
        <PortalEmptyState {...overviewContent.empty} />
      </div>
    </RevealGroup>
  );

  return (
    <div className={portalContentClass}>
      <PortalNotice notice={overview.notice} />

      <DevPreviewSwitch previews={{ "no-subscriptions": empty }}>
        {overview.subscriptions.length === 0 ? (
          empty
        ) : (
          <div
            className={`grid gap-3xl lg:items-start lg:gap-xl ${hasBilling ? "lg:grid-cols-[minmax(0,780fr)_minmax(0,396fr)]" : ""}`}
          >
            <RevealGroup as="section" aria-labelledby="overview-subscriptions" className="flex flex-col gap-md">
              <h2 id="overview-subscriptions" data-reveal="" style={revealOrder(0)} className={portalSectionTitleClass}>
                {overviewContent.subscriptionsTitle}
              </h2>
              {overview.subscriptions.map((subscription, index) => (
                <div key={subscription.id} data-reveal="" style={revealOrder(index + 1)}>
                  <SubscriptionSummaryCard subscription={subscription} />
                </div>
              ))}
            </RevealGroup>

            {hasBilling && (
              <RevealGroup as="section" aria-labelledby="overview-billing" className="flex flex-col gap-md">
                <h2 id="overview-billing" data-reveal="" style={revealOrder(0)} className={portalSectionTitleClass}>
                  {overviewContent.billingTitle}
                </h2>
                {/* Tablet (derived): the two billing cards side by side. */}
                <div className="grid gap-md md:grid-cols-2 md:items-start lg:grid-cols-1">
                  {overview.paymentMethod && (
                    <div data-reveal="" style={revealOrder(1)}>
                      <PaymentMethodCard paymentMethod={overview.paymentMethod} />
                    </div>
                  )}
                  {invoices.length > 0 && (
                    <div data-reveal="" style={revealOrder(2)}>
                      <RecentInvoicesCard invoices={invoices} />
                    </div>
                  )}
                </div>
              </RevealGroup>
            )}
          </div>
        )}
      </DevPreviewSwitch>
    </div>
  );
}
