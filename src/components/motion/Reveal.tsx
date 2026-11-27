"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef, type ElementType } from "react";

/*
 * Scroll reveal: items fade in and rise ~24px,
 * 420ms ease-out, 100ms apart, once, when about a third of the group is in view.
 *
 * <RevealGroup> observes itself; mark each child to animate with
 * `data-reveal` and its position with `style={revealOrder(n)}`
 * (eyebrow/heading first, then text, cards, actions); revealOrder lives in
 * ./reveal-order so server components can call it.
 *
 * Content stays visible without JavaScript: items are only hidden when the
 * root layout's inline script has marked <html data-js>, and the styles in
 * src/styles/motion.css skip the effect for prefers-reduced-motion.
 */

type RevealGroupProps<T extends ElementType> = {
  as?: T;
  /** Share of the group that must be visible before it plays (default ~1/3). */
  threshold?: number;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

export function RevealGroup<T extends ElementType = "div">({
  as,
  threshold = 0.33,
  ...props
}: RevealGroupProps<T>) {
  const Component: ElementType = as ?? "div";
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    // Tells the root layout's failsafe that the app started (see src/app/layout.tsx).
    document.documentElement.dataset.hydrated = "";
    const element = ref.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") {
      element.dataset.revealed = "";
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const shown = entries.some((entry) => {
          if (!entry.isIntersecting) return false;
          // Groups taller than the screen can never be a third visible, so
          // filling a third of the viewport counts too.
          const viewport = entry.rootBounds?.height ?? window.innerHeight;
          return (
            entry.intersectionRatio >= threshold || entry.intersectionRect.height >= viewport * threshold
          );
        });
        if (shown) {
          element.dataset.revealed = "";
          observer.disconnect();
        }
      },
      { threshold: [0, 0.1, 0.2, threshold, 0.5, 0.75, 1] },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return <Component ref={ref} data-reveal-group="" {...props} />;
}
