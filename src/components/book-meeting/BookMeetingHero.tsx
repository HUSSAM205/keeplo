import { bookMeetingHeroContent } from "@/content/book-meeting";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { HeroBand } from "@/components/sections/HeroBand";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { stylisticAlternates } from "@/lib/typography";

/*
 * "احجز اجتماعًا" hero (Figma "01 Hero": desktop 238:10608, mobile 251:11824):
 * the shared navy hero band with the watermark at 20%.
 *
 * Layout: coral eyebrow, two-line H1 (white, then muted) and the supporting
 * text, all at the start (right). Like the Contact page, Figma insets the
 * content 120px on desktop, hence `lg:px-xl`. The navbar floats over the top.
 */
export function BookMeetingHero() {
  const content = bookMeetingHeroContent;

  return (
    <section aria-labelledby="book-meeting-hero-title" className="relative isolate overflow-clip @container">
      <HeroBand watermarkClassName="top-10 -left-[110px] w-[300px] opacity-20 md:top-[108px] md:-left-20 md:w-[640px]" />

      <div className="layout-container max-md:px-lg">
        <RevealGroup className="flex flex-col gap-md pt-[96px] pb-5xl md:gap-xl md:pt-[176px] md:pb-7xl lg:px-xl lg:pt-[208px]">
          <div className="flex flex-col gap-md">
            <Eyebrow style={revealOrder(0)}>{content.eyebrow}</Eyebrow>
            <h1
              id="book-meeting-hero-title"
              data-reveal=""
              style={{ ...revealOrder(0), ...stylisticAlternates }}
              className="type-display-xl-bold"
            >
              <span className="block text-text-inverse">{content.headline.firstLine}</span>{" "}
              <span className="block text-text-inverse-muted">{content.headline.secondLine}</span>
            </h1>
          </div>
          <p
            data-reveal=""
            style={revealOrder(1)}
            className="type-body-lg-regular text-text-inverse-secondary md:max-w-[640px] lg:type-body-xl-regular"
          >
            {content.description}
          </p>
        </RevealGroup>
      </div>
    </section>
  );
}
