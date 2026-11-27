"use client";

import { useEffect, useRef, useState } from "react";
import type { SolutionsProcessContent } from "@/content/solutions";
import { revealOrder } from "@/components/motion/reveal-order";
import { stylisticAlternates } from "@/lib/typography";

/*
 * Step cards of the "كيف نبني" section. One card at a time is highlighted
 * with the coral tint (client decision; Figma draws it on card 01 only):
 * - Mobile and tablet (stacked cards): the highlight follows the scroll. The
 *   active card is the last one whose top has passed a line 55% down the
 *   screen, so it moves down as you scroll and back up when you scroll back.
 * - Desktop (lg+, cards side by side): the highlight steps 01 → 02 → 03 and
 *   loops, one step every 2.5s, while the cards are on screen. It pauses
 *   while the pointer or keyboard focus is on the cards.
 * The tint eases over 300ms. With reduced motion the desktop highlight stays
 * on 01 and colour changes are instant. Without JavaScript, 01 stays tinted.
 */

/** Where a stacked card becomes active, as a share of the viewport height from the top. */
const ACTIVE_LINE = 0.55;
/** Desktop: time each card stays highlighted. */
const STEP_MS = 2500;
const DESKTOP_QUERY = "(width >= 64rem)";

function useActiveStep(count: number) {
  const listRef = useRef<HTMLOListElement>(null);
  const pausedRef = useRef(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cleanup = () => {};

    const followScroll = () => {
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
    };

    const followTime = () => {
      setActive(0);
      if (reduce.matches) return () => {};
      let inView = false;
      const observer = new IntersectionObserver(([entry]) => (inView = entry.isIntersecting), { threshold: 0.5 });
      observer.observe(list);
      const timer = window.setInterval(() => {
        if (inView && !pausedRef.current && !document.hidden) setActive((current) => (current + 1) % count);
      }, STEP_MS);
      return () => {
        observer.disconnect();
        window.clearInterval(timer);
      };
    };

    const start = () => {
      cleanup();
      cleanup = desktop.matches ? followTime() : followScroll();
    };
    start();
    desktop.addEventListener("change", start);
    reduce.addEventListener("change", start);
    return () => {
      cleanup();
      desktop.removeEventListener("change", start);
      reduce.removeEventListener("change", start);
    };
  }, [count]);

  return { listRef, pausedRef, active };
}

const pad = (n: number) => String(n).padStart(2, "0");

export function SolutionsProcessSteps({ steps }: { steps: SolutionsProcessContent["steps"] }) {
  const { listRef, pausedRef, active } = useActiveStep(steps.length);

  return (
    <ol
      ref={listRef}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") pausedRef.current = true;
      }}
      onPointerLeave={() => (pausedRef.current = false)}
      onFocus={() => (pausedRef.current = true)}
      onBlur={() => (pausedRef.current = false)}
      className="grid gap-md lg:grid-cols-3 lg:gap-xl"
    >
      {steps.map((step, index) => (
        // The reveal runs on the <li>; the tint eases on the card inside, so the two transitions don't clash.
        <li key={step.title} data-reveal="" style={revealOrder(index + 1)} className="flex">
          <div
            className={
              "flex flex-1 flex-col gap-xs rounded-3xl p-xl transition-[background-color] duration-300 ease-out motion-reduce:transition-none lg:min-h-[240px] lg:p-2xl " +
              (index === active ? "bg-pattern-coral-soft" : "bg-surface-subtle")
            }
          >
            <p
              aria-hidden="true"
              className="flex items-center gap-xs pb-md type-body-md-semibold text-text-tertiary lg:pb-2xl"
            >
              <span className="size-xs shrink-0 rounded-full bg-brand-secondary" />
              {pad(index + 1)}
            </p>
            <h3 style={stylisticAlternates} className="type-display-xs-bold text-text-primary">
              {step.title}
            </h3>
            <p className="type-body-lg-regular text-text-secondary">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
