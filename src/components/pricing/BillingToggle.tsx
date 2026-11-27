"use client";

import type { KeyboardEvent } from "react";
import type { BillingPeriod, PricingContent } from "@/content/keeplo-ring-pricing";

/*
 * Monthly / yearly switch (Figma "Ring / Billing toggle"): a pill (#f2f2f2,
 * grey-100 edge) with two "Ring / Segment" options; the selected one is navy.
 * The yearly option can carry a savings chip (gold when selected).
 * A radio group: arrow keys move between the options.
 */
export function BillingToggle({
  billing,
  period,
  onChange,
}: {
  billing: PricingContent["billing"];
  period: BillingPeriod;
  onChange: (period: BillingPeriod) => void;
}) {
  const index = billing.options.findIndex((option) => option.period === period);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    // RTL: left moves to the next option.
    const delta = event.key === "ArrowLeft" ? 1 : event.key === "ArrowRight" ? -1 : 0;
    if (!delta) return;
    event.preventDefault();
    const next = (index + delta + billing.options.length) % billing.options.length;
    onChange(billing.options[next].period);
    (event.currentTarget.children[next] as HTMLElement | undefined)?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={billing.label}
      onKeyDown={onKeyDown}
      className="inline-flex gap-2xs rounded-full border border-surface-secondary bg-ring-surface-card p-2xs"
    >
      {billing.options.map((option) => {
        const selected = option.period === period;
        return (
          <button
            key={option.period}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(option.period)}
            className={
              "flex h-11 items-center gap-xs rounded-full px-xl type-body-md-medium transition-colors duration-200 ease-out " +
              "focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)] " +
              (selected ? "bg-navy-800 text-text-inverse" : "text-text-secondary hover:text-text-primary")
            }
          >
            {option.label}
            {option.period === "yearly" && billing.yearlySavings && (
              <span
                className={
                  "rounded-full px-xs py-[2px] text-[0.75rem] leading-5 font-semibold text-text-primary transition-colors duration-200 ease-out " +
                  (selected ? "bg-gold-300" : "bg-surface-secondary")
                }
              >
                {billing.yearlySavings}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
