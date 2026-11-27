import { heroContent } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { HeroBackground } from "./HeroBackground";
import { FeatureCards } from "./FeatureCards";

/*
 * Homepage hero (Figma "Hero", Desktop 196:10212 / Mobile 202:15703).
 * The navbar floats over its top, so the content starts below it.
 */
export function Hero() {
  const { headline } = heroContent;

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-surface-primary">
      <HeroBackground />

      {/* Content starts 120px (mobile) / 192px (desktop) from the top, as in Figma. */}
      <div className="flex flex-col items-center gap-5xl pt-8xl pb-[36px] lg:gap-8xl lg:pt-[192px] lg:pb-md">
        <RevealGroup className="layout-container flex max-w-[calc(1038px+2*var(--layout-margin))] flex-col items-center gap-3xl text-center max-md:px-lg lg:gap-4xl">
          <div className="flex w-full flex-col items-center gap-md lg:gap-2xl">
            <div className="flex w-full flex-col items-center gap-md">
              <p
                data-reveal=""
                style={revealOrder(0)}
                dir="ltr"
                className="type-english-caption-spaced text-text-secondary lg:py-2xs lg:text-[length:var(--font-size-english-body-sm)] lg:tracking-[0.6em]"
              >
                {heroContent.eyebrow}
              </p>

              {/* The first line plays the Figma "Closing Distance" animation instead of the reveal. */}
              <h1 id="hero-title" className="flex w-full flex-col items-center type-display-2xl-bold text-text-primary">
                {/* The headline text appears once: the plain first line (visually hidden)
                    and the second line. The animated first line is drawn by CSS from
                    data-text, so the split letters and the kashida never enter the page text. */}
                <span className="sr-only">{`${headline.firstLine} `}</span>
                <span aria-hidden="true" className="closing-headline-line">
                  <span className="closing-headline-start" data-text={headline.closingStart} />
                  <span className="closing-headline-kashida" />
                  <span className="closing-headline-end" data-text={headline.closingEnd} />
                </span>
                <span>{headline.secondLine}</span>
              </h1>
            </div>

            <p
              data-reveal=""
              style={revealOrder(1)}
              className="type-body-lg-regular text-text-secondary lg:[font-weight:var(--font-weight-body-medium)]"
            >
              {heroContent.description}
            </p>
          </div>

          <div
            data-reveal=""
            style={revealOrder(2)}
            className="flex flex-wrap items-center justify-center gap-sm lg:gap-2xl"
          >
            <ButtonLink href={heroContent.primaryAction.href} variant="special" size="md-lg">
              {heroContent.primaryAction.label}
            </ButtonLink>
            <ButtonLink href={heroContent.secondaryAction.href} variant="secondary" size="md-lg">
              {heroContent.secondaryAction.label}
            </ButtonLink>
          </div>
        </RevealGroup>

        <RevealGroup className="relative flex w-full flex-col items-center gap-xl py-2xs lg:gap-2xl lg:py-0">
          <h2
            data-reveal=""
            style={revealOrder(0)}
            className="flex items-center gap-[11px] type-body-xl-semibold text-text-secondary"
          >
            <span aria-hidden="true" className="hidden size-xs rounded-full bg-brand-primary lg:block" />
            {heroContent.featuresHeading}
          </h2>

          <div className="relative w-full">
            {/* Navy arc behind the cards; its top sits 92px (mobile) / 134px (desktop) below the top of the cards. */}
            <div
              aria-hidden="true"
              className="absolute top-[92px] left-1/2 -z-10 aspect-[1040/386] w-[266.67%] -translate-x-1/2 rounded-[50%] bg-surface-brand lg:top-[150px] lg:aspect-[2898/1076] lg:w-[201.25%]"
            />
            <FeatureCards cards={heroContent.features} />
          </div>
        </RevealGroup>
      </div>
    </section>
  );
}
