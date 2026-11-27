import type { CSSProperties } from "react";

/*
 * Background of the inner-page heroes (Figma About "section-2" 195:9171 and
 * Our Solutions "01 Hero" 238:3423 / 238:9697): a navy gradient band whose
 * bottom edge is cut by a wide ellipse, with a faint infinity watermark on
 * the left.
 *
 * Place it first inside a `relative isolate overflow-clip @container` section.
 *
 * The curve is a mask on the background (and the watermark inside it), so
 * the page grid below shows through the cut-out. Sizes are in cqw (section width), from the Figma
 * ellipses: mobile 1040×386 centred 153px below the section bottom (390px
 * frame), desktop 2898×1076 centred 466px below it (1440px frame).
 */

/* Ellipse radii and centre (below the section bottom), in cqw. */
const curves = {
  mobile: { rx: 133.33, ry: 49.49, below: 39.23 },
  desktop: { rx: 100.63, ry: 37.36, below: 32.36 },
};

/** Masks out the ellipse. The ~1.5px soft edge keeps the curve smooth; a hard stop renders jagged. */
function curveMask({ rx, ry, below }: (typeof curves)["mobile"]): CSSProperties {
  const mask = `radial-gradient(${rx}cqw ${ry}cqw at 50% calc(100% + ${below}cqw), transparent calc(100% - 1.5px), #000 100%)`;
  return { maskImage: mask, WebkitMaskImage: mask };
}

function Watermark({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 640 319" className={`pointer-events-none absolute ${className}`}>
      <path
        fill="var(--navy-700)"
        d="M291.8 68.55 279.15 54.16C254.64 26.28 221.17 7.82 184.51 1.99 147.85-3.85 110.31 3.28 78.35 22.17 46.39 41.06 22.01 70.51 9.43 105.45-3.14 140.38-3.14 178.62 9.43 213.55 22.01 248.49 46.39 277.94 78.35 296.83 110.31 315.72 147.85 322.86 184.51 317.02 221.17 311.18 254.64 292.72 279.15 264.84L419.22 105.53C431.79 91.24 448.94 81.79 467.72 78.79 486.5 75.8 505.74 79.46 522.11 89.14 538.49 98.81 550.97 113.91 557.42 131.8 563.87 149.7 563.87 169.29 557.42 187.2 550.97 205.1 538.49 220.19 522.11 229.86 505.74 239.54 486.5 243.2 467.72 240.21 448.94 237.21 431.79 227.76 419.22 213.47L406.57 199.08C400.82 192.54 390.85 191.9 384.31 197.66L349.62 228.18C343.08 233.94 342.44 243.91 348.2 250.45L360.85 264.84C385.36 292.72 418.83 311.18 455.49 317.02 492.15 322.86 529.7 315.72 561.66 296.83 593.62 277.94 617.99 248.49 630.56 213.55 643.14 178.62 643.14 140.38 630.56 105.45 617.99 70.51 593.62 41.06 561.66 22.17 529.7 3.28 492.15-3.85 455.49 1.99 418.83 7.82 385.36 26.28 360.85 54.16L220.78 213.47C208.22 227.76 191.07 237.21 172.28 240.21 153.5 243.2 134.26 239.54 117.89 229.86 101.51 220.19 89.03 205.1 82.58 187.2 76.14 169.29 76.14 149.7 82.58 131.8 89.03 113.91 101.51 98.81 117.89 89.14 134.26 79.46 153.5 75.8 172.28 78.79 191.07 81.79 208.22 91.24 220.78 105.53L233.43 119.92C239.18 126.46 249.15 127.1 255.69 121.34L290.38 90.82C296.92 85.06 297.56 75.09 291.8 68.55Z"
      />
      <rect x="79" y="127" width="167" height="67" rx="33.5" fill="var(--navy-600)" />
      <rect x="394" y="127" width="167" height="67" rx="33.5" fill="var(--navy-600)" />
    </svg>
  );
}

export function HeroBand({
  watermarkClassName,
}: {
  /** Position, width, opacity and visibility of the watermark (they differ per page in Figma). */
  watermarkClassName: string;
}) {
  // Navy gradient (brand/primary → navy/700, top to bottom) with the curved cut-out. The
  // watermark sits inside the masked layer, so the curve clips it too.
  const layer = "absolute inset-0 -z-10 overflow-hidden bg-linear-to-b from-brand-primary to-navy-700";
  return (
    <>
      <div aria-hidden="true" style={curveMask(curves.mobile)} className={`${layer} md:hidden`}>
        <Watermark className={watermarkClassName} />
      </div>
      <div aria-hidden="true" style={curveMask(curves.desktop)} className={`${layer} hidden md:block`}>
        <Watermark className={watermarkClassName} />
      </div>
    </>
  );
}
