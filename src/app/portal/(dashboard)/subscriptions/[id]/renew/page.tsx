import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { Breadcrumb } from "@/components/portal/Breadcrumb";
import { DevPreviewSwitch } from "@/components/portal/DevPreviewSwitch";
import { PayButton, RenewalFailedAlert, RenewalForm } from "@/components/portal/RenewalForm";
import {
  Amount,
  Divider,
  portalCardClass,
  portalCardTitleClass,
  portalColumnsClass,
  portalContentClass,
  portalLinkClass,
} from "@/components/portal/ui";
import { Button, ButtonLink, buttonClassName, buttonLabelClassName } from "@/components/ui/Button";
import { CheckIcon, KeeploMarkIcon } from "@/components/ui/icons";
import { portalRenewPath, portalSubscriptionPath } from "@/content/navigation";
import { currency, overviewContent, portalMeta, renewalContent, subscriptionDetailsContent } from "@/content/portal";
import { getPortalRenewal } from "@/lib/portal/data";
import type { PortalRenewal } from "@/lib/portal/types";
import { createPageMetadata } from "@/lib/metadata";

const content = renewalContent;
type Props = PageProps<"/portal/subscriptions/[id]/renew">;

/* Account page: never indexed and not listed in the sitemap (src/config/routes.ts). */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return createPageMetadata({ path: portalRenewPath(id), title: portalMeta.renewal.title, noIndex: true });
}

/*
 * Renewal Payment (Figma desktop 282:4536, mobile 282:18842) and its
 * states: processing, failed, success (desktop 282:5248, mobile 282:19118).
 *   desktop  payment method and billing details (780) | order summary (396)
 *   mobile   payment method, billing details, then the summary
 * Card details are entered at the payment gateway, not here (client
 * decision, 2026-11-19), so the Figma "New card" fields (282:4760) are not
 * built: "استخدام طريقة دفع أخرى" goes to the gateway's page.
 */
export default function PortalRenewPage({ params }: Props) {
  return (
    <Suspense>
      <Renewal params={params} />
    </Suspense>
  );
}

async function Renewal({ params }: Pick<Props, "params">) {
  const { id } = await params;
  const renewal = await getPortalRenewal(id);
  if (!renewal) notFound();
  const { subscription } = renewal;

  const breadcrumb = (
    <Breadcrumb
      parents={[
        subscriptionDetailsContent.breadcrumbParent,
        { label: subscription.productName, href: portalSubscriptionPath(subscription.id) },
      ]}
      current={content.title}
    />
  );
  const success = <RenewalSuccess renewal={renewal} />;

  return (
    <RevealGroup as="section" aria-labelledby="renewal-title" className={portalContentClass}>
      <div data-reveal="" style={revealOrder(0)}>
        {breadcrumb}
      </div>
      <DevPreviewSwitch previews={{ success }}>
        {renewal.result === "succeeded" ? success : <RenewalCheckout renewal={renewal} />}
      </DevPreviewSwitch>
    </RevealGroup>
  );
}

function RenewalCheckout({ renewal }: { renewal: PortalRenewal }) {
  const failed = renewal.result === "failed";
  return (
    <>
      <h2 id="renewal-title" data-reveal="" style={revealOrder(1)} className="type-display-sm-bold text-text-primary">
        {content.title}
      </h2>
      <RenewalFailedAlert failed={failed} />
      <RenewalForm>
        <div className={portalColumnsClass}>
          <div data-reveal="" style={revealOrder(2)} className="flex flex-col gap-md">
            <PaymentMethodCard renewal={renewal} />
            <BillingDetailsCard renewal={renewal} />
          </div>
          <div data-reveal="" style={revealOrder(3)}>
            <OrderSummary renewal={renewal}>
              <PayButton failed={failed} />
            </OrderSummary>
          </div>
        </div>
      </RenewalForm>
    </>
  );
}

