import { ringHeroContent, ringSectionIds } from "@/content/keeplo-ring";
import { ButtonLink } from "@/components/ui/Button";
import { CloseIcon } from "@/components/ui/icons";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { RingLogo } from "./RingLogo";
import { RingPager } from "./RingPager";
import { RingSwapBand } from "./RingSwapBand";

/*
 * Keeplo Ring hero (Figma "Ring-Hero" desktop 363:19052, "01 Ring-Hero ·
 * Mobile" 334:25490). The site navbar floats over its top.
 *
 * Type: in Figma this section is set to the Mobile typography mode on
 * desktop too, so the desktop sizes are the smaller ones drawn there
 * (headline 64px, second line 40px, text 18px), not the Desktop tokens.
 */

/* Left and right ring marks of "Headline Vibrate" (navy, 3.5px round). Placed in
 * em so they follow the headline size; shown only while it shakes. */
function ShakeMarks() {
  const marks = "ring-shake-marks pointer-events-none absolute top-[0.42em] h-[0.72em] w-[0.53em] text-text-primary";
  const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 3.5, strokeLinecap: "round" } as const;
  return (
    <>
      <svg viewBox="21 28 34 46" aria-hidden="true" focusable="false" className={`${marks} left-[0.05em]`}>
        <path {...stroke} d="M33.19 30.6c-10.33 13.6-10.33 27.2 0 40.8M53.1 38.76c-5.9 8.16-5.9 16.32 0 24.48" />
      </svg>
      <svg viewBox="424 28 34 46" aria-hidden="true" focusable="false" className={`${marks} -right-[0.11em]`}>
        <path {...stroke} d="M445.81 30.6c10.33 13.6 10.33 27.2 0 40.8M425.9 38.76c5.9 8.16 5.9 16.32 0 24.48" />
      </svg>
    </>
  );
}

function RingHeroBackground() {
  // Desktop only (the mobile frame has no decoration): the soft blue glow, two
  // coral tiles and four coral nodes on grid intersections, faded towards the
  // edges by the Figma "Mask / radial fade". White tiles are invisible on white
  // and left out. Positions are offsets from the page centre, in px.
  const tiles = [
    { x: -599, y: 481 },
    { x: 601, y: 241 },
  ];
  const nodes = [
    { x: -519.5, y: 80.5 },
    { x: 520.5, y: 240.5 },
    { x: -599.5, y: 400.5 },
    { x: 440.5, y: 480.5 },
  ];
  const at = ({ x, y }: { x: number; y: number }) => ({ left: `calc(50% + ${x}px)`, top: `${y}px` });

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden lg:block">
      {/* Glow / blue: rgb(46 85 214) has no token; Figma layer 90% x fill 10% x stop 50%. */}
      <div className="absolute inset-x-0 top-0 h-[810px] bg-[radial-gradient(ellipse_45%_42%_at_50%_40%,rgb(46_85_214/0.045),transparent)]" />
      <div className="absolute inset-x-0 top-0 h-[1175px] mask-[radial-gradient(ellipse_60%_55%_at_50%_47%,#000_0%,rgb(0_0_0/0.9)_70%,rgb(0_0_0/0.25)_100%)]">
        {tiles.map((tile) => (
          <span
            key={`${tile.x}-${tile.y}`}
            style={at(tile)}
            className="absolute size-[79px] border border-pattern-coral-soft bg-linear-to-r from-pattern-coral-soft to-transparent"
          />
        ))}
        {nodes.map((node) => (
          <span
            key={`${node.x}-${node.y}`}
            style={at(node)}
            className="absolute size-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-secondary"
          />
        ))}
      </div>
    </div>
  );
}

export function RingHero() {
  const content = ringHeroContent;

  return (
    <section id={ringSectionIds.hero} aria-labelledby="ring-hero-title" className="relative isolate overflow-clip">
      <RingHeroBackground />

      {/* One reveal sequence for the whole hero: logo and headline, text, buttons,
          pager (its cross then draws), chips, band. */}
      <RevealGroup className="flex flex-col items-center gap-2xl pt-7xl md:gap-4xl md:pt-[160px] lg:pt-[200px]">
        <div className="layout-container flex max-w-[calc(900px+2*var(--layout-margin))] flex-col items-center gap-2xl text-center md:gap-4xl">
          <div className="flex w-full flex-col items-center gap-md">
            <p data-reveal="" style={revealOrder(0)} className="flex">
              <RingLogo
                className="text-brand-secondary"
                textClassName="text-[1rem] leading-6 md:text-[1.25rem] md:leading-[1.875rem]"
              />
            </p>

            <h1
              id="ring-hero-title"
              data-reveal=""
              style={revealOrder(0)}
              className="flex flex-col items-center gap-2xs text-text-primary"
            >
              <span className="relative inline-block h-[1.5625em] px-[0.734em] pt-[0.156em] font-(family-name:--font-stack-display) text-[2.5rem] leading-[1.25] font-bold md:text-[4rem]">
                <span className="ring-shake-word inline-block">{content.headline.ring}</span>
                <ShakeMarks />
              </span>{" "}
              <span className="type-display-lg-bold md:text-[2.5rem] md:leading-[3.5rem]">{content.headline.rest}</span>
            </h1>

            <p
              data-reveal=""
              style={revealOrder(1)}
              className="max-w-[612px] type-body-md-regular text-text-secondary lg:text-[1.125rem] lg:leading-[1.875rem]"
            >
              {content.description}
            </p>
          </div>

          <div
            data-reveal=""
            style={revealOrder(2)}
            className="grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,10.25rem),1fr))] gap-sm md:flex md:w-auto md:items-center md:justify-center md:gap-md md:pt-xs"
          >
            {/* Medium below lg, Large on desktop. Mobile: two equal buttons filling the
                row; on very narrow phones (below ~372px) they stack, full width. */}
            <ButtonLink href={content.primaryAction.href} variant="primary" size="md-lg">
              {content.primaryAction.label}
            </ButtonLink>
            <ButtonLink href={content.secondaryAction.href} variant="secondary" size="md-lg">
              {content.secondaryAction.label}
            </ButtonLink>
          </div>
        </div>

        {/* The old way: a pager, crossed out, and what it costs. */}
        <div className="layout-container flex flex-col items-center gap-md md:gap-xl">
          <div data-reveal="" style={revealOrder(3)}>
            <RingPager className="size-40 md:size-[200px]" />
          </div>
          <ul
            data-reveal=""
            style={revealOrder(4)}
            className="flex w-full flex-wrap justify-center gap-2xs min-[400px]:justify-between min-[400px]:gap-xs md:w-auto md:justify-center"
          >
            {/* Spread across the row as in Figma. On narrow phones (below 400px) the chips
                get tighter padding, and below 360px smaller text, so all three stay on one row. */}
            {content.oldWay.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2xs rounded-full border border-border-default bg-ring-surface-card px-sm py-xs type-body-xs-medium whitespace-nowrap text-text-secondary min-[360px]:type-body-sm-medium min-[400px]:gap-xs min-[400px]:px-md"
              >
                <CloseIcon className="size-3.5 text-brand-secondary min-[400px]:size-4" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal="" style={revealOrder(5)} className="w-full max-md:mt-xs">
          <RingSwapBand label={content.swapLabel} />
        </div>
      </RevealGroup>
    </section>
  );
}
