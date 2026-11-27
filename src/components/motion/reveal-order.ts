import type { CSSProperties } from "react";

/** Inline style that sets an item's place in a <RevealGroup> sequence (100ms apart). */
export function revealOrder(order: number) {
  return { "--reveal-order": order } as CSSProperties;
}
