/*
 * Background shapes of the CTA card (Figma "Reveal / CTA" Pattern, desktop
 * 1248×595 and mobile 350×388). `left` is a percentage of the card width so
 * the pattern spreads evenly at any width; `top`/`bottom` are pixels from that
 * edge. Design data, not editable copy.
 */

export type CtaShapeKind = "mark" | "pill" | "ring" | "dot";
export type CtaShapeTone = "tonal" | "accent" | "gold";
export type CtaShape = {
  kind: CtaShapeKind;
  left: number;
  top?: number;
  bottom?: number;
  tone: CtaShapeTone;
};

/** Desktop (lg and up): 40 shapes around the edges. */
export const ctaShapesDesktop: CtaShape[] = [
  { kind: "mark", left: 2.24, top: 38, tone: "tonal" },
  { kind: "pill", left: 10.9, top: 42, tone: "tonal" },
  { kind: "ring", left: 19.55, top: 34, tone: "tonal" },
  { kind: "dot", left: 28.69, top: 44, tone: "gold" },
  { kind: "mark", left: 35.58, top: 38, tone: "tonal" },
  { kind: "pill", left: 44.23, top: 42, tone: "accent" },
  { kind: "ring", left: 52.88, top: 34, tone: "tonal" },
  { kind: "dot", left: 62.02, top: 44, tone: "tonal" },
  { kind: "mark", left: 68.91, top: 38, tone: "tonal" },
  { kind: "pill", left: 77.56, top: 42, tone: "tonal" },
  { kind: "ring", left: 86.22, top: 34, tone: "tonal" },
  { kind: "dot", left: 95.35, top: 44, tone: "tonal" },
  { kind: "pill", left: 2.56, top: 141, tone: "tonal" },
  { kind: "ring", left: 11.22, top: 133, tone: "tonal" },
  { kind: "dot", left: 87.02, top: 143, tone: "gold" },
  { kind: "mark", left: 93.91, top: 137, tone: "tonal" },
  { kind: "ring", left: 2.88, top: 232, tone: "tonal" },
  { kind: "dot", left: 12.02, top: 242, tone: "tonal" },
  { kind: "mark", left: 85.58, top: 236, tone: "tonal" },
  { kind: "pill", left: 94.23, top: 240, tone: "accent" },
  { kind: "dot", left: 3.69, top: 341, tone: "gold" },
  { kind: "mark", left: 10.58, top: 335, tone: "tonal" },
  { kind: "pill", left: 85.9, top: 339, tone: "tonal" },
  { kind: "ring", left: 94.55, top: 331, tone: "tonal" },
  { kind: "mark", left: 2.24, top: 434, tone: "tonal" },
  { kind: "pill", left: 10.9, top: 438, tone: "accent" },
  { kind: "ring", left: 86.22, top: 430, tone: "tonal" },
  { kind: "dot", left: 95.35, top: 440, tone: "tonal" },
  { kind: "pill", left: 2.56, bottom: 42, tone: "tonal" },
  { kind: "ring", left: 11.22, bottom: 34, tone: "tonal" },
  { kind: "dot", left: 20.35, bottom: 44, tone: "tonal" },
  { kind: "mark", left: 27.24, bottom: 38, tone: "tonal" },
  { kind: "pill", left: 35.9, bottom: 42, tone: "tonal" },
  { kind: "ring", left: 44.55, bottom: 34, tone: "tonal" },
  { kind: "dot", left: 53.69, bottom: 44, tone: "tonal" },
  { kind: "mark", left: 60.58, bottom: 38, tone: "tonal" },
  { kind: "pill", left: 69.23, bottom: 42, tone: "accent" },
  { kind: "ring", left: 77.88, bottom: 34, tone: "tonal" },
  { kind: "dot", left: 87.02, bottom: 44, tone: "gold" },
  { kind: "mark", left: 93.91, bottom: 38, tone: "tonal" },
];

/** Mobile and tablet: a row of four at the top and four at the bottom. */
export const ctaShapesMobile: CtaShape[] = [
  { kind: "dot", left: 10.86, top: 28, tone: "gold" },
  { kind: "pill", left: 31.71, top: 26, tone: "tonal" },
  { kind: "ring", left: 58.0, top: 18, tone: "tonal" },
  { kind: "mark", left: 80.57, top: 22, tone: "tonal" },
  { kind: "pill", left: 6.86, bottom: 26, tone: "accent" },
  { kind: "ring", left: 32.86, bottom: 18, tone: "tonal" },
  { kind: "dot", left: 60.86, bottom: 28, tone: "gold" },
  { kind: "mark", left: 80.57, bottom: 22, tone: "tonal" },
];
