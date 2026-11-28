"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType, type SVGProps } from "react";
import { heroA11y, type FeatureCard, type FeatureIcon } from "@/content/home";
import {
  FeatureCustomerIllustration,
  FeatureOperationsIllustration,
  FeatureWaitingIllustration,
} from "@/components/ui/icons";
import { revealOrder } from "@/components/motion/reveal-order";
import { AutoplayToggle } from "@/components/ui/AutoplayToggle";

/** Pause button beside the dots: hidden at the client's request (2026-11-28). */
const showAutoplayToggle = false;

/*
 * Hero feature cards ("Feature card", "Frame 18", "Frame 19" in Figma).
 *
 * - Desktop (lg and up): three cards fanned out. The outer cards are turned
 *   8deg, pushed outwards and down (measured from the Figma frame). On hover
 *   a card lifts 8px and gets a hard gold shadow, as in the hover variants.
 * - Tablet (md): two cards, with the third centred below; no dots.
 * - Mobile: a swipe carousel with scroll snap that starts on the right-hand
 *   card and advances on its own. The card in the centre stands straight,
 *   its neighbours lean 4deg; dots below show and change the current card.
 */

const illustrations: Record<FeatureIcon, ComponentType<SVGProps<SVGSVGElement>>> = {
  operations: FeatureOperationsIllustration,
  customer: FeatureCustomerIllustration,
  waiting: FeatureWaitingIllustration,
};

/* Desktop fan, by position in reading order (right, middle, left). */
const fan = [
  {
    item: "lg:translate-x-[22px] lg:translate-y-[17px] lg:rotate-[8deg]",
    hover: "lg:group-hover/card:shadow-[6px_6px_0_0_var(--gold-300)]",
  },
  { item: "", hover: "lg:group-hover/card:shadow-[0_6px_0_0_var(--gold-300)]" },
  {
    item: "lg:-translate-x-[22px] lg:translate-y-[17px] lg:-rotate-[8deg]",
    hover: "lg:group-hover/card:shadow-[-6px_6px_0_0_var(--gold-300)]",
  },
];

