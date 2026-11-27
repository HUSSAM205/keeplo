"use client";

import { useEffect, useId, useRef } from "react";
import { keepLoopContent } from "@/content/home";
import { Logo } from "@/components/layout/Logo";

/*
 * Keep–Loop infinity graphic (Figma "Infographic Content" / "Keep-lo loop").
 *
 * The Figma curve is a lemniscate of Bernoulli (596×211 at desktop, scaled
 * down exactly on mobile), so it is generated here instead of copying its
 * ~200 points. Layers, bottom to top: navy-700 track, dotted navy-600 centre
 * line, gold flow with glow, coral arrowhead, labels and the Keeplo pill.
 *
 * Motion (Figma Motion, 4s loop, linear): a gold segment 15% of the loop long
 * travels one lap, the arrowhead rides its tip following the curve, and the
 * pill breathes 1 → 1.08 → 1. Styles live in src/styles/infinity-loop.css; with
 * reduced motion the static Figma frame shows instead (full gold loop).
 *
 * Performance: the curve is defined once and reused by every layer (<use>,
 * <mpath>), the page renders a single instance for all breakpoints, and the
 * animations pause while the graphic is off-screen.
 */

const WIDTH = 596;
const HEIGHT = 211;

/** Lemniscate from the right tip, heading down first, like the Figma path. */
function lemniscatePath(points = 240) {
  const a = WIDTH / 2;
  const cx = WIDTH / 2;
  const cy = HEIGHT / 2;
  const commands: string[] = [];
  for (let i = 0; i < points; i += 1) {
    const t = (i / points) * Math.PI * 2;
    const d = 1 + Math.sin(t) ** 2;
    const x = cx + (a * Math.cos(t)) / d;
    const y = cy + (a * Math.sin(t) * Math.cos(t)) / d;
    commands.push(`${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return `${commands.join("")}Z`;
}

const LOOP_PATH = lemniscatePath();

/* Every layer measures the curve as 100 units (pathLength), so the dotted
 * centre line's 2.71 / 8.13px pattern is converted to those units here. */
const LOOP_LENGTH = (() => {
  const a = WIDTH / 2;
  let length = 0;
  let prev: [number, number] | null = null;
  const steps = 2000;
  for (let i = 0; i <= steps; i += 1) {
    const t = (i / steps) * Math.PI * 2;
    const d = 1 + Math.sin(t) ** 2;
    const point: [number, number] = [(a * Math.cos(t)) / d, (a * Math.sin(t) * Math.cos(t)) / d];
    if (prev) length += Math.hypot(point[0] - prev[0], point[1] - prev[1]);
    prev = point;
  }
  return length;
})();
const toLoopUnits = (px: number) => ((px * 100) / LOOP_LENGTH).toFixed(4);
const DOTTED_DASH = `${toLoopUnits(2.71)} ${toLoopUnits(8.13)}`;
/* Coral arrowhead pointing along +x, so it can follow the curve's direction. */
const ARROW_PATH = "M-9.95 -7.23 0 0-9.95 7.23";

export function InfinityLoop({ className = "" }: { className?: string }) {
  const { keep, loop } = keepLoopContent;
  const pathId = `infinity-loop-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Pause the SVG clock (flow + arrow) and the pill while off-screen. Both
  // stop and resume together, so they stay in step.
  useEffect(() => {
    const root = rootRef.current;
    const svg = svgRef.current;
    if (!root || !svg || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          svg.unpauseAnimations();
          delete root.dataset.paused;
        } else {
          svg.pauseAnimations();
          root.dataset.paused = "";
        }
      },
      { rootMargin: "100px 0px" },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className={`infinity-loop relative @container w-full ${className}`}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        overflow="visible"
        aria-hidden="true"
        focusable="false"
        className="block h-auto w-full"
      >
        <defs>
          <path id={pathId} d={LOOP_PATH} pathLength={100} />
        </defs>
        <use href={`#${pathId}`} fill="none" stroke="var(--navy-700)" strokeWidth={40} strokeLinejoin="round" />
        <use
          href={`#${pathId}`}
          fill="none"
          stroke="var(--navy-600)"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeDasharray={DOTTED_DASH}
        />
        <use
          href={`#${pathId}`}
          fill="none"
          stroke="var(--brand-tertiary)"
          strokeWidth={4}
          className="infinity-loop-flow"
        >
          {/* On the SVG clock, like the arrow's animateMotion, so the two stay in step. */}
          <animate attributeName="stroke-dashoffset" from="15" to="-85" dur="4s" repeatCount="indefinite" />
        </use>
        {/* Arrowhead riding the tip of the gold flow. */}
        <g className="infinity-loop-arrow-moving">
          <path
            d={ARROW_PATH}
            fill="none"
            stroke="var(--brand-secondary)"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <animateMotion dur="4s" repeatCount="indefinite" rotate="auto">
            <mpath href={`#${pathId}`} />
          </animateMotion>
        </g>
        {/* Static arrow from the Figma frame, shown when motion is reduced. */}
        <path
          className="infinity-loop-arrow-static"
          transform="translate(380.09 24.65)"
          d="M7.13 12.55 12.19 1.35 0 0"
          fill="none"
          stroke="var(--brand-secondary)"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <LoopLabel word={keep.word} tagline={keep.tagline} className="left-[22.3%]" />
      <LoopLabel word={loop.word} tagline={loop.tagline} className="left-[78%]" />

      {/* Keeplo pill at the crossing: 94×38 at 596px wide, scaled with the graphic. */}
      <div className="infinity-loop-pill absolute top-1/2 left-1/2 grid h-[6.38cqw] w-[15.77cqw] -translate-1/2 place-items-center rounded-full bg-white shadow-[0.45cqw_0.45cqw_0_0_var(--gold-300)]">
        <Logo className="h-auto w-[10.5cqw]" />
      </div>
    </div>
  );
}

function LoopLabel({ word, tagline, className }: { word: string; tagline: string; className: string }) {
  return (
    <p
      className={`absolute top-1/2 flex -translate-1/2 flex-col items-center text-center whitespace-nowrap ${className}`}
    >
      {/* Scales with the graphic: 18px at 350px wide (mobile), 40px at 596px (desktop). */}
      <span
        dir="ltr"
        className="type-english-heading-sm text-[length:5.14cqw] leading-[1.3] text-white lg:text-[length:6.71cqw]"
      >
        {word}
      </span>
      <span className="type-body-xs-regular text-navy-200 lg:type-body-xs-semibold">{tagline}</span>
    </p>
  );
}
