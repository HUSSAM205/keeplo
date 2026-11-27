"use client";

import { useState } from "react";
import { billingContent, currency, paymentStatusLabels, portalA11y } from "@/content/portal";
import type { PaymentStatus, PortalPayment } from "@/lib/portal/types";
import { InvoiceDownload } from "./BillingCards";
import { DataTable, type DataColumn } from "./DataTable";
import { Amount, Badge, portalCardTitleClass } from "./ui";

/*
 * "سجل المدفوعات والفواتير الضريبية" with its status filter (Figma desktop
 * 266:18463, "Filter: Paid" 287:20176, "Filter: Failed" 287:20288; mobile
 * 282:18022, 287:19658, 287:19866). The filter works on the payments the
 * page already has; each chip shows how many match.
 */

type Filter = "all" | PaymentStatus;
const filters: Filter[] = ["all", "paid", "failed"];

const content = billingContent;
const bodyText = "type-body-md-regular text-text-primary";

const columns: DataColumn<PortalPayment>[] = [
  {
    key: "date",
    label: content.columns.date,
    width: "20%",
    render: (row) => <span className={bodyText}>{row.date}</span>,
  },
  {
    key: "product",
    label: content.columns.product,
    width: "21.7%",
    render: (row) => (
      <span dir="auto" className="type-body-sm-semibold text-text-primary">
        {row.productName}
      </span>
    ),
  },
  {
    key: "amount",
    label: content.columns.amount,
    width: "16.7%",
    render: (row) => (
      <span className={bodyText}>
        <Amount value={row.amount} currency={currency} />
      </span>
    ),
  },
  {
    key: "status",
    label: content.columns.status,
    width: "15%",
    render: (row) => (
      <Badge tone={row.status === "paid" ? "success" : "error"}>{paymentStatusLabels[row.status]}</Badge>
    ),
  },
  {
    key: "invoice",
    label: content.columns.invoice,
    width: "26.6%",
    // Failed payments have no tax invoice ("ـــ" in Figma).
    render: (row) =>
      row.status === "paid" ? (
        <InvoiceDownload invoice={{ date: row.date, downloadUrl: row.invoiceUrl }} />
      ) : (
        <span className={bodyText}>
          <span aria-hidden="true">ـــ</span>
          <span className="sr-only">{portalA11y.noInvoice}</span>
        </span>
      ),
  },
];

export function BillingHistory({ payments }: { payments: PortalPayment[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const count = (value: Filter) =>
    value === "all" ? payments.length : payments.filter((p) => p.status === value).length;
  const shown = filter === "all" ? payments : payments.filter((payment) => payment.status === filter);

  return (
    <section aria-labelledby="payment-history-title" className="flex flex-col gap-md lg:gap-xl">
      <div className="flex flex-col gap-md lg:flex-row lg:items-center lg:justify-between">
        <h3 id="payment-history-title" className={portalCardTitleClass}>
          {content.historyTitle}
        </h3>
        <div role="group" aria-label={portalA11y.paymentFilter} className="flex flex-wrap gap-xs">
          {filters.map((value) => {
            const selected = filter === value;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(value)}
                className={
                  "group/chip flex h-[42px] items-center gap-xs rounded-full border px-md type-body-sm-semibold " +
                  "transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)] " +
                  (selected
                    ? "border-navy-900 bg-navy-900 text-text-inverse"
                    : "border-border-default bg-surface-primary text-text-secondary hover:border-border-strong hover:bg-surface-subtle hover:text-text-primary")
                }
              >
                {content.filters[value]}
                {/* Keeps the label and count apart in the accessible name ("مدفوع 2", not "مدفوع2"). */}{" "}
                <span
                  className={
                    "grid min-w-6 place-items-center rounded-full px-xs py-3xs type-body-xs-semibold transition-colors duration-150 ease-out " +
                    (selected
                      ? "bg-navy-700 text-text-inverse"
                      : "bg-surface-subtle text-text-tertiary group-hover/chip:bg-surface-primary group-hover/chip:text-text-secondary")
                  }
                >
                  {count(value)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <DataTable
        caption={content.historyTitle}
        columns={columns}
        rows={shown}
        rowKey={(row) => row.id}
        emptyMessage={content.noMatches}
      />
    </section>
  );
}
