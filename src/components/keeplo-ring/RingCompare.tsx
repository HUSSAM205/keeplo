import { ringCompareContent } from "@/content/keeplo-ring";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { RingReceipt } from "./RingReceipt";
import { RingMarquee } from "./RingMarquee";

/*
 * "قارن بنفسك" (Figma "Frame 76" desktop 363:21723, "03 Compare · Mobile"
 * 338:14104): navy section, two receipts (the pager, then Keeplo Ring) with
 * "بدّلناه" between them, and the scrolling band at the bottom.
 *
 * Layout: side by side from lg (pager at the start/right, tilted 3°; Ring
 * receipt at the end/left, tilted -1.5°), stacked below lg with a down arrow.
 * The receipts are the 430px Figma slips, zoomed to fit: 0.67 on the
 * narrowest phones, 0.77 from 390px (mobile frame), full size from md; the
 * side-by-side row is 0.85 at lg and full size from xl.
 */

function SwapBadge({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`flex flex-col items-center gap-sm px-xl py-md text-text-inverse ${className}`}>
      {/* Points from the pager to Keeplo Ring: down when stacked, left (forward in RTL) side by side. */}
      <svg viewBox="0 0 40 16" aria-hidden="true" focusable="false" className="h-4 w-10 -rotate-90 lg:rotate-0">
        <path
          d="M37.5 8H3.5M10 2 3.5 8l6.5 6"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <p className="font-(family-name:--font-stack-display) text-[1.75rem] leading-10 font-bold">{label}</p>
    </div>
  );
}

export function RingCompare() {
  const content = ringCompareContent;

  return (
    <section aria-labelledby="ring-compare-title" className="relative isolate overflow-clip bg-surface-brand">
      <div className="layout-container flex flex-col items-center gap-2xl pt-5xl pb-5xl md:gap-4xl lg:pt-7xl lg:pb-4xl">
        <RevealGroup className="flex flex-col items-center gap-md text-center">
          <p data-reveal="" style={revealOrder(0)} className="flex items-center gap-xs type-body-sm-semibold text-brand-secondary">
            {content.eyebrow}
            <span aria-hidden="true" className="size-[7px] rounded-full bg-brand-secondary" />
          </p>
          <h2
            id="ring-compare-title"
            data-reveal=""
            style={revealOrder(0)}
            className="type-display-md-bold md:type-display-xl-bold"
          >
            <span className="block text-text-inverse-muted">{content.headline.firstLine}</span>{" "}
            <span className="block text-text-inverse">{content.headline.secondLine}</span>
          </h2>
          <p
            data-reveal=""
            style={revealOrder(1)}
            className="type-body-md-regular text-text-inverse-secondary lg:text-[1.125rem] lg:leading-[1.875rem]"
          >
            {content.subheading}
          </p>
        </RevealGroup>

        {/* Receipts: pager first (right / top), then the badge, then Keeplo Ring. */}
        <RevealGroup
          threshold={0.2}
          className={
            "flex flex-col items-center gap-md [zoom:0.67] min-[390px]:[zoom:0.77] md:[zoom:1] " +
            "lg:flex-row lg:items-start lg:justify-center lg:gap-[34px] lg:[zoom:0.85] xl:[zoom:1]"
          }
        >
          <div data-reveal="" style={revealOrder(2)} className="lg:mt-[63px]">
            <div className="-rotate-3">
              <RingReceipt receipt={content.pager} variant="pager" />
            </div>
          </div>
          <div data-reveal="" style={revealOrder(3)} className="lg:mt-[249px]">
            <SwapBadge label={content.swapLabel} />
          </div>
          <div data-reveal="" style={revealOrder(4)}>
            <div className="rotate-[1.5deg]">
              <RingReceipt receipt={content.ring} variant="ring" />
            </div>
          </div>
        </RevealGroup>
      </div>

      <RingMarquee phrases={content.marquee} />
    </section>
  );
}
