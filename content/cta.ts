/**
 * Shape of the closing call to action shared by most pages (Figma component
 * "Reveal / CTA"; rendered by src/components/sections/Cta.tsx). Each page
 * keeps its own copy in its content file.
 */
import type { NavLink } from "./navigation";

export type CtaContent = {
  /**
   * Heading lines. They run on one line from tablet up; on mobile each entry
   * starts a new line (Figma mobile line breaks). Use one entry for no break.
   */
  heading: string[];
  description: string;
  /** "Special" coral button. */
  primaryAction: NavLink;
  /** Outlined button. */
  secondaryAction: NavLink;
};
