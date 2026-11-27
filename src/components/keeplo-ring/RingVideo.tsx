import { ringSectionIds, ringVideoContent } from "@/content/keeplo-ring";
import { ButtonLink } from "@/components/ui/Button";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { RingVideoCard } from "./RingVideoCard";
import { RingCurveBackground } from "./RingCurveBackground";

/*
 * "شوف Keeplo Ring على أرض الواقع" (Figma "04 Product video" desktop 363:22272,
 * mobile 338:14638): navy section whose bottom edge is cut by a wide ellipse
 * (the same curve as the inner-page hero band), with the portrait video card.
 *
 * Layout (grid areas): stacked and centred below lg — text, card, buttons —
 * as the mobile frame; from lg, text and buttons at the start (right,
 * right-aligned, centred vertically) and the card at the end (left).
 */

export function RingVideo() {
  const content = ringVideoContent;

  return (
    <section
      id={ringSectionIds.video}
      aria-labelledby="ring-video-title"
      className="relative isolate scroll-mt-[72px] @container lg:scroll-mt-[96px]"
    >
      <RingCurveBackground />

      <RevealGroup
        className={
          "layout-container grid justify-items-center gap-2xl pt-5xl pb-6xl [grid-template-areas:'text'_'card'_'cta'] " +
          "lg:grid-cols-[minmax(0,640px)_auto] lg:grid-rows-[1fr_auto_auto_1fr] lg:justify-between lg:justify-items-start lg:gap-x-4xl lg:pt-7xl lg:pb-[133px] " +
          "lg:[grid-template-areas:'._card'_'text_card'_'cta_card'_'._card']"
        }
      >
        <div className="flex flex-col items-center gap-md text-center [grid-area:text] lg:items-start lg:text-start">
          <p data-reveal="" style={revealOrder(0)} className="flex items-center gap-xs type-body-sm-semibold text-brand-secondary">
            {content.eyebrow}
            <span aria-hidden="true" className="size-[7px] rounded-full bg-brand-secondary" />
          </p>
          <h2
            id="ring-video-title"
            data-reveal=""
            style={revealOrder(0)}
            className="type-display-md-bold md:type-display-xl-bold"
          >
            <span className="block text-text-inverse-muted">
              {content.headline.before} <bdi dir="ltr">{content.headline.product}</bdi>
            </span>{" "}
            <span className="block text-text-inverse">{content.headline.secondLine}</span>
          </h2>
          <p
            data-reveal=""
            style={revealOrder(1)}
            className="type-body-md-regular text-text-inverse-secondary lg:text-[1.125rem] lg:leading-[1.875rem]"
          >
            {content.description}
          </p>
        </div>

        <div data-reveal="" style={revealOrder(2)} className="flex w-full justify-center [grid-area:card] lg:w-auto lg:self-center">
          <RingVideoCard video={content.video} />
        </div>

        <div
          data-reveal=""
          style={revealOrder(3)}
          className="grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,10.25rem),1fr))] gap-sm [grid-area:cta] md:flex md:w-auto md:justify-center"
        >
          <ButtonLink href={content.primaryAction.href} variant="primary" size="md-lg">
            {content.primaryAction.label}
          </ButtonLink>
          <ButtonLink href={content.secondaryAction.href} variant="secondaryInverse" size="md-lg">
            {content.secondaryAction.label}
          </ButtonLink>
        </div>
      </RevealGroup>
    </section>
  );
}
