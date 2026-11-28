import { ringGettingStartedContent } from "@/content/keeplo-ring";
import { ButtonLink } from "@/components/ui/Button";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { RingCurveBackground } from "./RingCurveBackground";
import { RingJourney } from "./RingJourney";

/*
 * "كيف تبدأ" (Figma "06 Getting Started" desktop 363:22161, "07 Getting
 * Started · Mobile" 338:15731): navy with the bottom curve; heading, text,
 * buttons and the five steps (RingJourney, with the timer / scroll motion).
 *
 * Layout (grid areas): mobile and tablet stack title, text, steps, buttons,
 * centred; from lg the title sits at the start (right) with the text and
 * buttons beside it at the end, bottom-aligned, then the steps below.
 */
export function RingGettingStarted() {
  const content = ringGettingStartedContent;

  return (
    <section aria-labelledby="ring-start-title" className="relative isolate @container">
      <RingCurveBackground />

      <RevealGroup
        threshold={0.2}
        className={
          "layout-container grid gap-2xl pt-5xl pb-6xl [grid-template-areas:'title'_'intro'_'steps'_'actions'] " +
          "lg:grid-cols-[minmax(0,536px)_minmax(0,440px)] lg:justify-between lg:gap-x-xl lg:gap-y-4xl lg:pt-7xl lg:pb-[160px] " +
          "lg:[grid-template-areas:'title_intro'_'title_actions'_'steps_steps']"
        }
      >
        <div className="flex flex-col items-center gap-md text-center [grid-area:title] lg:items-start lg:text-start">
          <p data-reveal="" style={revealOrder(0)} className="flex items-center gap-xs type-body-sm-semibold text-brand-secondary">
            <span aria-hidden="true" className="size-[7px] rounded-full bg-brand-secondary" />
            {content.eyebrow}
          </p>
          <h2 id="ring-start-title" data-reveal="" style={revealOrder(0)} className="type-display-md-bold md:type-display-xl-bold">
            <span className="block text-text-inverse-muted">{content.headline.firstLine}</span>{" "}
            <span className="block text-text-inverse">{content.headline.secondLine}</span>
          </h2>
        </div>

        <p
          data-reveal=""
          style={revealOrder(1)}
          className="text-center type-body-md-regular text-text-inverse-secondary [grid-area:intro] lg:self-end lg:text-start lg:text-[1.125rem] lg:leading-[1.875rem]"
        >
          {content.description}
        </p>

        <div data-reveal="" style={revealOrder(2)} className="mx-auto w-full max-w-[560px] [grid-area:steps] lg:mx-0 lg:max-w-[none]">
          <RingJourney phases={content.phases} stepSeconds={content.stepSeconds} />
        </div>

        <div
          data-reveal=""
          style={revealOrder(3)}
          className="grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,10.25rem),1fr))] gap-xs [grid-area:actions] md:mx-auto md:flex md:w-auto lg:mx-0 lg:-mt-[28px] lg:self-start"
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
