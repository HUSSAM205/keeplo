/*
 * Faint grid behind the white Homepage sections (Figma "Background" frames):
 * 1px lines in pattern/grid-line, 40px cells on mobile, 80px from tablet up.
 * Place inside a positioned (relative) section.
 */
export function GridBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--pattern-grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--pattern-grid-line)_1px,transparent_1px)] bg-size-[40px_40px] md:bg-size-[80px_80px]"
    />
  );
}