/** Figma "Payment option" (Default / Selected) with its radio. */
function PaymentOption({
  value,
  label,
  meta,
  defaultChecked,
}: {
  value: string;
  label: ReactNode;
  meta?: string;
  defaultChecked?: boolean;
}) {
  return (
    <label
      className={
        "flex cursor-pointer items-center justify-between gap-md rounded-lg border border-border-default bg-surface-primary px-md py-sm " +
        "transition-colors duration-150 ease-out hover:border-border-strong " +
        "has-checked:border-brand-primary has-checked:bg-navy-50 has-checked:shadow-[inset_0_0_0_0.5px_var(--brand-primary)] " +
        "has-focus-visible:shadow-[0_0_0_3px_var(--navy-300)]"
      }
    >
      <span className="flex items-center gap-sm">
        <input
          type="radio"
          name="paymentChoice"
          value={value}
          defaultChecked={defaultChecked}
          className="size-5 shrink-0 cursor-pointer appearance-none rounded-full border-[1.5px] border-border-strong bg-surface-primary transition-[border] duration-150 ease-out checked:border-[6px] checked:border-brand-primary focus-visible:outline-none"
        />
        <span className="type-body-md-semibold text-text-primary">{label}</span>
      </span>
      {meta && <span className="type-body-sm-regular text-text-tertiary">{meta}</span>}
    </label>
  );
}

function PaymentMethodCard({ renewal }: { renewal: PortalRenewal }) {
  const saved = renewal.paymentMethod;
  return (
    <section aria-labelledby="payment-choice-title" className={`flex flex-col gap-md ${portalCardClass}`}>
      <h3 id="payment-choice-title" className={portalCardTitleClass}>
        {content.paymentTitle}
      </h3>
      <div role="radiogroup" aria-labelledby="payment-choice-title" className="flex flex-col gap-md">
        {saved && (
          <PaymentOption
            value="saved"
            defaultChecked
            meta={content.savedCardMeta}
            label={
              <>
                {overviewContent.paymentMethod.cardEndingIn} <span dir="ltr">{saved.last4}</span>
              </>
            }
          />
        )}
        <PaymentOption value="other" label={content.otherMethod} defaultChecked={!saved} />
      </div>
      <div className="flex flex-wrap items-center gap-xs">
        <span className="type-body-xs-regular text-text-tertiary">{content.accepted.label}</span>
        {content.accepted.methods.map((method) => (
          <span
            key={method}
            className="rounded-sm border border-border-default bg-surface-primary px-sm py-2xs type-body-xs-semibold text-text-secondary"
          >
            {method}
          </span>
        ))}
      </div>
    </section>
  );
}

function BillingDetailsCard({ renewal }: { renewal: PortalRenewal }) {
  return (
    <section aria-labelledby="billing-details-title" className={`flex flex-col gap-md ${portalCardClass}`}>
      <div className="flex items-center justify-between gap-md">
        <h3 id="billing-details-title" className={portalCardTitleClass}>
          {content.billingTitle}
        </h3>
        <Link href={content.edit.href} className={portalLinkClass}>
          {content.edit.label}
        </Link>
      </div>
      <div className="flex flex-col gap-3xs">
        <span className="type-body-md-semibold text-text-primary">{renewal.billingDetails.companyName}</span>
        <span dir="ltr" className="self-start type-body-sm-regular text-text-secondary">
          {renewal.billingDetails.email}
        </span>
      </div>
    </section>
  );
}

function SummaryLine({ label, children, strong }: { label: string; children: ReactNode; strong?: boolean }) {
  return (
    <div className="flex min-h-7 items-center justify-between gap-md">
      <dt className={strong ? "type-body-md-semibold text-text-primary" : "type-body-sm-regular text-text-secondary"}>
        {label}
      </dt>
      <dd className={strong ? "type-body-md-semibold text-text-primary" : "type-body-md-medium text-text-primary"}>
        {children}
      </dd>
    </div>
  );
}

