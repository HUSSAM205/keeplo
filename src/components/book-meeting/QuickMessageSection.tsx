import { quickMessageContent } from "@/content/book-meeting";
import { GridBackground } from "@/components/layout/GridBackground";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { QuickMessageAction } from "@/lib/book-meeting/types";
import { stylisticAlternates } from "@/lib/typography";
import { QuickMessageForm } from "./QuickMessageForm";

/*
 * "03 Write to us" (Figma desktop 251:11160, mobile 251:11824): on the pale
 * blue band, the eyebrow, two-line heading (navy, then grey) and text at the
 * start, the white message card at the end (680px) from desktop up;
 * stacked text-then-card below that.
 * Reveal order: eyebrow and heading, text, then the card.
 */
export function QuickMessageSection({ action }: { action?: QuickMessageAction }) {
  const content = quickMessageContent;
  const titleId = "quick-message-title";

  return (
    <section aria-labelledby={titleId} className="relative overflow-clip bg-surface-subtle">
      <GridBackground />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_0%,var(--surface-primary),transparent)] opacity-90"
      />

      <div className="layout-container relative max-md:px-lg">
        <RevealGroup
          threshold={0.2}
          className="flex flex-col gap-xl py-5xl md:py-6xl lg:flex-row lg:items-start lg:justify-between lg:gap-4xl lg:px-xl lg:py-8xl xl:gap-6xl"
        >
          <div className="flex flex-col gap-xl lg:max-w-[440px] lg:flex-1">
            <div className="flex flex-col gap-md md:gap-xl">
              <Eyebrow style={revealOrder(0)}>{content.eyebrow}</Eyebrow>
              <h2
                id={titleId}
                data-reveal=""
                style={{ ...revealOrder(0), ...stylisticAlternates }}
                className="type-display-md-bold"
              >
                <span className="block text-text-primary">{content.heading.firstLine}</span>{" "}
                <span className="block text-text-tertiary">{content.heading.secondLine}</span>
              </h2>
            </div>
            <p data-reveal="" style={revealOrder(1)} className="type-body-lg-regular text-text-secondary lg:type-body-xl-regular">
              {content.description}
            </p>
          </div>

          <div
            data-reveal=""
            style={revealOrder(2)}
            className="rounded-2xl bg-surface-primary px-lg py-xl md:rounded-3xl md:p-3xl lg:min-w-0 lg:flex-1 xl:max-w-[680px] xl:p-5xl"
          >
            <QuickMessageForm action={action} titleId={titleId} />
          </div>
        </RevealGroup>
      </div>
    </section>
  );
}
