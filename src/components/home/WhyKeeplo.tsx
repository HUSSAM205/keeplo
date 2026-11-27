import { whyKeeploContent } from "@/content/home";
import { GridBackground } from "@/components/layout/GridBackground";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { QuestionDeck } from "./QuestionDeck";

/*
 * "ليش Keeplo؟" (Figma section-3 196:10385, mobile 202:16011).
 * Desktop: heading, text and buttons on the right; the question deck on the
 * left. Mobile/tablet: heading and text, then the deck, then the buttons.
 */
export function WhyKeeplo() {
  const content = whyKeeploContent;

  return (
    <section aria-labelledby="why-keeplo-title" className="relative overflow-clip bg-surface-primary">
      <GridBackground />

      <RevealGroup className="layout-container relative grid grid-cols-1 gap-2xl py-2xl max-md:px-lg lg:max-w-[calc(1240px+2*var(--layout-margin))] lg:grid-cols-[520px_minmax(0,616px)] lg:grid-rows-[auto_1fr] lg:justify-between lg:gap-x-5xl lg:gap-y-4xl lg:py-6xl lg:[grid-template-areas:'text_deck''actions_deck']">
        <SectionHeading
          id="why-keeplo-title"
          eyebrow={content.eyebrow}
          size="xl"
          heading={
            <>
              <span className="text-text-disabled">{content.heading[0]}</span>
              <br />
              {content.heading[1]}
            </>
          }
          description={content.description}
          className="lg:[grid-area:text]"
        />

        <div data-reveal="" style={revealOrder(2)} className="flex justify-center lg:[grid-area:deck] lg:justify-end">
          <QuestionDeck />
        </div>

        <div
          data-reveal=""
          style={revealOrder(3)}
          className="flex items-center gap-sm md:justify-center md:gap-2xl lg:justify-start lg:self-start lg:[grid-area:actions]"
        >
          <ButtonLink
            href={content.primaryAction.href}
            variant="special"
            size="sm-lg"
            className="max-md:flex-1"
          >
            {content.primaryAction.label}
          </ButtonLink>
          <ButtonLink
            href={content.secondaryAction.href}
            variant="secondary"
            size="sm-lg"
            className="max-md:flex-1"
          >
            {content.secondaryAction.label}
          </ButtonLink>
        </div>
      </RevealGroup>
    </section>
  );
}
