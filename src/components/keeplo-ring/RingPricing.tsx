import { ringSectionIds } from "@/content/keeplo-ring";
import { ringPricingContent } from "@/content/keeplo-ring-pricing";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { PricingPlans } from "@/components/pricing/PricingPlans";
import { GiftIcon } from "@/components/ui/icons";

/*
 * "الباقات" (Figma "05 Pricing Plans (3 plans)" desktop 363:19572, "06 Pricing ·
 * Mobile" 338:15336): heading, then the reusable pricing block. Plans,
 * prices and buttons live in src/content/keeplo-ring-pricing.ts.
 */
export function RingPricing() {
  const content = ringPricingContent;

  return (
    <section
      id={ringSectionIds.pricing}
      aria-labelledby="ring-pricing-title"
      className="relative scroll-mt-[72px] py-5xl lg:scroll-mt-[96px] lg:pt-4xl lg:pb-7xl"
    >
      <RevealGroup className="layout-container flex flex-col items-center gap-2xl text-center lg:gap-2xl">
        <div className="flex max-w-[655px] flex-col items-center gap-md">
          {/* Limited offer (client copy, no Figma frame): gold pill above the heading. */}
          {content.offer && (
            <p
              data-reveal=""
              style={revealOrder(0)}
              className="mb-xs flex items-center gap-xs rounded-full border border-gold-300 bg-surface-accent-gold py-xs ps-xs pe-md type-body-md-semibold text-text-primary"
            >
              <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-gold-300">
                <GiftIcon className="size-4" />
              </span>
              {content.offer}
            </p>
          )}
          <p data-reveal="" style={revealOrder(0)} className="flex items-center gap-xs type-body-sm-semibold text-text-secondary">
            <span aria-hidden="true" className="size-[7px] rounded-full bg-brand-secondary" />
            {content.eyebrow}
          </p>
          <h2 id="ring-pricing-title" data-reveal="" style={revealOrder(0)} className="type-display-lg-bold text-text-primary">
            {content.heading}
          </h2>
          <p data-reveal="" style={revealOrder(1)} className="type-body-lg-regular text-text-secondary">
            {content.subheading}
          </p>
        </div>

        <PricingPlans content={content} revealFrom={2} />
      </RevealGroup>
    </section>
  );
}
