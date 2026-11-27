import { contactHeroContent } from "@/content/contact-page";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { HeroBand } from "@/components/sections/HeroBand";
import { stylisticAlternates } from "@/lib/typography";

/*
 * Contact Us hero (Figma "01 Hero": desktop 266:17050, mobile 383:21209): the
 * shared navy hero band with the watermark at 20% on every width.
 *
 * Layout: two-line H1 (white, then muted) with the supporting text under it,
 * both at the start (right). Figma insets this page's content 120px on
 * desktop, 24px more than the site grid, hence the extra `lg:px-xl`.
 * The navbar floats over the top.
 */
export function ContactHero() {
  const content = contactHeroContent;

  return (
    <section aria-labelledby="contact-hero-title" className="relative isolate overflow-clip @container">
      <HeroBand watermarkClassName="top-10 -left-[110px] w-[300px] opacity-20 md:top-[108px] md:-left-20 md:w-[640px]" />

      <div className="layout-container max-md:px-lg">
        <RevealGroup className="flex flex-col gap-md pt-[112px] pb-[88px] md:gap-xl md:pt-[176px] md:pb-7xl lg:px-xl lg:pt-[208px]">
          <h1
            id="contact-hero-title"
            data-reveal=""
            style={{ ...revealOrder(0), ...stylisticAlternates }}
            className="type-display-xl-bold"
          >
            <span className="block text-text-inverse">{content.headline.firstLine}</span>{" "}
            <span className="block text-text-inverse-muted">{content.headline.secondLine}</span>
          </h1>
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
