"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { ringA11y, type RingJourneyPhase } from "@/content/keeplo-ring";
import { AutoplayToggle } from "@/components/ui/AutoplayToggle";

/*
 * The five steps of "كيف تبدأ" with their phases (الاعداد / الدفع / التشغيل),
 * following the Figma motion notes 377:19835 (desktop) and 377:19868 (mobile):
 *
 * - Desktop (lg+): the gold "Current" highlight walks through the steps on
 *   a timer (client: 3s per step; Figma said 5s), starting at step 1 once a
 *   third of the section is on screen; the phase bars fill right → left with
 *   the timer, so the fill reaches the next card as it lights up; after step
 *   5 the bars empty and it starts again. Pauses while the section is off
 *   screen or with the pause button; clicking a card makes it current and
 *   restarts its time. (Figma also paused on hover; dropped at the client's
 *   request, since a mouse resting over these wide cards kept it from playing.)
 * - Mobile / tablet: the card nearest the middle of the screen is current and
 *   each phase bar fills downward 1:1 with the scroll; scrolling up reverses.
 * - Reduced motion: no timer; the design's final moment (step 5 current, bars
 *   full). Clicking (desktop) or scrolling (mobile) still moves the highlight,
 *   instantly, and the bars jump card by card. Without JavaScript the final
 *   moment shows too.
 */

type Step = { title: string; description: string; number: number };

function flatten(phases: RingJourneyPhase[]) {
  let number = 0;
  return phases.map((phase) => {
    const start = number;
    const steps: Step[] = phase.steps.map((step) => ({ ...step, number: ++number }));
    return { label: phase.label, start, steps };
  });
}

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function StepCard({ step, current, onSelect }: { step: Step; current: boolean; onSelect?: () => void }) {
  const body = (
    <>
      <span
        className={
          "grid size-[34px] place-items-center rounded-2xl type-body-md-bold transition-colors duration-400 ease-in-out " +
          (current ? "bg-ring-surface-card text-text-primary" : "bg-navy-800 text-text-inverse")
        }
      >
        {step.number}
      </span>
      <h3 className="mt-xs type-body-xl-bold text-text-primary">{step.title}</h3>
      <p className="type-body-sm-regular text-text-secondary">{step.description}</p>
    </>
  );
  const card =
    "flex h-full w-full flex-col items-start gap-sm rounded-2xl px-lg py-xl text-start transition-colors duration-400 ease-in-out motion-reduce:transition-none " +
    (current ? "border-2 border-gold-300 bg-gold-300" : "border border-surface-secondary bg-ring-surface-card");

  return onSelect ? (
    <button
      type="button"
      aria-current={current ? "step" : undefined}
      onClick={onSelect}
      className={`${card} focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)]`}
    >
      {body}
    </button>
  ) : (
    <div aria-current={current ? "step" : undefined} className={card}>
      {body}
    </div>
  );
}

/** Fill of a phase bar from the overall progress --p (in steps), as a 0–1 scale. */
function phaseFill(start: number, length: number): CSSProperties {
  return { "--start": start, "--length": length } as CSSProperties;
}

/* ----------------------------------------------------------------------------
 * Desktop: timer
 * ------------------------------------------------------------------------- */

