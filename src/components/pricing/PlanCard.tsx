import { ButtonLink } from "@/components/ui/Button";
import type { BillingPeriod, PricingContent, PricingPlan } from "@/content/keeplo-ring-pricing";

/*
 * Plan card (Figma "Ring / Plan card", Type=Default / Featured).
 * - Default: white, 1px navy edge, radius 32, outline button.
 * - Featured: navy, a little larger, badge on top, gold ticks, coral button.
 * Text is right-aligned (start); the button sits at the bottom.
 */

const looks = {
  default: {
    // Figma 521px; the row stretches all cards to the tallest one (PricingPlans).
    card: "border border-navy-800 bg-surface-primary lg:min-h-[521px]",
    name: "text-text-primary",
    amount: "text-text-primary",
    muted: "text-text-secondary",
    feature: "text-text-primary",
    tick: { fill: "var(--grey-100)", stroke: "var(--navy-800)" },
    pending: "border-border-default text-text-tertiary",
    button: "secondary",
  },
  featured: {
    card: "bg-surface-brand",
    name: "text-text-inverse",
    amount: "text-text-inverse",
    muted: "text-text-inverse-secondary",
    feature: "text-text-inverse",
    tick: { fill: "var(--gold-300)", stroke: "var(--navy-600)" },
    pending: "border-grey-400 text-text-inverse-secondary",
    button: "primary",
  },
} as const;

function Tick({ fill, stroke }: { fill: string; stroke: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false" className="size-5 shrink-0">
      <circle cx={10} cy={10} r={9} fill={fill} />
      <path d="m6.5 10.5 2.5 2.5 4.5-5" fill="none" stroke={stroke} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** "1,200" */
function formatAmount(price: number) {
  return price.toLocaleString("en-US");
}

export function PlanCard({
  plan,
  period,
  content,
}: {
  plan: PricingPlan;
  period: BillingPeriod;
  content: Pick<PricingContent, "billing" | "currency" | "pendingPrice">;
}) {
  const look = looks[plan.featured ? "featured" : "default"];
  const unit = content.billing.options.find((option) => option.period === period)?.unit ?? "";
  const price = plan.price[period];
  const priceText = plan.priceLabel ?? (price === null ? content.pendingPrice : null);

  return (
    <article
      aria-labelledby={`plan-${plan.id}`}
      className={`flex w-full flex-col items-start rounded-3xl px-2xl py-3xl ${look.card}`}
    >
      {plan.badge && (
        <span className="mb-md rounded-full bg-navy-700 px-sm py-2xs text-[0.75rem] leading-5 font-semibold text-text-inverse">
          {plan.badge}
        </span>
      )}

      <h3 id={`plan-${plan.id}`} className={`type-display-xs-bold ${look.name}`}>
        {plan.name}
      </h3>

      {/* Price: amount and currency, then the period. Changes with the toggle.
          Without a set amount, a short text ("حسب الطلب", "نحددها قريب") in its place. */}
      {priceText ? (
        <p className={`mt-[18px] type-display-md-bold ${look.amount}`}>{priceText}</p>
      ) : (
        <p className="mt-[18px] flex items-end gap-xs">
          <span key={`${period}-${price}`} className={`ring-price-swap type-display-lg-bold ${look.amount}`}>
            {formatAmount(price as number)}{" "}
            {/* Pure Thmanyah, so "ر.س" forms the font's riyal symbol (as in Figma). */}
            <span className="font-(family-name:--font-stack-display-pure)">{content.currency}</span>
          </span>
          <span className={`pb-1 type-body-md-medium ${look.muted}`}>{unit}</span>
        </p>
      )}

      <p className={`mt-xs type-body-md-regular ${look.muted}`}>{plan.description}</p>

      <ul className="mt-xl mb-xl flex flex-col items-start gap-sm">
        {plan.features.map((feature, index) =>
          feature.pending ? (
            <li
              key={`${feature.label}-${index}`}
              className={`rounded-sm border border-dashed px-xs py-[2px] type-body-sm-regular ${look.pending}`}
            >
              {feature.label}
            </li>
          ) : (
            <li key={feature.label} className={`flex items-start gap-xs text-start type-body-md-medium ${look.feature}`}>
              {/* Centred on the first line when a feature wraps. */}
              <span className="flex h-[1lh] items-center">
                <Tick {...look.tick} />
              </span>
              {feature.label}
            </li>
          ),
        )}
      </ul>

      <ButtonLink href={plan.action.href} variant={look.button} size="md-lg" className="mt-auto w-full">
        {plan.action.label}
      </ButtonLink>
    </article>
  );
}
