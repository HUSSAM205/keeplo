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
    // Figma 521px; a little more so the two plain cards stay the same height with real text.
    card: "border border-navy-800 bg-surface-primary lg:min-h-[540px]",
    name: "text-text-primary",
    amount: "text-text-primary",
    muted: "text-text-secondary",
    feature: "text-text-primary",
    tick: { fill: "var(--grey-100)", stroke: "var(--navy-800)" },
    pending: "border-border-default text-text-tertiary",
    button: "secondary",
  },
  featured: {
    card: "bg-surface-brand lg:min-h-[601px]",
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

/** "1,200" for a set price; the pending mark when it isn't decided. */
function formatAmount(price: number | null, pending: string) {
  return price === null ? pending : price.toLocaleString("en-US");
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

      {/* Price: amount and currency, then the period. Changes with the toggle. */}
      <p className="mt-[18px] flex items-end gap-xs">
        <span key={`${period}-${price}`} className={`ring-price-swap type-display-lg-bold ${look.amount}`}>
          {formatAmount(price, content.pendingPrice)}{" "}
          {/* Pure Thmanyah, so "ر.س" forms the font's riyal symbol (as in Figma). */}
          <span className="font-(family-name:--font-stack-display-pure)">{content.currency}</span>
        </span>
        <span className={`pb-1 type-body-md-medium ${look.muted}`}>{unit}</span>
      </p>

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
            <li key={feature.label} className={`flex items-center gap-xs type-body-md-medium ${look.feature}`}>
              <Tick {...look.tick} />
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
