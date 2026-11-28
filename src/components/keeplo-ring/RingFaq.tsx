import { ringSectionIds } from "@/content/keeplo-ring";
import { ringFaqContent } from "@/content/keeplo-ring-faq";
import { ButtonLink } from "@/components/ui/Button";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { FaqAccordion } from "@/components/faq/FaqAccordion";

/*
 * "الأسئلة الشائعة" (Figma "07 FAQ" desktop 363:19689, "08 FAQ · Mobile"
 * 338:16394): heading, the reusable accordion, and the "سؤالك مو موجود؟"
 * card. Questions and answers live in src/content/keeplo-ring-faq.ts.
 *
 * Layout (grid areas): stacked below lg (heading, questions, card, centred);
 * from lg the heading and card form the start column (right; heading on top,
 * card at the bottom) and the 640px questions the end column (left).
 */
export function RingFaq() {
  const content = ringFaqContent;

  return (
    <section
      id={ringSectionIds.faq}
      aria-labelledby="ring-faq-title"
      className="relative scroll-mt-[72px] py-5xl lg:scroll-mt-[96px] lg:py-7xl"
    >
      <RevealGroup
        threshold={0.2}
        className={
          "layout-container grid gap-2xl [grid-template-areas:'heading'_'questions'_'contact'] " +
          "lg:grid-cols-[minmax(0,480px)_minmax(0,640px)] lg:grid-rows-[auto_1fr_auto] lg:justify-between lg:gap-x-6xl lg:gap-y-0 " +
          "lg:[grid-template-areas:'heading_questions'_'._questions'_'contact_questions']"
        }
      >
        <div className="flex flex-col items-center gap-xs text-center [grid-area:heading] lg:items-start lg:text-start">
          <p
            data-reveal=""
            style={revealOrder(0)}
            className="flex items-center gap-xs rounded-full border border-surface-secondary bg-grey-50 px-sm py-2xs type-body-sm-semibold text-text-secondary"
          >
            <span aria-hidden="true" className="size-[7px] rounded-full bg-brand-secondary" />
            {content.eyebrow}
          </p>
          <h2 id="ring-faq-title" data-reveal="" style={revealOrder(0)} className="type-display-md-bold md:type-display-xl-bold">
            <span className="block text-text-primary">{content.headline.firstLine}</span>{" "}
            <span className="block text-text-disabled">{content.headline.secondLine}</span>
          </h2>
        </div>

        <div className="[grid-area:questions]">
          <FaqAccordion
            items={content.items}
            initiallyOpen={content.initiallyOpen}
            answerPlaceholder={content.answerPlaceholder}
            revealFrom={1}
          />
        </div>

        {/* Still have questions: a tinted card on desktop, plain and centred on mobile. */}
        <div
          data-reveal=""
          style={revealOrder(content.items.length + 1)}
          className="flex flex-col items-center gap-sm text-center [grid-area:contact] lg:items-start lg:rounded-2xl lg:bg-grey-50 lg:p-2xl lg:text-start"
        >
          <h3 className="type-display-xs-bold text-text-primary">{content.contact.title}</h3>
          <p className="type-body-md-regular text-text-secondary">{content.contact.text}</p>
          <div className="mt-xs grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,9rem),1fr))] gap-xs md:flex md:w-auto">
            <ButtonLink href={content.contact.primaryAction.href} variant="primary" size="md-lg">
              {content.contact.primaryAction.label}
            </ButtonLink>
            <ButtonLink href={content.contact.secondaryAction.href} variant="secondary" size="md-lg">
              {content.contact.secondaryAction.label}
            </ButtonLink>
          </div>
        </div>
      </RevealGroup>
    </section>
  );
}
