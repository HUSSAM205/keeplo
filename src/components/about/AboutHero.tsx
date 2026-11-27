import { aboutHeroContent } from "@/content/about";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { HeroBand } from "@/components/sections/HeroBand";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

/*
 * About hero (Figma "section-2" desktop 195:9171, "Hero" mobile 215:18176):
 * the shared navy hero band (HeroBand), with the watermark on desktop only.
 *
 * Layout: stacked and right-aligned up to xl (mobile frame), heading and
 * supporting text side by side from xl, where the 726px headline and the
 * 400px text both fit (desktop frame). The navbar floats over the top.
 */

export function AboutHero() {
  const content = aboutHeroContent;

  return (
    <section aria-labelledby="about-hero-title" className="relative isolate overflow-clip @container">
      <HeroBand watermarkClassName="top-[150px] -left-20 hidden w-[640px] opacity-10 md:block" />

      <RevealGroup className="layout-container flex flex-col gap-xl pt-8xl pb-6xl max-md:px-lg md:pt-[176px] md:pb-[140px] xl:flex-row xl:items-end xl:justify-between xl:pt-[223px] xl:pb-[183px]">
        <div className="flex flex-col gap-md">
          <Eyebrow tone="inverse" style={revealOrder(0)}>
            {content.eyebrow}
          </Eyebrow>
          <h1 id="about-hero-title" data-reveal="" style={revealOrder(0)}>
            <span className="block type-display-2xl-bold text-text-inverse-secondary md:type-display-xl-bold">
              {content.headline.firstLine}
            </span>{" "}
            {/* Figma: white at 50%. Faded with opacity, not a translucent colour, so the
                overlapping joins of the Arabic letters don't show as lighter spots. */}
            <span className="block type-display-2xl-regular text-text-inverse opacity-50 md:type-display-xl-regular">
              {content.headline.secondLine}
            </span>
          </h1>
        </div>

        <div className="flex flex-col items-start gap-xl md:max-w-[400px] xl:shrink">
          <p
            data-reveal=""
            style={revealOrder(1)}
            className="type-body-lg-regular text-text-inverse-secondary lg:type-body-xl-regular"
          >
            {content.description}
          </p>
          <div data-reveal="" style={revealOrder(2)} className="flex flex-wrap items-center gap-sm">
            <ButtonLink href={content.primaryAction.href} variant="special" size="md">
              {content.primaryAction.label}
            </ButtonLink>
            <ButtonLink href={content.secondaryAction.href} variant="secondaryInverse" size="md">
              {content.secondaryAction.label}
            </ButtonLink>
          </div>
        </div>
      </RevealGroup>
    </section>
  );
}
