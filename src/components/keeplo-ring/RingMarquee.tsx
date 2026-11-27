"use client";

import { useState } from "react";
import { ringA11y } from "@/content/keeplo-ring";
import { AutoplayToggle } from "@/components/ui/AutoplayToggle";

/*
 * Scrolling band closing "قارن بنفسك" (Figma "01b Hero marquee (scrolls)"):
 * gold-300 with 2px coral lines top and bottom, the phrases in Display/sm/Bold
 * separated by 2×28px coral bars. The phrases run once for screen readers;
 * the moving copies are decorative.
 *
 * Motion (no Figma spec beyond "scrolls"): a steady loop moving left to right,
 * the way Arabic text enters. It pauses on hover and with the pause button
 * (WCAG 2.2.2, as the other autoplaying parts of the site), and stands still
 * for reduced motion. See .ring-marquee in src/styles/keeplo-ring.css.
 */

function Phrases({ phrases }: { phrases: string[] }) {
  return (
    <>
      {phrases.map((phrase) => (
        <span key={phrase} className="flex shrink-0 items-center gap-xl">
          <span className="type-display-sm-bold whitespace-nowrap text-text-primary">{phrase}</span>
          <span aria-hidden="true" className="h-7 w-0.5 bg-brand-secondary" />
        </span>
      ))}
    </>
  );
}

export function RingMarquee({ phrases }: { phrases: string[] }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className="relative flex h-[88px] items-center overflow-hidden border-y-2 border-brand-secondary bg-gold-300">
      <ul className="sr-only">
        {phrases.map((phrase) => (
          <li key={phrase}>{phrase}</li>
        ))}
      </ul>

      {/* Two identical halves; moving by half the track loops seamlessly. */}
      <div aria-hidden="true" data-paused={paused || undefined} className="ring-marquee flex w-max shrink-0 gap-xl">
        <span className="flex shrink-0 gap-xl">
          <Phrases phrases={phrases} />
        </span>
        <span className="flex shrink-0 gap-xl">
          <Phrases phrases={phrases} />
        </span>
      </div>

      <AutoplayToggle
        paused={paused}
        onToggle={() => setPaused((value) => !value)}
        pauseLabel={ringA11y.pauseMarquee}
        playLabel={ringA11y.playMarquee}
        className="absolute end-md top-1/2 -translate-y-1/2"
      />
    </div>
  );
}
