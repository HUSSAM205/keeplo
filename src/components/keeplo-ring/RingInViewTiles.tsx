"use client";

import { useEffect, useRef, type ReactNode } from "react";

/*
 * Plays the tile illustrations on scroll where there is no hover (below lg,
 * or touch screens): a tile gets data-animate while it is in the middle of
 * the screen, so its icon animates when the card reaches that point, and
 * again the next time it comes back. On desktop with a mouse the icons play
 * on hover instead (src/styles/keeplo-ring.css), so nothing is observed.
 */
export function RingInViewTiles({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(min-width: 64rem) and (hover: hover)").matches) return;

    const tiles = root.querySelectorAll<HTMLElement>(".ring-offer-tile");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const tile = entry.target as HTMLElement;
          if (entry.isIntersecting) tile.dataset.animate = "";
          else delete tile.dataset.animate;
        }
      },
      // The middle 40% of the screen.
      { rootMargin: "-30% 0px -30% 0px" },
    );
    tiles.forEach((tile) => observer.observe(tile));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
