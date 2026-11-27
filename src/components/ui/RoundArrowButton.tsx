import { ArrowLeftIcon } from "./icons";

/*
 * Round previous/next button (Figma carousel and question-deck controls).
 * In RTL, "next" points left and "previous" points right.
 * Enabled: navy border and arrow. Disabled: grey border and arrow.
 * Sizes: "lg" 48px with a 1.5px border (Products carousel), "md" 44px with a
 * 1px border (question deck).
 */
export function RoundArrowButton({
  direction,
  label,
  disabled = false,
  onClick,
  size = "lg",
}: {
  direction: "next" | "previous";
  label: string;
  disabled?: boolean;
  onClick: () => void;
  size?: "md" | "lg";
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={
        "grid shrink-0 place-items-center rounded-full bg-surface-primary transition-[border-color,color] duration-200 ease-out " +
        "focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)] " +
        "enabled:border-brand-primary enabled:text-text-primary enabled:hover:scale-[1.04] enabled:active:scale-[0.98] " +
        "disabled:cursor-not-allowed disabled:border-border-default disabled:text-text-disabled " +
        (size === "lg" ? "size-12 border-[1.5px]" : "size-11 border")
      }
    >
      <ArrowLeftIcon className={`size-4.5 ${direction === "previous" ? "rotate-180" : ""}`} />
    </button>
  );
}
