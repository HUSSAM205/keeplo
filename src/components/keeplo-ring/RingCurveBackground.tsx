import type { CSSProperties } from "react";

/*
 * Navy background whose bottom edge is cut by a wide ellipse (Figma "Section
 * background" with "Curve cutout": mobile 1040×386, desktop 2898×1076, the
 * same curve as the inner-page hero band). Used by the product video and
 * "كيف تبدأ" sections. Place it first inside a `relative isolate @container` section.
 */

/* Ellipse cut-out, in cqw (section width), centred below the section bottom. */
function curveMask(rx: number, ry: number, below: number): CSSProperties {
  const mask = `radial-gradient(${rx}cqw ${ry}cqw at 50% calc(100% + ${below}cqw), transparent calc(100% - 1.5px), #000 100%)`;
  return { maskImage: mask, WebkitMaskImage: mask };
}

export function RingCurveBackground() {
  const layer = "absolute inset-0 -z-10 bg-surface-brand";
  return (
    <>
      <div aria-hidden="true" style={curveMask(133.33, 49.49, 39.23)} className={`${layer} lg:hidden`} />
      <div aria-hidden="true" style={curveMask(100.63, 37.36, 32.36)} className={`${layer} hidden lg:block`} />
    </>
  );
}
