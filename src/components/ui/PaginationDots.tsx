/*
 * Position dots (Figma carousel / question deck "Dots"): the active dot is a
 * navy pill, the others small grey dots, 8px apart. Each dot is a button that
 * jumps to its position. First dot on the right in RTL.
 */
export function PaginationDots({
  count,
  active,
  onSelect,
  label,
  activeWidth = "w-6",
  inactiveColor = "bg-border-strong",
}: {
  count: number;
  active: number;
  onSelect: (index: number) => void;
  /** Accessible name for each dot, e.g. (i, total) => "الموضع 1 من 4". */
  label: (index: number, total: number) => string;
  /** Width class of the active pill (Figma: 24px, 32px on the desktop carousel). */
  activeWidth?: string;
  inactiveColor?: string;
}) {
  return (
    <div className="flex items-center">
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={label(i + 1, count)}
          aria-current={i === active ? "true" : undefined}
          onClick={() => onSelect(i)}
          className="group/dot grid h-6 place-items-center px-1 focus-visible:outline-none"
        >
          <span
            className={
              "block h-2 rounded-full transition-[width,background-color] duration-300 ease-out motion-reduce:transition-none group-focus-visible/dot:shadow-[0_0_0_2px_var(--navy-300)] " +
              (i === active ? `bg-brand-primary ${activeWidth}` : `w-2 ${inactiveColor}`)
            }
          />
        </button>
      ))}
    </div>
  );
}
