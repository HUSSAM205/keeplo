import type { CSSProperties } from "react";

/**
 * The display font's stylistic alternates (Figma "SALT"): the long letter
 * tails used on some headings. Pass as `style`, or spread into one.
 */
export const stylisticAlternates: CSSProperties = { fontFeatureSettings: '"salt"' };
