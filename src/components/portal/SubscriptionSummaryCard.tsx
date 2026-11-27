import { ButtonLink } from "@/components/ui/Button";
import { KeeploMarkIcon } from "@/components/ui/icons";
import { portalSubscriptionPath } from "@/content/navigation";
import { subscriptionLabels, subscriptionStatusLabels } from "@/content/portal";
import type { PortalSubscription, SubscriptionStatus } from "@/lib/portal/types";
import { Badge, Divider, portalCardClass, type BadgeTone } from "./ui";

/*
 * Subscription card of the Overview (Figma "Subscription card": desktop
 * 266:17661, mobile 282:17362): product, status, plan / billing cycle /
 * next renewal, and "إدارة الاشتراك".
 *
 * The three details sit in a row with dividers from tablet up; on mobile
 * they stack as label/value rows.
 */

export const statusTones: Record<SubscriptionStatus, BadgeTone> = {
  active: "success",
  expired: "error",
};

/** Product mark tile (Figma "Product icon": 48px, coral tint, 16px radius). */
export function ProductIcon() {
  return (
    <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-xl bg-surface-tint-coral">
      <KeeploMarkIcon className="h-4 w-8" />
    </span>
  );
}

export function SubscriptionSummaryCard({
  subscription,
  headingLevel: Heading = "h3",
}: {
  subscription: PortalSubscription;
  headingLevel?: "h2" | "h3";
}) {
  const details = [
    { label: subscriptionLabels.plan, value: subscription.planName },
    { label: subscriptionLabels.billingCycle, value: subscription.billingCycle },
    { label: subscriptionLabels.nextRenewal, value: subscription.renewalOrEndDate },
  ];

  return (
    <article className={`flex flex-col gap-lg ${portalCardClass}`}>
      <div className="flex items-center justify-between gap-md">
        <div className="flex min-w-0 items-center gap-sm">
          <ProductIcon />
          <div className="flex min-w-0 flex-col">
            <Heading dir="auto" className="self-start type-display-xs-bold text-text-primary">
              {subscription.productName}
            </Heading>
            <p className="type-body-sm-regular text-text-secondary">{subscription.productTagline}</p>
          </div>
        </div>
        <Badge tone={statusTones[subscription.status]}>{subscriptionStatusLabels[subscription.status]}</Badge>
      </div>

      <Divider />

      <dl className="flex flex-col md:flex-row md:gap-lg">
        {details.map((detail) => (
          // Mobile: rows split by bottom borders. Tablet and up: columns split by 1px start borders.
          <div
            key={detail.label}
            className="flex items-center justify-between gap-2xs border-b border-border-subtle py-sm last:border-b-0 md:flex-1 md:flex-col md:items-start md:justify-start md:border-b-0 md:py-0 md:not-first:border-s md:not-first:ps-lg"
          >
            <dt className="type-body-xs-semibold text-text-tertiary">{detail.label}</dt>
            <dd className="type-body-md-semibold text-text-primary">{detail.value}</dd>
          </div>
        ))}
      </dl>

      <Divider />

      <div className="flex">
        <ButtonLink
          href={portalSubscriptionPath(subscription.id)}
          variant="secondary"
          size="sm-lg"
          className="w-full md:w-auto"
        >
          {subscriptionLabels.manage}
        </ButtonLink>
      </div>
    </article>
  );
}