function DesktopJourney({ phases, stepSeconds }: { phases: RingJourneyPhase[]; stepSeconds: number }) {
  const groups = flatten(phases);
  const total = groups.reduce((sum, group) => sum + group.steps.length, 0);
  const rootRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  // Starts at the design's final moment (step 5, bars full) until it plays.
  const [current, setCurrent] = useState(total - 1);
  const [paused, setPaused] = useState(false);
  const live = useRef({ current: total - 1, elapsed: 0, started: false, inView: false, paused: false });

  const setProgress = useCallback((value: number) => {
    railRef.current?.style.setProperty("--p", String(value));
  }, []);

  const select = (index: number) => {
    live.current.current = index;
    live.current.elapsed = 0;
    setCurrent(index);
    // Reduced motion (no timer): the bars jump to the chosen card.
    if (!live.current.started) setProgress(index + 1);
  };

  useEffect(() => {
    live.current.paused = paused;
  }, [paused]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion() || typeof IntersectionObserver === "undefined") return;
    if (!window.matchMedia("(min-width: 64rem)").matches) return;

    const period = stepSeconds * 1000;
    const state = live.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        state.inView = entry.isIntersecting;
        if (!state.started && entry.intersectionRatio >= 0.33) {
          state.started = true;
          state.current = 0;
          state.elapsed = 0;
          setCurrent(0);
        }
      },
      { threshold: [0, 0.33] },
    );
    observer.observe(root);

    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      if (state.started && state.inView && !state.paused) {
        state.elapsed += dt;
        if (state.elapsed >= period) {
          state.elapsed = 0;
          state.current = (state.current + 1) % total;
          setCurrent(state.current);
        }
        setProgress(state.current + state.elapsed / period);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [stepSeconds, total, setProgress]);

  return (
    <div ref={rootRef} className="hidden w-full flex-col gap-xl lg:flex">
      {/* Phase rail, in the same five columns as the cards. */}
      <div className="flex items-end gap-md">
        <div ref={railRef} style={{ "--p": total } as CSSProperties} className="grid flex-1 grid-cols-5 gap-md">
          {groups.map((group) => (
            <div key={group.label} style={{ gridColumn: `span ${group.steps.length}` }} className="flex flex-col items-start gap-xs">
              <span className="type-body-sm-semibold text-text-inverse-secondary">{group.label}</span>
              <span className="relative block h-[3px] w-full overflow-hidden rounded-xs bg-navy-600">
                <span
                  style={phaseFill(group.start, group.steps.length)}
                  className="ring-phase-fill absolute inset-0 origin-right rounded-xs bg-gold-300"
                />
              </span>
            </div>
          ))}
        </div>
        <AutoplayToggle
          paused={paused}
          onToggle={() => setPaused((value) => !value)}
          pauseLabel={ringA11y.pauseSteps}
          playLabel={ringA11y.playSteps}
          tone="dark"
        />
      </div>

      <ol
        className="grid grid-cols-5 gap-md pe-[calc(32px+var(--spacing-md))]"
      >
        {groups.flatMap((group) =>
          group.steps.map((step) => (
            <li key={step.number}>
              <StepCard step={step} current={current === step.number - 1} onSelect={() => select(step.number - 1)} />
            </li>
          )),
        )}
      </ol>
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Mobile and tablet: scroll
 * ------------------------------------------------------------------------- */

function MobileJourney({ phases }: { phases: RingJourneyPhase[] }) {
  const groups = flatten(phases);
  const total = groups.reduce((sum, group) => sum + group.steps.length, 0);
  const rootRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(total - 1);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(min-width: 64rem)").matches) return;
    const cards = [...root.querySelectorAll<HTMLElement>("[data-step]")];
    const bars = [...root.querySelectorAll<HTMLElement>("[data-phase-bar]")];
    const reduced = reducedMotion();
    let frame = 0;

    const update = () => {
      frame = 0;
      const middle = window.innerHeight / 2;
      // Current: the card whose centre is nearest the middle of the screen.
      let nearest = 0;
      let best = Infinity;
      cards.forEach((card, index) => {
        const box = card.getBoundingClientRect();
        const distance = Math.abs(box.top + box.height / 2 - middle);
        if (distance < best) {
          best = distance;
          nearest = index;
        }
      });
      setCurrent(nearest);
      // Bars: fill down to the middle of the screen (or, reduced, card by card).
      bars.forEach((bar, index) => {
        const group = groups[index];
        let fill: number;
        if (reduced) {
          fill = Math.min(1, Math.max(0, (nearest + 1 - group.start) / group.steps.length));
        } else {
          const box = bar.getBoundingClientRect();
          fill = Math.min(1, Math.max(0, (middle - box.top) / box.height));
        }
        bar.style.setProperty("--fill", String(fill));
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    // groups is derived from props; the layout only needs measuring.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={rootRef} className="flex w-full flex-col gap-xl lg:hidden">
      {groups.map((group) => (
        <div key={group.label} className="flex gap-sm">
          {/* Phase: label and a vertical bar, at the start (right). */}
          <div className="flex w-12 shrink-0 flex-col items-center gap-xs">
            <span className="type-body-sm-semibold whitespace-nowrap text-text-inverse-secondary">{group.label}</span>
            <span data-phase-bar="" style={{ "--fill": 1 } as CSSProperties} className="relative block w-[3px] flex-1 overflow-hidden rounded-xs bg-navy-600">
              <span className="ring-phase-fill-y absolute inset-0 origin-top rounded-xs bg-gold-300" />
            </span>
          </div>
          <ol className="flex flex-1 flex-col gap-sm">
            {group.steps.map((step) => (
              <li key={step.number} data-step="">
                <StepCard step={step} current={current === step.number - 1} />
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}

export function RingJourney({ phases, stepSeconds }: { phases: RingJourneyPhase[]; stepSeconds: number }) {
  return (
    <>
      <DesktopJourney phases={phases} stepSeconds={stepSeconds} />
      <MobileJourney phases={phases} />
    </>
  );
}
