"use client";

import { useEffect, useRef, useState } from "react";
import { approachContent } from "@/content/home";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";

/*
 * "منهجنا" steps timeline (Figma section-2 "Content" 196:10314 desktop,
 * "Our approach" 202:15928 mobile).
 *
 * Scroll-driven (client decision): as the page scrolls, each step's gold rail
 * fills down towards the next step, and a step lights up (white number and
 * title, gold dot with halo and glow) once its dot passes the reading line.
 * The first step is always active, as in the Figma frame. Follows the Figma
 * annotation "Steps section: scroll behavior": everything follows the scroll
 * (nothing on a timer), state changes fade in about 200ms, and are instant
 * with reduced motion.
 *
 * Desktop: steps on the right, heading block on the left, sticky while the
 * steps scroll (Figma --layout-sticky-offset). Mobile/tablet: stacked.
 */

/** Share of the viewport height where a step counts as "reached". */
const READING_LINE = 0.55;

export function ApproachSteps() {
  const content = approachContent;
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const steps = Array.from(list.querySelectorAll<HTMLElement>("[data-step]"));
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * READING_LINE;
      let reached = 0;
      steps.forEach((step, index) => {
        const marker = step.querySelector<HTMLElement>("[data-step-marker]");
        const track = step.querySelector<HTMLElement>("[data-step-track]");
        const fill = step.querySelector<HTMLElement>("[data-step-fill]");
        if (marker) {
          const box = marker.getBoundingClientRect();
          if (box.top + box.height / 2 <= line) reached = index;
        }
        if (track && fill) {
          const box = track.getBoundingClientRect();
          const progress = Math.min(1, Math.max(0, (line - box.top) / box.height));
          fill.style.transform = `scaleY(${progress})`;
        }
      });
      setActive(reached);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      aria-labelledby="approach-title"
      className="layout-container grid grid-cols-1 gap-2xl max-md:px-lg md:max-w-[calc(720px+2*var(--layout-margin))] lg:max-w-(--layout-max-width) lg:grid-cols-[516px_minmax(0,482px)] lg:justify-between lg:gap-x-5xl"
    >
      {/* Heading block: left on desktop (second in RTL order), sticky while the steps scroll. */}
      <RevealGroup className="flex flex-col gap-md lg:sticky lg:top-(--layout-sticky-offset) lg:order-2 lg:gap-lg lg:self-start">
        <p
          data-reveal=""
          style={revealOrder(0)}
          className="flex items-center gap-xs type-body-sm-semibold text-text-inverse-secondary"
        >
          <span aria-hidden="true" className="size-[7px] rounded-full bg-brand-tertiary" />
          {content.eyebrow}
        </p>
        <h2
          id="approach-title"
          data-reveal=""
          style={revealOrder(0)}
          className="type-display-xl-bold text-text-inverse md:type-display-lg-bold"
        >
          {content.heading}
        </h2>
        <p
          data-reveal=""
          style={revealOrder(1)}
          className="type-body-lg-regular text-text-inverse-secondary"
        >
          {content.description}
        </p>
      </RevealGroup>

      <RevealGroup className="lg:order-1">
        <ol ref={listRef} className="flex flex-col">
        {content.steps.map((step, index) => {
          const isActive = index <= active;
          const isLast = index === content.steps.length - 1;
          return (
            <li
              key={step.number}
              data-step=""
              data-active={isActive ? "" : undefined}
              data-reveal=""
              style={revealOrder(index + 2)}
              className="group/step flex gap-md lg:gap-2xl"
            >
              {/* Rail: marker, then the track down to the next step. */}
              <div aria-hidden="true" className="flex w-xl shrink-0 flex-col items-center gap-xs pt-lg">
                <span data-step-marker="" className="relative grid size-xl shrink-0 place-items-center">
                  <span className="absolute inset-0 rounded-full bg-progress-fill opacity-0 transition-opacity duration-200 ease-out motion-reduce:transition-none group-data-active/step:opacity-25" />
                  <span className="relative size-sm rounded-full border-2 border-progress-upcoming transition-[background-color,border-color,box-shadow] duration-200 ease-out motion-reduce:transition-none group-data-active/step:border-progress-fill group-data-active/step:bg-progress-fill group-data-active/step:shadow-[0_0_10px_0_var(--gold-300)]" />
                </span>
                {!isLast && (
                  <span data-step-track="" className="relative w-0.5 flex-1 rounded-full bg-progress-track">
                    <span
                      data-step-fill=""
                      style={{ transform: "scaleY(0)" }}
                      className="absolute inset-0 origin-top rounded-full bg-progress-fill shadow-[0_0_6px_0_var(--gold-300)]"
                    />
                  </span>
                )}
              </div>

              <div className={`flex min-w-0 flex-1 flex-col gap-xs ${isLast ? "" : "pb-5xl"}`}>
                <p className="type-display-numeral-bold text-text-inverse-muted transition-colors duration-200 ease-out motion-reduce:transition-none group-data-active/step:text-text-inverse">
                  {step.number}
                </p>
                <h3 className="mt-lg type-display-sm-bold text-text-inverse-muted transition-colors duration-200 ease-out motion-reduce:transition-none group-data-active/step:text-text-inverse">
                  {step.title}
                </h3>
                <p className="type-body-lg-regular text-text-inverse-muted transition-colors duration-200 ease-out motion-reduce:transition-none group-data-active/step:text-text-inverse-secondary">
                  {step.description}
                </p>
              </div>
            </li>
          );
        })}
        </ol>
      </RevealGroup>
    </section>
  );
}
