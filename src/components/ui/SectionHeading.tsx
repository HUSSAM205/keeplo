import type { ReactNode } from "react";
import { revealOrder } from "@/components/motion/reveal-order";

/*
 * Section heading used across the Homepage sections (Figma "Section heading" /
 * "Header"): eyebrow with a dot, a display heading and an optional description.
 * Place it inside a <RevealGroup>; its parts reveal first (order 0 and 1).
 *
 * Heading sizes follow Figma: Display/xl on mobile ("lg" size) or always
 * ("xl" size), Display/lg from tablet up for "lg".
 */

type Tone = "light" | "dark";

const tones: Record<Tone, { eyebrow: string; dot: string; heading: string; description: string }> = {
  // On white sections.
  light: {
    eyebrow: "text-text-brand",
    dot: "bg-text-brand",
    heading: "text-text-primary",
    description: "text-text-secondary",
  },
  // On navy sections.
  dark: {
    eyebrow: "text-text-inverse-secondary",
    dot: "bg-brand-tertiary",
    heading: "text-text-inverse",
    description: "text-text-inverse-secondary",
  },
};

const headingSizes = {
  lg: "type-display-xl-bold md:type-display-lg-bold",
  xl: "type-display-xl-bold",
} as const;

export function SectionHeading({
  id,
  eyebrow,
  heading,
  description,
  tone = "light",
  size = "lg",
  className = "",
}: {
  /** id for the <h2>, referenced by the section's aria-labelledby. */
  id: string;
  eyebrow: string;
  heading: ReactNode;
  description?: string;
  tone?: Tone;
  size?: keyof typeof headingSizes;
  className?: string;
}) {
  const t = tones[tone];
  return (
    <div className={`flex flex-col gap-md ${className}`}>
      <p data-reveal="" style={revealOrder(0)} className={`flex items-center gap-xs type-body-sm-semibold ${t.eyebrow}`}>
        <span aria-hidden="true" className={`size-[7px] rounded-full ${t.dot}`} />
        {eyebrow}
      </p>
      <h2 id={id} data-reveal="" style={revealOrder(0)} className={`${headingSizes[size]} ${t.heading}`}>
        {heading}
      </h2>
      {description && (
        <p data-reveal="" style={revealOrder(1)} className={`type-body-lg-regular ${t.description}`}>
          {description}
        </p>
      )}
    </div>
  );
}
