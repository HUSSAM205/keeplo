import type { CSSProperties } from "react";

/*
 * Eyebrow label with a leading dot (Figma "Eyebrow" on the About page):
 * Body/md/SemiBold, 8px dot, 8px gap.
 * - brand: coral text and dot, on white sections.
 * - inverse: navy-100 text and a gold dot, on navy sections.
 */

const tones = {
  brand: { text: "text-text-brand", dot: "bg-text-brand" },
  inverse: { text: "text-text-inverse-secondary", dot: "bg-brand-tertiary" },
} as const;

export function Eyebrow({
  tone = "brand",
  className = "",
  style,
  children,
}: {
  tone?: keyof typeof tones;
  className?: string;
  /** Reveal order inside a <RevealGroup>, e.g. revealOrder(0). The eyebrow is always a reveal item. */
  style?: CSSProperties;
  children: string;
}) {
  const t = tones[tone];
  return (
    <p data-reveal="" style={style} className={`flex items-center gap-xs type-body-md-semibold ${t.text} ${className}`}>
      <span aria-hidden="true" className={`size-xs shrink-0 rounded-full ${t.dot}`} />
      {children}
    </p>
  );
}
