import { GridBackground } from "@/components/layout/GridBackground";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { ContactCard } from "./ContactCard";
import { ContactInfo } from "./ContactInfo";

const contactCardTitleId = "contact-card-title";

/*
 * Contact section (Figma "02 Contact": desktop 266:17050, mobile 383:21209),
 * on the page grid:
 *   mobile   form card, then the contact rows and the meeting card, stacked
 *   tablet   form card full width (fields two per row); below it the contact
 *            rows beside the meeting card (derived)
 *   desktop  form card at the start (up to 680px), details column (360px) at
 *            the end, dropped 64px to line up with the first fields
 * Reveal order: the card, the two contact rows, then the meeting card.
 */
export function ContactSection() {
  return (
    <section aria-labelledby={contactCardTitleId} className="relative overflow-clip">
      <GridBackground />

      <div className="layout-container relative max-md:px-lg">
        <RevealGroup
          threshold={0.15}
          className="flex flex-col gap-2xl pt-3xl pb-5xl md:pt-5xl md:pb-7xl lg:flex-row lg:items-start lg:justify-between lg:px-xl xl:gap-6xl"
        >
          <ContactCard titleId={contactCardTitleId} style={revealOrder(0)} className="lg:min-w-0 lg:flex-1 xl:max-w-[680px]" />
          <ContactInfo firstOrder={1} reveal={revealOrder} className="lg:w-[320px] lg:shrink-0 lg:pt-5xl xl:w-[360px]" />
        </RevealGroup>
      </div>
    </section>
  );
}
