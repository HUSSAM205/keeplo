import type { CSSProperties } from "react";
import type { CtaContent } from "@/content/cta";
import { GridBackground } from "@/components/layout/GridBackground";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { ButtonLink } from "@/components/ui/Button";
import { ctaShapesDesktop, ctaShapesMobile, type CtaShape } from "./cta-shapes";

/*
 * Closing call to action shared by most pages (Figma component "Reveal / CTA";
 * homepage mobile 202:16146, About mobile 215:18346): a navy card with small
 * background shapes, a heading, text and two buttons. Each page passes its own
 * copy (type CtaContent in src/content/cta.ts); the design is the same.
 *
 * Motion (src/styles/cta-pattern.css):
 * - The shapes fade in in waves when the card comes into view (Figma reveal
 *   steps), then the heading, text and buttons rise in.
 * - Each shape then floats softly: up to 6px and ±8deg, eased, on its own
 *   5–8s cycle so nothing moves in sync (client request).
 * - Reduced motion: shapes appear still.
 */

const toneClasses: Record<CtaShape["tone"], string> = {
  tonal: "text-pattern-tonal",
  accent: "text-pattern-accent",
  gold: "text-gold-300",
};

/** Deterministic drift for shape i: 3–6px moves, up to ±8deg, 5–8s, staggered start. */
function drift(i: number): CSSProperties {
  const duration = 5 + ((i * 37) % 4);
  const sign = (n: number) => (n % 2 === 0 ? 1 : -1);
  return {
    "--drift-x": `${sign(i) * (3 + ((i * 53) % 4))}px`,
    "--drift-y": `${sign(i + 1) * (3 + ((i * 29) % 4))}px`,
    "--drift-rotate": `${sign(i * 3 + 1) * (3 + ((i * 17) % 6))}deg`,
    "--drift-duration": `${duration}s`,
    "--drift-delay": `${-((i * 1.3) % duration).toFixed(1)}s`,
    "--wave": i % 4,
  } as CSSProperties;
}

function Shape({ shape, index }: { shape: CtaShape; index: number }) {
  const position: CSSProperties = {
    left: `${shape.left}%`,
    ...(shape.top !== undefined ? { top: shape.top } : { bottom: shape.bottom }),
  };
  return (
    <span aria-hidden="true" style={{ ...position, ...drift(index) }} className={`cta-shape absolute ${toneClasses[shape.tone]}`}>
      {shape.kind === "dot" && <span className="block size-sm rounded-full bg-current" />}
      {shape.kind === "pill" && <span className="block h-md w-3xl rounded-full bg-current" />}
      {shape.kind === "ring" && <span className="block size-2xl rounded-full border-8 border-current" />}
      {shape.kind === "mark" && (
        <svg viewBox="0 0 48 24" className="block h-xl w-4xl" aria-hidden="true">
          <use href="#cta-mark" />
        </svg>
      )}
    </span>
  );
}

export function Cta({ content }: { content: CtaContent }) {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-clip bg-surface-primary">
      <GridBackground />

      {/* Infinity mark from the Figma pattern, defined once and reused. */}
      <svg aria-hidden="true" className="absolute size-0 overflow-hidden">
        <defs>
          <symbol id="cta-mark" viewBox="0 0 48 24">
            <path
              fill="currentColor"
              d="M21.89 5.16 20.94 4.07C19.1 1.98 16.59.59 13.84.15 11.09-.29 8.27.25 5.88 1.67 3.48 3.09 1.65 5.3.71 7.93-.24 10.56-.24 13.44.71 16.07 1.65 18.7 3.48 20.91 5.88 22.33 8.27 23.75 11.09 24.29 13.84 23.85 16.59 23.41 19.1 22.02 20.94 19.93L31.44 7.94C32.38 6.86 33.67 6.15 35.08 5.93 36.49 5.7 37.93 5.98 39.16 6.71 40.39 7.43 41.32 8.57 41.81 9.92 42.29 11.26 42.29 12.74 41.81 14.08 41.32 15.43 40.39 16.57 39.16 17.29 37.93 18.02 36.49 18.3 35.08 18.07 33.67 17.85 32.38 17.14 31.44 16.06L30.49 14.98C30.06 14.49 29.31 14.44 28.82 14.87L26.22 17.17C25.73 17.6 25.68 18.35 26.11 18.84L27.06 19.93C28.9 22.02 31.41 23.41 34.16 23.85 36.91 24.29 39.73 23.75 42.12 22.33 44.52 20.91 46.35 18.7 47.29 16.07 48.24 13.44 48.24 10.56 47.29 7.93 46.35 5.3 44.52 3.09 42.12 1.67 39.73.25 36.91-.29 34.16.15 31.41.59 28.9 1.98 27.06 4.07L16.56 16.06C15.62 17.14 14.33 17.85 12.92 18.07 11.51 18.3 10.07 18.02 8.84 17.29 7.61 16.57 6.68 15.43 6.19 14.08 5.71 12.74 5.71 11.26 6.19 9.92 6.68 8.57 7.61 7.43 8.84 6.71 10.07 5.98 11.51 5.7 12.92 5.93 14.33 6.15 15.62 6.86 16.56 7.94L17.51 9.02C17.94 9.51 18.69 9.56 19.18 9.13L21.78 6.83C22.27 6.4 22.32 5.65 21.89 5.16Z"
            />
            <rect x="5.915" y="9.541" width="12.507" height="5.004" rx="2.502" fill="currentColor" />
            <rect x="29.577" y="9.541" width="12.507" height="5.004" rx="2.502" fill="currentColor" />
          </symbol>
        </defs>
      </svg>

      <RevealGroup className="layout-container relative py-2xl max-md:px-lg lg:py-6xl">
        <div className="cta-card relative overflow-hidden rounded-3xl bg-surface-brand">
          <div className="lg:hidden">
            {ctaShapesMobile.map((shape, i) => (
              <Shape key={`m${i}`} shape={shape} index={i} />
            ))}
          </div>
          <div className="hidden lg:block">
            {ctaShapesDesktop.map((shape, i) => (
              <Shape key={`d${i}`} shape={shape} index={i} />
            ))}
          </div>

          <div className="relative flex flex-col items-center px-lg py-5xl text-center md:px-4xl lg:min-h-[595px] lg:justify-center lg:py-6xl">
            <h2
              id="cta-title"
              data-reveal=""
              style={revealOrder(2)}
              className="type-display-3xl-bold text-text-inverse md:type-display-2xl-bold"
            >
              {content.heading.map((line, i) => (
                <span key={i} className="max-md:block">
                  {i > 0 && " "}
                  {line}
                </span>
              ))}
            </h2>
            <p
              data-reveal=""
              style={revealOrder(3)}
              className="mt-lg max-w-[758px] type-body-lg-regular text-text-inverse-secondary lg:type-body-xl-regular"
            >
              {content.description}
            </p>
            <div data-reveal="" style={revealOrder(4)} className="mt-3xl flex items-center gap-md lg:gap-xl">
              <ButtonLink href={content.primaryAction.href} variant="special" size="sm-md">
                {content.primaryAction.label}
              </ButtonLink>
              <ButtonLink href={content.secondaryAction.href} variant="secondaryInverse" size="sm-md">
                {content.secondaryAction.label}
              </ButtonLink>
            </div>
          </div>
        </div>
      </RevealGroup>
    </section>
  );
}
