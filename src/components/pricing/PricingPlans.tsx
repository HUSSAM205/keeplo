"use client";

import { useState } from "react";
import type { PricingContent } from "@/content/keeplo-ring-pricing";
import { revealOrder } from "@/components/motion/reveal-order";
import { BillingToggle } from "./BillingToggle";
import { PlanCard } from "./PlanCard";

/*
 * Reusable pricing block: the monthly / yearly toggle, the plan cards and the
 * contact link under them, all driven by a PricingContent object
 * (e.g. src/content/keeplo-ring-pricing.ts). Place it inside a <RevealGroup>.
 *
 * Layout: cards side by side from lg (the featured one taller, all centred
 * vertically), stacked and centred below lg.
 */
export function PricingPlans({ content, revealFrom = 0 }: { content: PricingContent; revealFrom?: number }) {
  const [period, setPeriod] = useState(content.billing.initial);

  return (
    <div className="flex w-full flex-col items-center gap-4xl">
      <div data-reveal="" style={revealOrder(revealFrom)}>
        <BillingToggle billing={content.billing} period={period} onChange={setPeriod} />
      </div>

      {/* From lg, cards share one height; the featured one reaches 40px further
          up and down (Figma: 521 vs 601px). */}
      <ul className="flex w-full flex-col items-center gap-xl lg:flex-row lg:items-stretch lg:justify-center lg:py-10">
        {content.plans.map((plan, index) => (
          <li
            key={plan.id}
            data-reveal=""
            style={revealOrder(revealFrom + 1 + index)}
            className={`flex w-full ${plan.featured ? "max-w-[380px] lg:-my-10" : "max-w-[360px]"} lg:flex-1`}
          >
            <PlanCard plan={plan} period={period} content={content} />
          </li>
        ))}
      </ul>

      <a
        href={content.footerLink.href}
        data-reveal=""
        style={revealOrder(revealFrom + 1 + content.plans.length)}
        className="group flex items-center gap-2xs rounded-sm border-b border-navy-800 pb-0.5 type-body-sm-semibold text-text-primary focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)]"
      >
        {content.footerLink.label}
        <span aria-hidden="true" className="transition-[translate] duration-200 ease-out group-hover:-translate-x-0.5 motion-reduce:transition-none">
          ←
        </span>
      </a>
    </div>
  );
}