function OrderSummary({ renewal, children }: { renewal: PortalRenewal; children: ReactNode }) {
  const { subscription, renewalPeriod, nextRenewal, amount, vat, total } = renewal;
  return (
    <section aria-labelledby="order-summary-title" className={`flex flex-col gap-md ${portalCardClass}`}>
      <h3 id="order-summary-title" className={portalCardTitleClass}>
        {content.summaryTitle}
      </h3>
      <div className="flex items-center gap-sm">
        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-lg bg-surface-tint-coral">
          <KeeploMarkIcon className="h-3.5 w-7" />
        </span>
        <span dir="auto" className="type-body-md-semibold text-text-primary">
          {subscription.productName}
        </span>
      </div>
      <Divider />
      <dl className="flex flex-col gap-md">
        <SummaryLine label={content.labels.plan}>{subscription.planName}</SummaryLine>
        <SummaryLine label={content.labels.period}>{renewalPeriod}</SummaryLine>
        <SummaryLine label={content.labels.nextRenewal}>{nextRenewal}</SummaryLine>
      </dl>
      <Divider />
      <dl className="flex flex-col gap-md">
        <SummaryLine label={content.labels.amount}>
          <Bracketed>
            <Amount value={amount} currency={currency} />
          </Bracketed>
        </SummaryLine>
        <SummaryLine label={content.labels.vat}>
          <Bracketed>
            <Amount value={vat} currency={currency} />
          </Bracketed>
        </SummaryLine>
      </dl>
      <Divider />
      <dl>
        <SummaryLine label={content.labels.total} strong>
          <Bracketed>
            <Amount value={total} currency={currency} />
          </Bracketed>
        </SummaryLine>
      </dl>
      <p className="type-body-xs-regular text-text-tertiary">{content.terms}</p>
      {children}
    </section>
  );
}

/** PLACEHOLDER brackets around amounts the backend hasn't provided yet ("[ ر.س ]" in Figma). */
function Bracketed({ children }: { children: ReactNode }) {
  return <>[ {children} ]</>;
}

function RenewalSuccess({ renewal }: { renewal: PortalRenewal }) {
  const success = content.success;
  const { subscription } = renewal;
  return (
    <div
      data-reveal=""
      style={revealOrder(1)}
      className="flex flex-col items-center gap-lg rounded-3xl border border-border-default bg-surface-primary px-lg py-4xl text-center md:px-5xl md:py-6xl"
    >
      <span
        aria-hidden="true"
        className="grid size-16 place-items-center rounded-full bg-brand-tertiary text-brand-primary"
      >
        <CheckIcon className="h-[17px] w-6" />
      </span>
      <div className="flex flex-col gap-xs">
        <h2 id="renewal-title" className="type-display-sm-bold text-text-primary">
          {success.title}
        </h2>
        <p className="type-body-md-regular text-text-secondary lg:type-body-lg-regular">
          {success.subtitle(subscription.productName, renewal.nextRenewal)}
        </p>
      </div>
      <dl className="w-full max-w-[480px] rounded-xl bg-surface-subtle px-lg py-2xs text-start">
        {[
          { label: success.product, value: <span dir="auto">{subscription.productName}</span> },
          {
            label: success.paid,
            value: (
              <Bracketed>
                <Amount value={renewal.total} currency={currency} />
              </Bracketed>
            ),
          },
          { label: success.nextRenewal, value: renewal.nextRenewal },
        ].map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-md border-b border-border-default py-sm last:border-b-0"
          >
            <dt className="type-body-sm-regular text-text-tertiary">{row.label}</dt>
            <dd className="type-body-md-semibold text-text-primary">{row.value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex w-full flex-col gap-xs md:w-auto md:flex-row md:items-center md:gap-sm">
        <ButtonLink href={success.back.href} variant="primary" size="sm-lg">
          {success.back.label}
        </ButtonLink>
        {/* Disabled until the backend provides the invoice file. */}
        {renewal.invoiceUrl ? (
          <a href={renewal.invoiceUrl} download className={buttonClassName("tertiary", "sm-lg")}>
            <span className={buttonLabelClassName["sm-lg"]}>{success.invoice}</span>
          </a>
        ) : (
          <Button variant="tertiary" size="sm-lg" disabled>
            {success.invoice}
          </Button>
        )}
      </div>
    </div>
  );
}
