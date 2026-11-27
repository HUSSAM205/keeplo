import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { DataTable, type DataColumn } from "@/components/portal/DataTable";
import { DevPreviewSwitch } from "@/components/portal/DevPreviewSwitch";
import { PortalEmptyState } from "@/components/portal/PortalEmptyState";
import { statusTones } from "@/components/portal/SubscriptionSummaryCard";
import { Badge, PageHeading, portalContentClass } from "@/components/portal/ui";
import { ButtonLink } from "@/components/ui/Button";
import { portalSubscriptionPath } from "@/content/navigation";
import { portalMeta, subscriptionStatusLabels, subscriptionsContent } from "@/content/portal";
import { getPortalSubscriptions } from "@/lib/portal/data";
import type { PortalSubscription } from "@/lib/portal/types";
import { createPageMetadata } from "@/lib/metadata";

/* Account page: never indexed and not listed in the sitemap (src/config/routes.ts). */
export const metadata = createPageMetadata({ ...portalMeta.subscriptions, noIndex: true });

const content = subscriptionsContent;
const bodyText = "type-body-md-regular text-text-primary";

/*
 * My Subscriptions (Figma desktop 266:17985, mobile 282:17524): one row per
 * subscription. Active ones get "إدارة الاشتراك" (secondary), others
 * "عرض التفاصيل" (tertiary); both open the subscription's details.
 * Empty: wireframe 11:2558 (?preview=empty in dev).
 */
const columns: DataColumn<PortalSubscription>[] = [
  {
    key: "product",
    label: content.columns.product,
    width: "25%",
    render: (row) => (
      <span dir="auto" className="type-body-sm-semibold text-text-primary">
        {row.productName}
      </span>
    ),
  },
  {
    key: "plan",
    label: content.columns.plan,
    width: "18.4%",
    render: (row) => <span className={bodyText}>{row.planName}</span>,
  },
  {
    key: "status",
    label: content.columns.status,
    width: "15%",
    render: (row) => <Badge tone={statusTones[row.status]}>{subscriptionStatusLabels[row.status]}</Badge>,
  },
  {
    key: "date",
    label: content.columns.date,
    width: "20%",
    render: (row) => <span className={bodyText}>{row.renewalOrEndDate}</span>,
  },
  {
    key: "actions",
    label: content.columns.actions,
    width: "21.6%",
    hideLabel: true,
    footer: true,
    render: (row) => {
      const active = row.status === "active";
      return (
        <ButtonLink href={portalSubscriptionPath(row.id)} variant={active ? "secondary" : "tertiary"} size="sm-md">
          {active ? content.manage : content.viewDetails}
        </ButtonLink>
      );
    },
  },
];

export default async function PortalSubscriptionsPage() {
  const subscriptions = await getPortalSubscriptions();
  const empty = <PortalEmptyState {...content.empty} headingLevel="h3" />;

  return (
    <RevealGroup as="section" aria-labelledby="subscriptions-title" className={portalContentClass}>
      <div data-reveal="" style={revealOrder(0)}>
        <PageHeading id="subscriptions-title" title={content.title} subtitle={content.subtitle} />
      </div>
      <div data-reveal="" style={revealOrder(1)}>
        <DevPreviewSwitch previews={{ empty }}>
          {subscriptions.length === 0 ? (
            empty
          ) : (
            <DataTable caption={content.title} columns={columns} rows={subscriptions} rowKey={(row) => row.id} />
          )}
        </DevPreviewSwitch>
      </div>
    </RevealGroup>
  );
}
