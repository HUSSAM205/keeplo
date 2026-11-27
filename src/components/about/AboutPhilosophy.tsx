import { aboutPhilosophyContent } from "@/content/about";
import { GridBackground } from "@/components/layout/GridBackground";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { Eyebrow } from "@/components/ui/Eyebrow";

/*
 * "فلسفتنا" (Figma "05 Philosophy", desktop 212:17441, mobile 215:18280).
 *
 * - Heading: the second line is grey and struck by a tilted coral line that
 *   draws once after the heading reveals (src/styles/strike-draw.css).
 * - Principles, desktop (lg+): three navy cards, the outer two tilted ±4°.
 *   Hover (Figma "State=Hover"): the card lifts 8px and gets a hard gold
 *   shadow pointing outward; 200ms ease-out (client decision).
 * - Principles, mobile and tablet: one navy "حلولنا" bar above three light
 *   tiles (mobile frame); the desktop cards need ~960px.
 */

const content = aboutPhilosophyContent;

/*
 * Desktop card tilt and hover shadow, in reading order (right to left).
 * Top-aligned like Figma's "align top" (client request): a 300×196 card tilted
 * 4° around its centre rises ~10px at its highest corner (150·sin4° + 98·cos4°
 * − 98), so the tilted cards move down 10px and every card's highest point
 * sits on the middle card's top edge. Margin, not translate, because the
 * scroll reveal animates `translate`.
 */
const cardStyles = [
  { tilt: "mt-[10px] rotate-4", shadow: "group-hover/principle:shadow-[6px_6px_0_0_var(--gold-300)]" },
  { tilt: "", shadow: "group-hover/principle:shadow-[0_6px_0_0_var(--gold-300)]" },
  { tilt: "mt-[10px] -rotate-4", shadow: "group-hover/principle:shadow-[-6px_6px_0_0_var(--gold-300)]" },
];

export function AboutPhilosophy() {
  return (
    <section aria-labelledby="philosophy-title" className="relative overflow-clip">
      <GridBackground />

      <RevealGroup className="layout-container relative flex flex-col items-center gap-xl py-2xl text-center max-md:px-lg md:gap-2xl lg:py-5xl">
        <Eyebrow style={revealOrder(0)}>{content.eyebrow}</Eyebrow>

        <h2 id="philosophy-title" data-reveal="" style={revealOrder(0)} className="flex flex-col items-center type-display-3xl-bold">
          <span className="text-text-primary">{content.heading.firstLine}</span>{" "}
          <span className="relative text-grey-300">
            {content.heading.struckLine}
            {/* Inherits the heading's --reveal-order, so it draws right after the heading reveals. */}
            <span
              aria-hidden="true"
              className="strike-draw absolute -inset-x-1.5 top-[30px] h-1 rotate-3 rounded-sm bg-brand-secondary md:-inset-x-2.5 md:top-[70px] md:h-2"
            />
          </span>
        </h2>

        <p data-reveal="" style={revealOrder(1)} className="max-w-[876px] type-body-lg-regular text-grey-600">
          {content.description}
        </p>

        {/* Mobile and tablet: label bar and three tiles. */}
        <div className="flex w-full flex-col gap-md lg:hidden">
          <p data-reveal="" style={revealOrder(2)} className="rounded-2xl bg-surface-brand p-xs type-body-sm-semibold text-text-inverse">
            {content.principlesLabel}
          </p>
          <ul className="grid grid-cols-3 gap-md">
            {content.principles.map((principle, i) => (
              <li
                key={principle.title}
                data-reveal=""
                style={revealOrder(3 + i)}
                className="flex min-h-[120px] flex-col items-center justify-center gap-2xs rounded-xl bg-surface-subtle px-2xs py-2xl"
              >
                <h3 className="type-body-lg-semibold text-text-primary">{principle.title}</h3>
                <p className="type-body-sm-regular text-grey-600">{principle.detail}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop: three tilted cards with a hover lift. */}
        <ul className="hidden items-start justify-center gap-md pt-lg lg:flex">
          {content.principles.map((principle, i) => (
            <li
              key={principle.title}
              data-reveal=""
              style={revealOrder(2 + i)}
              className={`group/principle w-[300px] shrink-0 pt-xs ${cardStyles[i].tilt}`}
            >
              <div
                className={
                  "flex flex-col gap-xs rounded-2xl bg-surface-brand px-xs pt-sm pb-xs " +
                  "transition-[translate,box-shadow] duration-200 ease-out group-hover/principle:-translate-y-xs motion-reduce:transition-none " +
                  cardStyles[i].shadow
                }
              >
                <p className="type-body-sm-semibold text-text-inverse-secondary">{content.principlesLabel}</p>
                <div className="flex flex-col items-center gap-2xs rounded-xl bg-surface-primary px-xl py-2xl">
                  <h3 className="type-display-xs-bold text-text-primary">{principle.title}</h3>
                  <p className="type-body-md-regular text-grey-600">{principle.detail}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </RevealGroup>
    </section>
  );
}
