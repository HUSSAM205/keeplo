import { ringHowItWorksContent, ringSectionIds } from "@/content/keeplo-ring";
import { ButtonLink } from "@/components/ui/Button";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { RingStepsDemo } from "./RingStepsDemo";

/*
 * "كيف يشتغل" (Figma "03 How It Works" desktop 363:19133, "02 How It Works ·
 * Mobile" 335:26119): heading, the pinned step demo (RingStepsDemo) and two
 * buttons. The desktop layout of the demo needs ~1140px, so it starts at xl;
 * below that (tablet included) the mobile layout is used, centred.
 */

/* Figma "Section decor" (desktop, layer at 50%): grid cells at 60%, on the
 * page grid. Positions are offsets from the page centre and the section top. */
const cells = [
  { x: -679, y: 249, kind: "fill", color: "bg-gold-100" },
  { x: -599, y: 889, kind: "line", color: "border-border-default" },
  // Figma stroke rgb(240 112 90) has no token (pattern/coral at full strength).
  { x: 601, y: 249, kind: "line", color: "border-[rgb(240_112_90)]" },
  { x: 601, y: 809, kind: "fill", color: "bg-coral-100" },
  { x: 121, y: 1049, kind: "line", color: "border-border-default" },
  { x: -199, y: 9, kind: "fill", color: "bg-navy-100" },
] as const;

function SectionDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden opacity-50 xl:block">
      {cells.map((cell) => (
        <span
          key={`${cell.x}-${cell.y}`}
          style={{ left: `calc(50% + ${cell.x}px)`, top: cell.y }}
          className={`absolute size-[79px] opacity-60 ${cell.kind === "line" ? `border-[1.5px] ${cell.color}` : cell.color}`}
        />
      ))}
    </div>
  );
}

export function RingHowItWorks() {
  const content = ringHowItWorksContent;

  return (
    <section
      id={ringSectionIds.howItWorks}
      aria-labelledby="ring-hiw-title"
      // overflow-x-clip: the blob and the sliding step card may reach past the screen
      // edge; clip (not hidden) keeps the demo's sticky pinning working.
      className="relative isolate scroll-mt-[72px] overflow-x-clip py-5xl lg:scroll-mt-[96px] xl:py-7xl"
    >
      <SectionDecor />

      <div className="layout-container flex flex-col items-center gap-2xl xl:gap-xl">
        <RevealGroup className="flex flex-col items-center gap-xs text-center">
          {/* Figma "Ring / Eyebrow / Style=Plain": Body/sm/SemiBold with a 7px coral dot. */}
          <p data-reveal="" style={revealOrder(0)} className="flex items-center gap-xs type-body-sm-semibold text-text-secondary">
            <span aria-hidden="true" className="size-[7px] rounded-full bg-brand-secondary" />
            {content.eyebrow}
          </p>
          <h2
            id="ring-hiw-title"
            data-reveal=""
            style={revealOrder(0)}
            className="type-display-sm-bold text-text-primary md:type-display-md-bold"
          >
            {content.heading}
          </h2>
        </RevealGroup>

        <RevealGroup className="w-full" threshold={0.15}>
          <div data-reveal="" style={revealOrder(1)}>
            <RingStepsDemo tabs={content.tabs} />
          </div>
        </RevealGroup>

        <RevealGroup className="w-full md:w-auto">
          <div
            data-reveal=""
            style={revealOrder(0)}
            className="grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,10.25rem),1fr))] gap-sm md:flex md:items-center md:justify-center md:gap-md"
          >
            <ButtonLink href={content.primaryAction.href} variant="primary" size="md-lg">
              {content.primaryAction.label}
            </ButtonLink>
            <ButtonLink href={content.secondaryAction.href} variant="secondary" size="md-lg">
              {content.secondaryAction.label}
            </ButtonLink>
          </div>
        </RevealGroup>
      </div>
    </section>
  );
}
