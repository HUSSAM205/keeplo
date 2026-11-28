"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { whyKeeploContent, type QuestionCard, type QuestionTone } from "@/content/home";
import { DragCursorArea, dragTargetClassName } from "@/components/motion/DragCursor";
import { RoundArrowButton } from "@/components/ui/RoundArrowButton";
import { PaginationDots } from "@/components/ui/PaginationDots";
import { AutoplayToggle } from "@/components/ui/AutoplayToggle";

/** Pause button beside the arrows: hidden at the client's request (2026-11-28). */
const showAutoplayToggle = false;

/*
 * "ليش Keeplo؟" question deck (Figma component "Question deck", variants
 * Card=1–4 × Phase=Rest/Leaving/Entering; annotation "05 Why Keeplo").
 *
 * - Four cards in a fanned stack. Drag or swipe the front card away: it flies
 *   off with a small rotation (0.4s ease-out) and the next card settles on
 *   top; after card 4 the deck loops to card 1.
 * - Buttons and dots do the same for keyboard and screen readers; the front
 *   card is announced as "سؤال 1 من 4".
 * - Moves on its own every AUTOPLAY_MS (client request), only while on screen.
 *   It pauses while a mouse hovers the deck or the keyboard focuses it, and
 *   after any drag, swipe or tap it waits RESUME_AFTER_MS before moving again.
 *   (Touch never "hovers", and a tapped button keeping focus doesn't count.)
 *   The small pause button stops it until the visitor turns it back on.
 * - Reduced motion: no tilt, no fly-out, no autoplay; cards switch instantly.
 * - Navy "اسحب" cursor follows the mouse over the deck (mouse only).
 *
 * Card poses are the Figma positions (top-left corner, rotation about it):
 * desktop/tablet deck 616px wide, mobile 350px wide.
 */

const AUTOPLAY_MS = 4500;
const RESUME_AFTER_MS = 5000;
const FLY_MS = 400;
const SWIPE_THRESHOLD = 80;
/** A quick flick also counts: at least this far, within FLICK_MS. */
const FLICK_DISTANCE = 30;
const FLICK_MS = 250;

/* Pose classes per stack slot: 0 = front ... 3 = back. Figma rotation is
 * counter-clockwise, so CSS uses the opposite sign. */
const slots = [
  "translate-x-[27px] translate-y-[38px] -rotate-2 md:translate-x-[83px] md:translate-y-[117px]",
  "translate-x-[36px] translate-y-[9px] rotate-4 md:translate-x-[87px] md:translate-y-[76px]",
  "translate-x-[10px] translate-y-[47px] -rotate-6 md:translate-x-[88px] md:translate-y-[101px]",
  "translate-x-[62px] translate-y-[-5px] rotate-8 md:translate-x-[104px] md:translate-y-[36px]",
];
const leavePoses = {
  left: "translate-x-[-220px] translate-y-[60px] -rotate-12 opacity-0 md:translate-x-[-150px] md:translate-y-[100px]",
  right: "translate-x-[280px] translate-y-[60px] rotate-12 opacity-0 md:translate-x-[320px] md:translate-y-[100px]",
};

const tones: Record<QuestionTone, { bg: string; border: string }> = {
  gold: { bg: "bg-surface-accent-gold", border: "border-border-default" },
  navy: { bg: "bg-surface-accent-navy", border: "border-border-default" },
  coral: { bg: "bg-surface-accent-coral", border: "border-brand-secondary" },
};

const pad = (n: number) => String(n).padStart(2, "0");

