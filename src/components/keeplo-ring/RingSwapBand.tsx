import { RingLogo } from "./RingLogo";

/*
 * Yellow band closing the hero (Figma "Frame 60"): "Keeplo Ring بدّلها ↓",
 * full width, with the hand-drawn edges styled in src/styles/keeplo-ring.css.
 * Sizes: desktop 80px tall (+3px of edge each side), mobile 62px.
 */
export function RingSwapBand({ label, className = "" }: { label: string; className?: string }) {
  return (
    <p
      className={`ring-swap-band flex h-[68px] w-full items-center justify-center gap-xs px-md text-text-primary md:h-[86px] md:gap-sm md:px-xl ${className}`}
    >
      <RingLogo
        markTone="inherit"
        className="gap-[4.7px] md:gap-xs"
        markClassName="size-[22px] md:size-[34px]"
        textClassName="text-[1.25rem] leading-[1.75rem] md:leading-[1.875rem]"
      />
      <span className="flex items-center gap-xs">
        <span className="font-(family-name:--font-stack-display) text-[1.25rem] leading-[1.875rem] font-medium md:text-[1.75rem] md:leading-[2.5rem]">
          {label}
        </span>
        <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false" className="size-6 md:size-10">
          <path
            d="M31.5 20 20 31.5 8.5 20M20 8.5v23"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </span>
    </p>
  );
}
