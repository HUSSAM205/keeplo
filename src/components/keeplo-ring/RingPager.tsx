/*
 * Hero "Old way · pager" (Figma 363:19065): a restaurant pager (component
 * "Ring / Illustration / Pager") on a dashed backdrop, crossed out in red.
 *
 * The pager blinks between its two Figma variants (Glow=1 ↔ Glow=2: every
 * 0.5s, 450ms ease-in-out smart-animate). The blinking layers carry the
 * ring-pager-* classes animated in src/styles/keeplo-ring.css; with reduced
 * motion it stays on Glow=1. The red cross redraws itself on a loop (Figma
 * motion on "Cross / A" and "Cross / B"), starting once the pager has revealed.
 *
 * Drawn on a 200×200 canvas (desktop); the mobile 160px size is the same
 * drawing scaled down, as in Figma. Decorative: the chips beside it carry the text.
 */

const LED_ARC =
  "M153.313 132.795a64 64 0 0 1-98.626 0l4.931-4.079a57.6 57.6 0 0 0 88.764 0z";

/* The "12" on the pager face, outlined in Figma (IBM Plex Sans SemiBold). */
const NUMBER_12 =
  "M102.816 101H83.6956V96.72H91.2956V76.88H90.9756L84.8956 84.08L81.6156 81.32L88.4956 73.08H96.5356V96.72H102.816V101ZM125.84 96.56V101H106.48V96.12L115.24 88.44C116.733 87.16 117.827 85.9867 118.52 84.92C119.213 83.8533 119.56 82.7067 119.56 81.48V80.96C119.56 79.7333 119.16 78.8 118.36 78.16C117.56 77.4933 116.587 77.16 115.44 77.16C114.027 77.16 112.933 77.5733 112.16 78.4C111.413 79.2 110.88 80.1733 110.56 81.32L106 79.56C106.4 78.3067 107.013 77.16 107.84 76.12C108.667 75.08 109.747 74.24 111.08 73.6C112.413 72.9333 114.013 72.6 115.88 72.6C117.853 72.6 119.52 72.96 120.88 73.68C122.267 74.4 123.32 75.3867 124.04 76.64C124.76 77.8667 125.12 79.2933 125.12 80.92C125.12 82.4667 124.8 83.8533 124.16 85.08C123.547 86.3067 122.693 87.4533 121.6 88.52C120.533 89.5867 119.36 90.6533 118.08 91.72L112.2 96.56H125.84Z";

export function RingPager({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" overflow="visible" aria-hidden="true" focusable="false" className={className}>
      <defs>
        <filter id="ring-pager-shadow" x="-20%" y="-20%" width="140%" height="150%" colorInterpolationFilters="sRGB">
          <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#071b50" floodOpacity="0.05" />
        </filter>
        <filter id="ring-pager-blur-led" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter id="ring-pager-blur-lamp" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
      </defs>

      {/* Backdrop: grey-50 disc with a 1.5px dashed grey-200 edge (dash 4, gap 6). */}
      <circle cx={100} cy={100} r={99.25} fill="var(--grey-50)" stroke="var(--grey-200)" strokeWidth={1.5} strokeDasharray="4 6" />

      {/* The pager (164px in Figma, drawn at 160 and scaled), centred on the backdrop. */}
      <g transform="translate(100 100) scale(1.025) translate(-104 -92)">
        <circle cx={104} cy={92} r={79} fill="var(--ring-device-body)" stroke="var(--ring-device-rim)" strokeWidth={2} filter="url(#ring-pager-shadow)" />
        <circle cx={104} cy={92} r={64} fill="var(--ring-device-bezel)" />
        <path className="ring-pager-led-glow" d={LED_ARC} fill="var(--brand-secondary)" filter="url(#ring-pager-blur-led)" />
        <path className="ring-pager-led" d={LED_ARC} fill="var(--brand-secondary)" />
        <circle cx={104} cy={92} r={52} fill="var(--ring-device-face)" />

        <circle cx={49} cy={92} r={3} fill="var(--ring-device-lamp-off)" />
        <circle className="ring-pager-lamp-1-glow" cx={49} cy={92} r={7} fill="var(--brand-secondary)" filter="url(#ring-pager-blur-lamp)" />
        <circle className="ring-pager-lamp-1" cx={49} cy={92} r={3} fill="var(--brand-secondary)" />

        <circle cx={159} cy={92} r={3} fill="var(--ring-device-lamp-off)" />
        <circle className="ring-pager-lamp-2-glow" cx={159} cy={92} r={7} fill="var(--brand-secondary)" filter="url(#ring-pager-blur-lamp)" />
        <circle className="ring-pager-lamp-2" cx={159} cy={92} r={3} fill="var(--brand-secondary)" />

        <path d={NUMBER_12} fill="var(--white)" />
      </g>

      {/* Red cross (error-600), 6px round strokes ("Cross / A" and "Cross / B"),
          drawn on a loop as in the Figma motion (src/styles/keeplo-ring.css). */}
      <g fill="none" stroke="var(--status-error)" strokeWidth={6} strokeLinecap="round">
        <path className="ring-cross-stroke ring-cross-a" d="M12 12 188 188" pathLength={1} strokeDasharray="1 1" />
        <path className="ring-cross-stroke ring-cross-b" d="M188 12 12 188" pathLength={1} strokeDasharray="1 1" />
      </g>
    </svg>
  );
}
