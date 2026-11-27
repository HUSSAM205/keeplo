import type { CSSProperties } from "react";
import { solutionsProcessContent } from "@/content/solutions";
import { GridBackground } from "@/components/layout/GridBackground";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { SolutionsProcessSteps } from "./SolutionsProcessSteps";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { stylisticAlternates } from "@/lib/typography";

/*
 * "كيف نبني" section (Figma "03 How every product starts": desktop 238:3447,
 * mobile 238:9717): eyebrow, two-line H2 and three numbered step cards. One
 * card at a time is tinted coral, the others grey (see SolutionsProcessSteps).
 *
 * Cards: stacked on mobile and tablet (three columns are too narrow for the
 * text below 1024px), side by side from lg.
 *
 * "Section decor": the same kit as the homepage hero background (soft blue
 * glow, coral tiles and nodes on the grid). Layers that are invisible on white
 * (white tiles) are left out, and so is the one desktop node that Figma places
 * on top of the first card's text.
 */

/** Offsets from the horizontal centre, and from the section top or bottom, in px. */
type Decoration = { x: number; top?: number; bottom?: number };

const decor = {
  mobile: {
    tiles: [
      { x: 121, top: 38 },
      { x: -199, bottom: 55 },
    ],
    nodes: [
      { x: -40, top: 38 },
      { x: 40, top: 38 },
      { x: -120, bottom: 134 },
      { x: 120, bottom: 134 },
    ],
  },
  desktop: {
    tiles: [
      { x: -599, top: 525 },
      { x: 601, top: 285 },
    ],
    nodes: [
      { x: -520, top: 125 },
      { x: 680, top: 285 },
      { x: -680, top: 445 },
    ],
  },
} satisfies Record<string, { tiles: Decoration[]; nodes: Decoration[] }>;

function position({ x, top, bottom }: Decoration): CSSProperties {
  return {
    left: `calc(50% + ${x}px)`,
    ...(top !== undefined ? { top: `${top}px` } : { bottom: `${bottom}px` }),
  };
}

function Decorations({ tiles, nodes, className }: { tiles: Decoration[]; nodes: Decoration[]; className: string }) {
  return (
    <div className={className}>
      {tiles.map((tile, i) => (
        <span
          key={i}
          style={position(tile)}
          className="absolute size-[79px] border border-pattern-coral-faint bg-linear-to-r from-pattern-coral-faint to-transparent"
        />
      ))}
      {nodes.map((node, i) => (
        <span
          key={i}
          style={position(node)}
          className="absolute size-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-secondary"
        />
      ))}
    </div>
  );
}

export function SolutionsProcess() {
  const content = solutionsProcessContent;

  return (
    <section aria-labelledby="solutions-process-title" className="relative overflow-clip">
      <GridBackground />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* Glow / blue: rgb(46 85 214) has no token; Figma layer 90% x fill 10% x stop 50%. */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_42%_at_50%_40%,rgb(46_85_214/0.045),transparent)]" />
        <Decorations {...decor.mobile} className="lg:hidden" />
        <Decorations {...decor.desktop} className="hidden lg:block" />
      </div>

      <RevealGroup className="layout-container relative flex flex-col gap-xl py-2xl max-md:px-lg md:gap-2xl md:py-4xl lg:py-5xl">
        <div className="flex flex-col gap-md">
          <Eyebrow style={revealOrder(0)}>{content.eyebrow}</Eyebrow>
          <h2
            id="solutions-process-title"
            data-reveal=""
            style={{ ...revealOrder(0), ...stylisticAlternates }}
            className="type-display-xl-bold text-text-primary"
          >
            <span className="block">{content.heading.firstLine}</span>{" "}
            <span className="block">{content.heading.secondLine}</span>
          </h2>
        </div>

        <SolutionsProcessSteps steps={content.steps} />
      </RevealGroup>
    </section>
  );
}
