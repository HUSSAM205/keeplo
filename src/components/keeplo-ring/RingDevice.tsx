"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ringHowItWorksLabels, stepNumber, type RingHowItWorksTab } from "@/content/keeplo-ring";

/*
 * Device of "كيف يشتغل": the phone (customer) or tablet (business) body from
 * Figma, light grey with an 8px navy edge. The screen UI is NOT recreated:
 * each step shows its own pre-recorded clip (content `video`) or, until one
 * exists, the client's screenshot of that step (content `image`); the open
 * step cross-fades in (250ms, as the Figma screen change). With neither, a
 * clearly marked placeholder shows instead.
 *
 * Sizes are the desktop Figma ones times --device-scale (mobile frame: phone
 * 0.6, tablet 0.72).
 */

const bodies = {
  // Figma "Phone (sticky)" 300 wide, radius 32, with the 92×24 notch. Taller than
  // Figma's 579 (client decision) so the 390×844 screenshots fit uncropped.
  phone: "w-[calc(300px*var(--device-scale))] h-[calc(631px*var(--device-scale))] rounded-[calc(32px*var(--device-scale))]",
  // Figma "Tablet (sticky)" 480×420, radius 24, with a small camera dot.
  tablet: "w-[calc(480px*var(--device-scale))] h-[calc(420px*var(--device-scale))] rounded-[calc(24px*var(--device-scale))]",
};

export function RingDevice({
  tab,
  activeStep,
  visible,
  className = "",
}: {
  tab: RingHowItWorksTab;
  activeStep: number;
  /** False while the other tab's device is shown (it fades out). */
  visible: boolean;
  className?: string;
}) {
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

  // Only the open step's clip plays; the others wait at their start.
  useEffect(() => {
    videos.current.forEach((video, index) => {
      if (!video) return;
      if (visible && index === activeStep) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [activeStep, visible]);

  return (
    <div
      aria-hidden="true"
      className={
        "relative overflow-hidden border-[calc(8px*var(--device-scale))] border-navy-800 bg-ring-surface-card " +
        "transition-opacity duration-250 ease-out motion-reduce:transition-none " +
        `${bodies[tab.device]} ${visible ? "opacity-100" : "opacity-0"} ${className}`
      }
    >
      {tab.steps.map((step, index) => (
        <div
          key={step.title}
          className={
            "absolute inset-0 transition-opacity duration-250 ease-out motion-reduce:transition-none " +
            (index === activeStep ? "opacity-100" : "opacity-0")
          }
        >
          {step.video ? (
            <video
              ref={(element) => {
                videos.current[index] = element;
              }}
              src={step.video.src}
              poster={step.video.poster}
              muted
              loop
              playsInline
              preload={index === 0 ? "auto" : "metadata"}
              className="size-full object-cover"
            />
          ) : step.image ? (
            <Image
              src={step.image}
              alt=""
              fill
              sizes={tab.device === "phone" ? "300px" : "480px"}
              placeholder="blur"
              className="object-cover"
            />
          ) : (
            // Marked placeholder: dashed panel inside the screen (below the phone's notch).
            <div
              className={
                "absolute grid place-items-center rounded-[calc(16px*var(--device-scale))] border-[1.5px] border-dashed border-border-strong bg-surface-secondary p-xs text-center " +
                (tab.device === "phone"
                  ? "inset-x-[calc(12px*var(--device-scale))] top-[calc(52px*var(--device-scale))] bottom-[calc(12px*var(--device-scale))]"
                  : "inset-[calc(20px*var(--device-scale))]")
              }
            >
              <span className="type-body-sm-medium text-text-tertiary">
                {ringHowItWorksLabels.videoPlaceholder(stepNumber(index))}
              </span>
            </div>
          )}
        </div>
      ))}

      {tab.device === "phone" ? (
        <span className="absolute top-[calc(16px*var(--device-scale))] left-1/2 h-[calc(24px*var(--device-scale))] w-[calc(92px*var(--device-scale))] -translate-x-1/2 rounded-full bg-navy-800" />
      ) : (
        <span className="absolute top-[calc(7px*var(--device-scale))] left-1/2 size-[calc(6px*var(--device-scale))] -translate-x-1/2 rounded-full bg-grey-400" />
      )}
    </div>
  );
}