/** Time between automatic moves on mobile (the slide itself takes SLIDE_DURATION_MS of it). */
const AUTOPLAY_INTERVAL_MS = 3200;
/** After the visitor touches or swipes the cards, autoplay waits this long before resuming. */
const RESUME_AFTER_MS = 5000;
/** One card-to-card slide: slower and softer than the browser's smooth scroll. */
const SLIDE_DURATION_MS = 850;

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export function FeatureCards({ cards }: { cards: FeatureCard[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const slideFrame = useRef(0);

  /** Stops a running slide and gives scroll snapping back to the list. */
  const cancelSlide = useCallback(() => {
    if (slideFrame.current) cancelAnimationFrame(slideFrame.current);
    slideFrame.current = 0;
    listRef.current?.style.removeProperty("scroll-snap-type");
  }, []);

  const scrollToCard = useCallback(
    (index: number, smooth: boolean) => {
      const list = listRef.current;
      const first = list?.children[0] as HTMLElement | undefined;
      const card = list?.children[index] as HTMLElement | undefined;
      if (!list || !first || !card) return;
      // The side padding centres the first card at scroll 0, so card N sits
      // exactly its layout distance from the first card. Absolute, so repeated
      // calls never overshoot. In RTL, scrollLeft runs negative.
      const distance = Math.abs(card.offsetLeft - first.offsetLeft);
      const direction = getComputedStyle(list).direction === "rtl" ? -1 : 1;
      const target = direction * distance;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      cancelSlide();
      if (!smooth || reduceMotion) {
        list.scrollTo({ left: target, behavior: "instant" });
        return;
      }

      // Eased slide driven frame by frame; snapping is paused so it doesn't
      // fight the animation, and restored at the end.
      const from = list.scrollLeft;
      const start = performance.now();
      list.style.scrollSnapType = "none";
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / SLIDE_DURATION_MS);
        list.scrollLeft = from + (target - from) * easeInOutCubic(progress);
        if (progress < 1) {
          slideFrame.current = requestAnimationFrame(step);
        } else {
          slideFrame.current = 0;
          list.style.removeProperty("scroll-snap-type");
        }
      };
      slideFrame.current = requestAnimationFrame(step);
    },
    [cancelSlide],
  );

  useEffect(() => cancelSlide, [cancelSlide]);

  // Track which card is closest to the centre while swiping.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const listBox = list.getBoundingClientRect();
      const centre = listBox.left + listBox.width / 2;
      let closest = 0;
      let distance = Infinity;
      Array.from(list.children).forEach((child, index) => {
        const box = child.getBoundingClientRect();
        const d = Math.abs(box.left + box.width / 2 - centre);
        if (d < distance) {
          distance = d;
          closest = index;
        }
      });
      activeRef.current = closest;
      setActive(closest);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    list.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      list.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Pause button: stops autoplay until the visitor turns it back on.
  const [userPaused, setUserPaused] = useState(false);
  const userPausedRef = useRef(false);
  const toggleAutoplay = () => {
    userPausedRef.current = !userPausedRef.current;
    setUserPaused(userPausedRef.current);
    if (userPausedRef.current) cancelSlide();
  };

  // Mobile autoplay: starts on the first (right-hand) card and moves on every
  // few seconds, looping. It runs only while the carousel is on screen and the
  // tab is visible, never with reduced motion. Touching, swiping, scrolling or
  // focusing the cards pauses it; it resumes RESUME_AFTER_MS after the last
  // interaction (and only once focus has left the cards).
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const mobile = window.matchMedia("(width < 48rem)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    const root = list.parentElement ?? list;
    let inView = false;
    let paused = false;
    let timer = 0;
    let resumeTimer = 0;

    const tick = () => {
      if (userPausedRef.current || paused || !inView || document.hidden || !mobile.matches) return;
      scrollToCard((activeRef.current + 1) % cards.length, true);
    };
    const start = () => {
      window.clearInterval(timer);
      timer = window.setInterval(tick, AUTOPLAY_INTERVAL_MS);
    };
    const scheduleResume = () => {
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        if (root.contains(document.activeElement)) return; // still focused: wait for focusout
        paused = false;
        if (inView) start(); // next move a full interval from now
      }, RESUME_AFTER_MS);
    };
    const pause = (event: Event) => {
      paused = true;
      window.clearInterval(timer);
      // Let the visitor's swipe win over a slide that is still running.
      if (event.type !== "focusin") cancelSlide();
      scheduleResume();
    };
    const onFocusOut = (event: FocusEvent) => {
      if (!root.contains(event.relatedTarget as Node | null)) scheduleResume();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && !paused) start();
        else if (!inView) window.clearInterval(timer);
      },
      { threshold: 0.5 },
    );
    observer.observe(list);

    const userEvents = ["pointerdown", "touchstart", "wheel", "keydown", "focusin"] as const;
    userEvents.forEach((type) => root.addEventListener(type, pause, { passive: true }));
    root.addEventListener("focusout", onFocusOut);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(resumeTimer);
      observer.disconnect();
      userEvents.forEach((type) => root.removeEventListener(type, pause));
      root.removeEventListener("focusout", onFocusOut);
    };
  }, [cards.length, scrollToCard, cancelSlide]);

  return (
    <div className="flex flex-col items-center gap-xl lg:gap-0">
      <ul
        ref={listRef}
        aria-label={heroA11y.carouselLabel}
        className={
          // Mobile: swipe carousel.
          "flex w-full snap-x snap-mandatory items-stretch gap-md overflow-x-auto overscroll-x-contain px-[calc(50%-122.5px)] py-lg -my-lg [scrollbar-width:none] [&::-webkit-scrollbar]:hidden " +
          // Tablet: two cards, then the third centred below.
          "md:my-0 md:w-[calc(600px+var(--spacing-xl))] md:snap-none md:flex-wrap md:justify-center md:gap-xl md:overflow-visible md:p-0 " +
          // Desktop: one fanned row.
          "lg:w-auto lg:flex-nowrap lg:items-start lg:pt-md lg:pb-[38px]"
        }
      >
        {cards.map((card, index) => {
          const position = index < active ? "before" : index > active ? "after" : "active";
          return (
            <li
              key={card.title}
              data-position={position}
              className={
                "group/card w-[245px] shrink-0 snap-center transition-[rotate] duration-700 ease-in-out motion-reduce:transition-none " +
                "max-md:data-[position=after]:-rotate-[4deg] max-md:data-[position=before]:rotate-[4deg] " +
                "md:w-[300px] " +
                // 300px as in Figma; narrower between 1024px and ~1250px so the fan never clips.
                "lg:w-[clamp(260px,calc((100vw-2*var(--layout-margin)-140px)/3),300px)] " +
                fan[index % fan.length].item
              }
            >
              <div data-reveal="" style={revealOrder(index + 1)} className="h-full">
                <Card card={card} hoverShadow={fan[index % fan.length].hover} />
              </div>
            </li>
          );
        })}
      </ul>

      {/* Carousel position, centred, and the (hidden) autoplay pause (mobile only). */}
      <div className="flex items-center justify-center gap-sm self-center md:hidden">
        <div className="flex">
        {cards.map((card, index) => (
          <button
            key={card.title}
            type="button"
            aria-label={heroA11y.slideLabel(index + 1, cards.length)}
            aria-current={index === active ? "true" : undefined}
            onClick={() => scrollToCard(index, true)}
            className="group/dot grid size-5 place-items-center rounded-full focus-visible:outline-none"
          >
            <span
              className={
                "size-3 rounded-full transition-colors duration-200 ease-out group-focus-visible/dot:shadow-[0_0_0_2px_var(--navy-300)] " +
                (index === active ? "bg-white" : "bg-navy-600")
              }
            />
          </button>
        ))}
        </div>
        {showAutoplayToggle && (
          <AutoplayToggle
            tone="dark"
            paused={userPaused}
            onToggle={toggleAutoplay}
            pauseLabel={heroA11y.pauseAutoplay}
            playLabel={heroA11y.playAutoplay}
          />
        )}
      </div>
    </div>
  );
}

function Card({ card, hoverShadow }: { card: FeatureCard; hoverShadow: string }) {
  const Illustration = illustrations[card.icon];
  return (
    <article
      className={
        "flex h-full flex-col items-center gap-sm rounded-2xl bg-navy-800 px-xs pt-sm pb-xs " +
        "transition-[translate,box-shadow] duration-200 ease-out motion-reduce:transition-none " +
        // Figma uses 28px / 22px radii on the desktop cards (no token for these sizes).
        "lg:gap-2.5 lg:rounded-[28px] lg:group-hover/card:-translate-y-xs " +
        hoverShadow
      }
    >
      <p className="type-body-sm-medium text-text-inverse lg:type-body-md-medium">{card.eyebrow}</p>
      <div className="flex w-full flex-1 flex-col items-center gap-xs rounded-xl bg-white p-md pt-[28px] text-center lg:gap-sm lg:rounded-[22px] lg:px-lg lg:pt-[28px] lg:pb-2xl">
        <Illustration className="h-10 w-auto text-navy-600 lg:h-[76px]" />
        <h3 className="type-display-xs-bold text-text-primary lg:mt-md">{card.title}</h3>
        <p className="type-body-sm-regular text-text-secondary lg:type-body-md-regular">{card.description}</p>
      </div>
    </article>
  );
}
