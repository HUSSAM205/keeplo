"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { aboutGoalsContent } from "@/content/about";
import { GridBackground } from "@/components/layout/GridBackground";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { stylisticAlternates } from "@/lib/typography";

/*
 * "أهدافنا" (Figma "06 Goals", desktop 212:17513, mobile 215:18307).
 *
 * Desktop (lg+): the heading column ("Sticky title") stays pinned below the
 * navbar while the five goals scroll past (client decision). Mobile and
 * tablet: heading above the list; the progress bars are hidden on mobile, as
 * in Figma.
 *
 * Active goal (client decision, replacing the timed Figma "Goals reveal"):
 * it follows the scroll on every device. The active goal is the last one
 * whose top has passed a line 40% down the screen, so 01 is active when the
 * list arrives and the highlight moves down as you scroll; scrolling back up
 * moves it back. The whole goal is highlighted (coral number, dark title and
 * text) and the coral progress bar moves with it. Each goal fades in once with
 * the site's standard scroll reveal. Without JavaScript, 01 stays active.
 */

const content = aboutGoalsContent;
/** Where a goal becomes active, as a share of the viewport height from the top. */
const ACTIVE_LINE = 0.4;

function useActiveGoal(listRef: RefObject<HTMLOListElement | null>) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * ACTIVE_LINE;
      let next = 0;
      Array.from(list.children).forEach((item, i) => {
        if (item.getBoundingClientRect().top <= line) next = i;
      });
      setActive(next);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [listRef]);

  return active;
}

export function AboutGoals() {
  const listRef = useRef<HTMLOListElement>(null);
  const active = useActiveGoal(listRef);

  return (
    <section aria-labelledby="goals-title" className="relative overflow-clip">
      <GridBackground />

      <div className="layout-container relative flex flex-col gap-lg py-2xl max-md:px-lg md:gap-3xl lg:flex-row lg:justify-between lg:gap-6xl">
        <RevealGroup className="flex flex-col gap-md lg:sticky lg:top-[136px] lg:flex-[560] lg:gap-lg lg:self-start lg:pt-2xl">
          <Eyebrow style={revealOrder(0)}>{content.eyebrow}</Eyebrow>
          <h2
            id="goals-title"
            data-reveal=""
            style={{ ...revealOrder(0), ...stylisticAlternates }}
            className="flex flex-col type-display-xl-bold"
          >
            <span className="text-text-primary">{content.heading.firstLine}</span>{" "}
            <span className="text-grey-300">{content.heading.secondLine}</span>
          </h2>
          <p data-reveal="" style={revealOrder(1)} className="type-body-lg-regular text-grey-600">
            {content.description}
          </p>
          {/* Progress: bar 1 is on the right (reading order); the active one is wide and coral. */}
          <div data-reveal="" style={revealOrder(2)} aria-hidden="true" className="hidden gap-xs pt-sm md:flex">
            {content.goals.map((goal, i) => (
              <span
                key={goal.title}
                className={`goal-progress-bar h-1.5 rounded-full ${i === active ? "w-10 bg-brand-secondary" : "w-4 bg-grey-200"}`}
              />
            ))}
          </div>
        </RevealGroup>

        <ol ref={listRef} className="flex flex-col lg:flex-[610]">
          {content.goals.map((goal, i) => {
            const isActive = i === active;
            return (
              <RevealGroup
                as="li"
                key={goal.title}
                className="goal-item flex gap-md border-t border-border-default py-lg last:border-b md:gap-2xl md:py-2xl"
              >
                <span
                  aria-hidden="true"
                  data-reveal=""
                  style={{ ...revealOrder(0), ...stylisticAlternates }}
                  className={`w-12 shrink-0 type-display-xl-bold md:w-20 ${isActive ? "text-text-brand" : "text-grey-200"}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div data-reveal="" style={revealOrder(1)} className="flex flex-col gap-xs md:gap-sm">
                  <h3
                    style={stylisticAlternates}
                    className={`type-display-sm-bold ${isActive ? "text-text-primary" : "text-navy-400"}`}
                  >
                    {goal.title}
                  </h3>
                  <p className={`type-body-lg-regular ${isActive ? "text-grey-600" : "text-grey-400"}`}>
                    {goal.description}
                  </p>
                </div>
              </RevealGroup>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
