import { solutionsHeroContent } from "@/content/solutions";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { HeroBand } from "@/components/sections/HeroBand";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { stylisticAlternates } from "@/lib/typography";

/*
 * Our Solutions hero (Figma "01 Hero": desktop 238:3423, mobile 238:9697):
 * the shared navy hero band with the watermark at 20% on every width.
 *
 * Layout: eyebrow and two-line H1 at the start (right); below them the
 * supporting text, with the "شوف المنتجات" scroll cue under it on mobile and
 * at the far end of the same row, bottom-aligned, from tablet up.
 * Tablet (768–1023px) uses the 60px display size so the H1 stays on two lines.
 * The navbar floats over the top.
 */
export function SolutionsHero() {
  const content = solutionsHeroContent;

  return (
    <section aria-labelledby="solutions-hero-title" className="relative isolate overflow-clip @container">
      <HeroBand watermarkClassName="top-[140px] -left-[120px] w-[300px] opacity-20 md:top-[136px] md:-left-40 md:w-[640px]" />

      <RevealGroup className="layout-container flex flex-col gap-xl pt-[120px] pb-[80px] max-md:px-lg md:pt-[176px] md:pb-[140px] xl:pt-[191px] xl:pb-[151px]">
        <div className="flex flex-col gap-md">
          <Eyebrow tone="inverse" style={revealOrder(0)}>
            {content.eyebrow}
          </Eyebrow>
          <h1
            id="solutions-hero-title"
            data-reveal=""
            style={{ ...revealOrder(0), ...stylisticAlternates }}
            className="type-display-2xl-bold text-text-inverse md:type-display-xl-bold lg:type-display-2xl-bold"
          >
            {/* Figma: white at 50%. Faded with opacity, not a translucent colour, so the
                overlapping joins of the Arabic letters don't show as lighter spots. */}
            <span className="block opacity-50">{content.headline.firstLine}</span>{" "}
            <span className="block">{content.headline.secondLine}</span>
          </h1>
        </div>

        <div className="flex flex-col items-start gap-lg md:flex-row md:items-end md:justify-between md:gap-xl">
          <p
            data-reveal=""
            style={revealOrder(1)}
            className="type-body-xl-regular text-text-inverse-secondary md:max-w-[560px]"
          >
            {content.description}
          </p>
          <a
            href={content.scrollCue.href}
            data-reveal=""
            style={revealOrder(2)}
            className="group flex shrink-0 items-center gap-xs rounded-sm type-body-md-semibold text-text-inverse focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)]"
          >
            {content.scrollCue.label}
            <span
              aria-hidden="true"
              className="type-body-lg-semibold text-brand-tertiary transition-[translate] duration-200 ease-out group-hover:translate-y-0.5 motion-reduce:transition-none"
            >
              ↓
            </span>
          </a>
        </div>
      </RevealGroup>
    </section>
  );
}