export function QuestionDeck({ cards = whyKeeploContent.questions }: { cards?: QuestionCard[] }) {
  const labels = whyKeeploContent.labels;
  const total = cards.length;
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState<{ index: number; side: "left" | "right" } | null>(null);
  const [returning, setReturning] = useState<number | null>(null);
  const [drag, setDrag] = useState<{ dx: number; dy: number } | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef<{ x: number; y: number; id: number; t: number } | null>(null);
  const timers = useRef<number[]>([]);
  const paused = useRef(false);
  const resumeTimer = useRef(0);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const activeRef = useRef(0);
  const show = useCallback((index: number) => {
    activeRef.current = index;
    setActive(index);
  }, []);

  /** Send the front card away and bring the next one to the front. */
  const next = useCallback(
    (side: "left" | "right" = "left") => {
      const current = activeRef.current;
      if (!reduceMotion()) {
        setLeaving({ index: current, side });
        later(() => {
          setLeaving(null);
          setReturning(current);
          later(() => setReturning(null), FLY_MS);
        }, FLY_MS);
      }
      show((current + 1) % total);
    },
    [total, show],
  );

  const previous = () => show(Math.max(0, activeRef.current - 1));

  const hovered = useRef(false);
  const keyboardFocus = () => !!rootRef.current?.querySelector(":focus-visible");

  /** Any interaction pauses autoplay, which resumes after a quiet period. */
  const interact = useCallback(() => {
    paused.current = true;
    window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => {
      if (!hovered.current && !keyboardFocus()) paused.current = false;
    }, RESUME_AFTER_MS);
  }, []);

  // Pause button: stops autoplay until the visitor turns it back on.
  const [userPaused, setUserPaused] = useState(false);
  const userPausedRef = useRef(false);
  const toggleAutoplay = () => {
    userPausedRef.current = !userPausedRef.current;
    setUserPaused(userPausedRef.current);
  };

  // Autoplay while on screen.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduceMotion()) return;
    let inView = false;
    const observer = new IntersectionObserver(([entry]) => (inView = entry.isIntersecting), { threshold: 0.5 });
    observer.observe(root);
    const id = window.setInterval(() => {
      if (inView && !userPausedRef.current && !paused.current && !document.hidden) next("left");
    }, AUTOPLAY_MS);
    return () => {
      observer.disconnect();
      window.clearInterval(id);
    };
  }, [next]);

  useEffect(() => {
    const list = timers.current;
    return () => {
      list.forEach((t) => window.clearTimeout(t));
      window.clearTimeout(resumeTimer.current);
    };
  }, []);

  /* ---- Drag / swipe the front card ---- */

  const onPointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.button !== 0) return;
    interact();
    dragStart.current = { x: event.clientX, y: event.clientY, id: event.pointerId, t: event.timeStamp };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDrag({ dx: 0, dy: 0 });
  };
  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const start = dragStart.current;
    if (!start || start.id !== event.pointerId) return;
    setDrag({ dx: event.clientX - start.x, dy: (event.clientY - start.y) * 0.3 });
  };
  const onPointerUp = (event: ReactPointerEvent<HTMLElement>) => {
    const start = dragStart.current;
    dragStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    setDrag(null);
    const flick = Math.abs(dx) > FLICK_DISTANCE && event.timeStamp - start.t < FLICK_MS;
    if (Math.abs(dx) > SWIPE_THRESHOLD || flick) next(dx < 0 ? "left" : "right");
  };

  return (
    <div
      ref={rootRef}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        hovered.current = true;
        paused.current = true;
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hovered.current = false;
        interact();
      }}
      onFocus={(e) => {
        if ((e.target as Element).matches(":focus-visible")) paused.current = true;
      }}
      onBlur={interact}
      className="flex flex-col items-center"
    >
      <DragCursorArea label={labels.drag} size="md" className="h-[352px] w-[350px] md:h-[430px] md:w-[616px]">
        <ul aria-label={labels.deck} className="contents">
          {cards.map((card, index) => {
            const slot = (index - active + total) % total;
            const isFront = slot === 0;
            const isLeaving = leaving?.index === index;
            const isReturning = returning === index;
            const tone = tones[card.tone];
            const pose = isLeaving ? leavePoses[leaving.side] : slots[Math.min(slot, slots.length - 1)];
            const dragging = isFront && drag;
            return (
              <li
                key={card.question}
                aria-hidden={!isFront}
                inert={!isFront}
                style={{
                  zIndex: isLeaving ? total + 1 : total - slot,
                  transform: dragging ? `translate(${drag.dx}px, ${drag.dy}px) rotate(${drag.dx * -0.04}deg)` : undefined,
                }}
                className={
                  "absolute top-0 left-0 origin-top-left motion-reduce:rotate-0 motion-reduce:transition-none " +
                  // Cards flying away (or fading back in) never catch a new swipe.
                  (isLeaving || isReturning ? "pointer-events-none " : "") +
                  (dragging
                    ? ""
                    : isReturning
                      ? "transition-opacity duration-400 ease-out "
                      : "transition-[translate,rotate,opacity,transform] duration-400 ease-out ") +
                  pose
                }
              >
                <article
                  aria-label={isFront ? labels.position(index + 1, total) : undefined}
                  data-drag-target={isFront ? "" : undefined}
                  {...(isFront
                    ? {
                        onPointerDown,
                        onPointerMove,
                        onPointerUp,
                        onPointerCancel: onPointerUp,
                      }
                    : {})}
                  className={
                    "flex h-[290px] w-[286px] touch-pan-y flex-col justify-between rounded-2xl border-[1.5px] p-lg select-none md:w-[440px] md:p-2xl " +
                    tone.bg +
                    " " +
                    (isFront ? `border-brand-primary ${dragTargetClassName}` : tone.border)
                  }
                >
                  <div
                    className={`flex flex-col gap-lg transition-opacity duration-300 ease-out md:gap-xl ${isFront ? "opacity-100" : "opacity-0"}`}
                  >
                    <div className="flex items-center justify-between gap-sm">
                      <p className="flex items-center gap-xs">
                        <span className="type-body-xs-semibold text-text-tertiary">{pad(index + 1)}</span>
                        <span className="type-body-sm-semibold text-text-secondary">{card.reason}</span>
                      </p>
                      <p className="type-body-xs-medium text-text-tertiary">{labels.counter(index + 1, total)}</p>
                    </div>
                    <h3 className="type-display-sm-bold text-text-primary md:type-display-xs-bold">{card.question}</h3>
                  </div>
                  <div
                    className={`flex flex-col gap-sm transition-opacity duration-300 ease-out ${isFront ? "opacity-100" : "opacity-0"}`}
                  >
                    <hr className="border-text-primary/15" />
                    <p className="type-body-md-medium text-text-secondary">{card.answer}</p>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </DragCursorArea>

      {/* Dots on the right, buttons on the left (RTL), as in Figma. */}
      <div className="flex items-center gap-2xl">
        <PaginationDots
          count={total}
          active={active}
          onSelect={(i) => {
            interact();
            show(i);
          }}
          label={labels.position}
          inactiveColor="bg-border-default"
        />
        <div className="flex items-center gap-sm">
          <RoundArrowButton
            direction="previous"
            size="md"
            label={labels.previous}
            disabled={active === 0}
            onClick={() => {
              interact();
              previous();
            }}
          />
          <RoundArrowButton
            direction="next"
            size="md"
            label={labels.next}
            onClick={() => {
              interact();
              next("left");
            }}
          />
          {showAutoplayToggle && (
            <AutoplayToggle
              paused={userPaused}
              onToggle={toggleAutoplay}
              pauseLabel={labels.pauseAutoplay}
              playLabel={labels.playAutoplay}
            />
          )}
        </div>
      </div>
    </div>
  );
}
