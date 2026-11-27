import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { AutoRenewToggle } from "@/components/portal/AutoRenewToggle";
import { Breadcrumb } from "@/components/portal/Breadcrumb";
import { CancelSubscriptionDialog } from "@/components/portal/CancelSubscriptionDialog";
import { statusTones } from "@/components/portal/SubscriptionSummaryCard";
import {
  Badge,
  Divider,
  portalCardClass,
  portalCardTitleClass,
  portalColumnsClass,
  portalContentClass,
} from "@/components/portal/ui";
import { Button, ButtonLink } from "@/components/ui/Button";
import { portalRenewPath, portalSubscriptionPath } from "@/content/navigation";
import { portalMeta, subscriptionDetailsContent, subscriptionStatusLabels } from "@/content/portal";
import { getPortalSubscription } from "@/lib/portal/data";
import type { PortalSubscriptionDetails } from "@/lib/portal/types";
import { createPageMetadata } from "@/lib/metadata";

const content = subscriptionDetailsContent;

/* Account page: never indexed and not listed in the sitemap (src/config/routes.ts). */
export async function generateMetadata({ params }: PageProps<"/portal/subscriptions/[id]">): Promise<Metadata> {
  const { id } = await params;
  return createPageMetadata({ path: portalSubscriptionPath(id), title: portalMeta.subscription.title, noIndex: true });
}

/*
 * Subscription Details (Figma desktop 266:18223, mobile 282:17773):
 * breadcrumb, product name with its status, the details card with the
 * auto-renew switch, and the renew and cancel cards. The cancel card only
 * shows for active subscriptions; "تجديد الاشتراك" is disabled until the
 * backend says the subscription can be renewed (as drawn).
 *
 * The id comes from the URL, so the content renders inside <Suspense>
 * (cacheComponents).
 */
export default function PortalSubscriptionPage({ params }: PageProps<"/portal/subscriptions/[id]">) {
  return (
    <Suspense>
      <SubscriptionDetails params={params} />
    </Suspense>
  );
}

async function SubscriptionDetails({ params }: Pick<PageProps<"/portal/subscriptions/[id]">, "params">) {
  const { id } = await params;
  const subscription = await getPortalSubscription(id);
  if (!subscription) notFound();

  return (
    <RevealGroup as="section" aria-labelledby="subscription-title" className={portalContentClass}>
      <div data-reveal="" style={revealOrder(0)} className="flex flex-col gap-md lg:gap-xl">
        <Breadcrumb parents={[content.breadcrumbParent]} current={subscription.productName} />
        <div className="flex flex-wrap items-center gap-md">
          <h2 id="subscription-title" dir="auto" className="type-display-sm-bold text-text-primary">
            {subscription.productName}
          </h2>
          <Badge tone={statusTones[subscription.status]}>{subscriptionStatusLabels[subscription.status]}</Badge>
        </div>
      </div>

      <div className={portalColumnsClass}>
        <div data-reveal="" style={revealOrder(1)}>
          <DetailsCard subscription={subscription} />
        </div>
        <div className="grid gap-md md:grid-cols-2 md:items-start lg:grid-cols-1">
          <div data-reveal="" style={revealOrder(2)}>
            <RenewCard subscription={subscription} />
          </div>
          {subscription.status === "active" && (
            <div data-reveal="" style={revealOrder(3)}>
              <CancelCard subscription={subscription} />
            </div>
          )}
        </div>
      </div>
    </RevealGroup>
  );
}

function DetailsCard({ subscription }: { subscription: PortalSubscriptionDetails }) {
  // DOM order follows the mobile frame; from tablet up the grid shows
  // الباقة | الحالة, then دورة الفوترة | التجديد, as on desktop.
  const items = [
    {
      label: content.labels.status,
      value: <Badge tone={statusTones[subscription.status]}>{subscriptionStatusLabels[subscription.status]}</Badge>,
      order: "md:order-2",
    },
    { label: content.labels.plan, value: subscription.planName, order: "md:order-1" },
    { label: content.labels.date, value: subscription.renewalOrEndDate, order: "md:order-4" },
    { label: content.labels.billingCycle, value: subscription.billingCycle, order: "md:order-3" },
  ];

  return (
    <article aria-labelledby="subscription-details-title" className={`flex flex-col gap-md ${portalCardClass}`}>
      <h3 id="subscription-details-title" className={portalCardTitleClass}>
        {content.detailsTitle}
      </h3>
      <dl className="grid md:grid-cols-2 md:gap-x-lg">
        {items.map((item) => (
          <div
            key={item.label}
            className={`flex items-center justify-between gap-2xs border-b border-border-subtle py-sm md:flex-col md:items-start md:justify-start md:border-b-0 ${item.order}`}
          >
            <dt className="type-body-xs-semibold text-text-tertiary">{item.label}</dt>
            <dd className="type-body-md-semibold text-text-primary">{item.value}</dd>
          </div>
        ))}
      </dl>
      {/* An ended subscription has nothing to renew automatically; reactivating goes through the renew card. */}
      {subscription.status === "active" && (
        <>
          <Divider />
          <AutoRenewToggle subscriptionId={subscription.id} enabled={subscription.autoRenew} />
        </>
      )}
    </article>
  );
}

function RenewCard({ subscription }: { subscription: PortalSubscriptionDetails }) {
  return (
    <section aria-labelledby="renew-title" className={`flex flex-col items-start gap-md ${portalCardClass}`}>
      <h3 id="renew-title" className="type-body-md-semibold text-text-primary">
        {content.renew.title}
      </h3>
      <p className="type-body-sm-regular text-text-secondary">{content.renew.description}</p>
      {subscription.canRenew ? (
        <ButtonLink href={portalRenewPath(subscription.id)} variant="secondary" size="sm-md">
          {content.renew.button}
        </ButtonLink>
      ) : (
        <Button variant="secondary" size="sm-md" disabled>
          {content.renew.button}
        </Button>
      )}
    </section>
  );
}

function CancelCard({ subscription }: { subscription: PortalSubscriptionDetails }) {
  return (
    <section aria-labelledby="cancel-title" className={`flex flex-col items-start gap-md ${portalCardClass}`}>
      <h3 id="cancel-title" className="type-body-md-semibold text-text-primary">
        {content.cancel.title}
      </h3>
      <p className="type-body-sm-regular text-text-secondary">
        {content.cancel.descriptionBefore}
        <Link
          href={content.cancel.policy.href}
          className="rounded-xs underline underline-offset-2 hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800"
        >
          {content.cancel.policy.label}
        </Link>
        {content.cancel.descriptionAfter}
      </p>
      <CancelSubscriptionDialog subscriptionId={subscription.id} productName={subscription.productName} />
    </section>
  );
}
