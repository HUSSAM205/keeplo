import { keepLoopContent } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { InfinityLoop } from "./InfinityLoop";
import { ApproachSteps } from "./ApproachSteps";

/*
 * "ليش أسسنا كيبلو؟" (Figma section-2: "Infographic" desktop 196:10292,
 * "Why Keeplo" mobile 202:15812).
 *
 * The same navy band (Figma section-2) also holds the "منهجنا" steps timeline
 * (ApproachSteps) below the second divider, and ends with a white arc into
 * the next section.
 *
 * Desktop: statement on the right, infinity graphic on the left, between two
 * full-width dividers with "+" marks at the container edges.
 * Mobile/tablet: text, graphic, then actions, stacked.
 */
export function KeepLoop() {
  const content = keepLoopContent;

  return (
    <div className="relative overflow-clip bg-linear-to-b from-brand-primary to-navy-700 pt-4xl pb-[30px] md:pb-[175px] lg:pt-[31px]">
      <Divider />

      <section aria-labelledby="keep-loop-title">

      {/*
        One grid, one graphic: mobile/tablet stack text, graphic, actions;
        desktop puts text over actions on the right and the graphic on the left.
      */}
      <RevealGroup className="layout-container grid grid-cols-1 gap-4xl max-md:px-lg md:max-w-[calc(720px+2*var(--layout-margin))] lg:max-w-(--layout-max-width) lg:grid-cols-[442px_minmax(0,1fr)] lg:gap-x-5xl lg:gap-y-2xl lg:pt-[56px] lg:pb-[59px] lg:[grid-template-areas:'text_graphic''actions_graphic']">
        <div className="flex flex-col gap-md lg:gap-lg lg:[grid-area:text]">
          <p
            data-reveal=""
            style={revealOrder(0)}
            className="flex items-center gap-xs type-body-sm-semibold text-coral-300"
          >
            {/* Gold dot only on mobile, as in Figma. */}
            <span aria-hidden="true" className="size-[7px] rounded-full bg-brand-tertiary lg:hidden" />
            {content.eyebrow}
          </p>
          <h2
            id="keep-loop-title"
            data-reveal=""
            style={revealOrder(0)}
            className="type-display-xl-bold text-white md:type-display-lg-bold"
          >
            {content.statement[0]}
            <br />
            {content.statement[1]}
          </h2>
          <p
            data-reveal=""
            style={revealOrder(1)}
            className="type-body-lg-regular text-navy-100 lg:type-body-md-regular"
          >
            {content.description}
          </p>
        </div>

        {/* 350px wide on mobile, up to 596px (Figma desktop) elsewhere. */}
        <div
          data-reveal=""
          style={revealOrder(2)}
          className="mx-auto w-full max-w-[596px] lg:mx-0 lg:self-center lg:justify-self-end lg:px-xl lg:[grid-area:graphic] xl:me-[40px] xl:px-0"
        >
          <InfinityLoop />
        </div>

        <div
          data-reveal=""
          style={revealOrder(3)}
          className="flex items-center gap-xs md:justify-center md:gap-2xl lg:justify-start lg:[grid-area:actions]"
        >
          <ButtonLink
            href={content.primaryAction.href}
            variant="primary"
            size="sm-md"
            icon="arrowLeft"
            className="max-md:flex-1"
          >
            {content.primaryAction.label}
          </ButtonLink>
          <ButtonLink
            href={content.secondaryAction.href}
            variant="secondaryInverse"
            size="sm-md"
            className="max-md:flex-1"
          >
            {content.secondaryAction.label}
          </ButtonLink>
        </div>
      </RevealGroup>
      </section>

      <Divider />

      <div className="mt-5xl lg:mt-4xl">
        <ApproachSteps />
      </div>

      {/* White arc into the next section: mobile 1040×386 at 390px wide (17px
          showing); tablet and desktop use the desktop proportions, 2898×1076 at
          1440px (82px showing). */}
      <div
        aria-hidden="true"
        className="absolute top-[calc(100%-17px)] left-1/2 aspect-[1040/386] w-[266.67%] -translate-x-1/2 rounded-[50%] bg-surface-primary md:top-[calc(100%-82px)] md:aspect-[2898/1076] md:w-[201.25%]"
      />
    </div>
  );
}

/*
 * Full-width hairline with "+" marks at the container edges (desktop only).
 * rgb(26 45 96) is the Figma colour; it has no token.
 */
function Divider() {
  return (
    <div aria-hidden="true" className="relative hidden h-[13px] text-[rgb(26_45_96)] lg:block">
      <div className="absolute inset-x-0 top-1/2 h-px bg-current" />
      <div className="layout-container absolute inset-x-0 top-0 flex h-full items-center justify-between">
        <Plus />
        <Plus />
      </div>
    </div>
  );
}

function Plus() {
  return (
    <svg viewBox="0 0 14 13" className="h-[13px] w-[14px]" aria-hidden="true" focusable="false">
      <path d="M0 6.5h14M7 0v13" stroke="currentColor" strokeWidth={1.5} />
    </svg>
  );
}
