"use client";

import { useState } from "react";
import { ringVideoLabels, type RingProductVideo } from "@/content/keeplo-ring";

/*
 * Figma "Ring / Video player / Orientation=Portrait": a 9:16 card (grey-200,
 * radius 24) with the duration tag at the top end, and an 84px coral play
 * button inside a 112px dashed coral ring in the middle.
 *
 * Until the video exists, the card shows the Figma placeholders ("[المدة]",
 * "[لقطة من الفيديو]") and the play button does nothing. With a video, the
 * poster shows first; play swaps in the native player (controls, sound).
 */
export function RingVideoCard({ video }: { video: RingProductVideo | null }) {
  const [playing, setPlaying] = useState(false);

  // A little smaller than Figma's 360×640 (client request), and never taller than
  // the room between the navbar and the fixed Ring nav at the bottom, so the
  // whole card is visible: mobile reserves ~200px, desktop (lg) ~240px.
  const card =
    "relative aspect-[9/16] overflow-hidden rounded-2xl bg-border-default " +
    "w-[min(100%,300px,calc((100svh-200px)*9/16))] lg:w-[min(320px,calc((100svh-240px)*9/16))]";

  if (video && playing) {
    return (
      <div className={card}>
        <video
          src={video.src}
          poster={video.poster}
          controls
          autoPlay
          playsInline
          className="size-full bg-black object-contain"
        />
      </div>
    );
  }

  const playButton = (
    <span className="grid size-28 place-items-center rounded-full border-[1.5px] border-dashed border-brand-secondary">
      <span className="grid size-21 place-items-center rounded-full bg-brand-secondary pl-1 transition-colors duration-200 ease-out group-hover:bg-coral-400">
        {/* Play triangle, pointing right as on every player. */}
        <svg viewBox="0 0 22 26" aria-hidden="true" focusable="false" className="h-[26px] w-[22px]">
          <path d="M2 2.5v21l18-10.5z" fill="var(--white)" stroke="var(--white)" strokeWidth={3} strokeLinejoin="round" />
        </svg>
      </span>
    </span>
  );

  return (
    <div className={card}>
      {video ? (
        // eslint-disable-next-line @next/next/no-img-element -- poster of an external clip, decorative
        <img src={video.poster} alt="" className="absolute inset-0 size-full object-cover" />
      ) : (
        <span className="absolute inset-x-0 top-[65.6%] text-center type-body-sm-medium text-text-disabled">
          {ringVideoLabels.posterPlaceholder}
        </span>
      )}

      {/* Duration tag, at the top end (left in RTL). */}
      <span className="absolute end-xl top-xl rounded-full bg-navy-800 px-sm py-2xs text-[0.75rem] leading-5 font-medium text-text-inverse">
        {video ? video.duration : ringVideoLabels.durationPlaceholder}
      </span>

      <div className="absolute inset-0 grid place-items-center">
        {video ? (
          <button
            type="button"
            aria-label={ringVideoLabels.play}
            onClick={() => setPlaying(true)}
            className="group rounded-full focus-visible:outline-none focus-visible:shadow-[0_0_0_4px_var(--coral-200)]"
          >
            {playButton}
          </button>
        ) : (
          <span role="img" aria-label={ringVideoLabels.comingSoon}>
            {playButton}
          </span>
        )}
      </div>
    </div>
  );
}
