import { meetingAgenda } from "@/content/book-meeting";
import { GridBackground } from "@/components/layout/GridBackground";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import type { MeetingRequestAction } from "@/lib/book-meeting/types";
import { MeetingRequestCard } from "./MeetingRequestCard";

/*
 * "02 Scheduler" (Figma desktop 238:10607, mobile 251:11824) on the page grid:
 *   mobile/tablet  the request card, then "ماذا يحدث في الاجتماع؟" below it
 *   desktop        card at the start (up to 680px), the list at the end
 *                  (320px), dropped 64px.
 * Reveal order: the card, the list label, then the three items.
 */
export function MeetingSection({ action }: { action?: MeetingRequestAction }) {
  return (
    <section aria-labelledby="meeting-card-title" className="relative overflow-clip">
      <GridBackground />

      <div className="layout-container relative max-md:px-lg">
        <RevealGroup
          threshold={0.15}
          className="flex flex-col gap-3xl py-3xl md:py-6xl lg:flex-row lg:items-start lg:justify-between lg:gap-4xl lg:px-xl lg:py-7xl xl:gap-6xl"
        >
          <MeetingRequestCard action={action} style={revealOrder(0)} className="lg:min-w-0 lg:flex-1 xl:max-w-[680px]" />

          <div className="flex flex-col gap-lg md:gap-xl lg:w-[280px] lg:shrink-0 lg:pt-5xl xl:w-[320px]">
            <p data-reveal="" style={revealOrder(1)} className="type-body-xs-semibold text-text-tertiary">
              {meetingAgenda.label}
            </p>
            <ol className="flex flex-col gap-lg md:gap-xl">
              {meetingAgenda.items.map((item, i) => (
                <li key={item.lead} data-reveal="" style={revealOrder(2 + i)} className="flex gap-md">
                  <span aria-hidden="true" className="type-body-lg-semibold text-gold-300 lg:type-body-md-semibold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="type-body-lg-regular text-text-secondary lg:type-body-md-regular">
                    <strong className="font-semibold text-text-primary">{item.lead}</strong> {item.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </RevealGroup>
      </div>
    </section>
  );
}
