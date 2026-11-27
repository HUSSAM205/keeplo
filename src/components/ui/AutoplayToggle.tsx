/*
 * Small pause / play button for content that moves on its own (hero feature
 * cards on mobile, the question deck). Not in Figma: added so visitors can
 * stop the automatic movement (WCAG 2.2.2 "Pause, Stop, Hide").
 * 32px round button; "light" sits on white sections, "dark" on navy.
 * Hidden with reduced motion, where nothing autoplays.
 */
const tones = {
  light: "border-brand-primary bg-surface-primary text-text-primary",
  dark: "border-navy-600 bg-transparent text-white",
} as const;

export function AutoplayToggle({
  paused,
  onToggle,
  pauseLabel,
  playLabel,
  tone = "light",
  className = "",
}: {
  paused: boolean;
  onToggle: () => void;
  /** Accessible name while playing, e.g. "إيقاف الحركة التلقائية". */
  pauseLabel: string;
  /** Accessible name while paused, e.g. "تشغيل الحركة التلقائية". */
  playLabel: string;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={paused ? playLabel : pauseLabel}
      onClick={onToggle}
      className={
        "grid size-8 shrink-0 place-items-center rounded-full border transition-[border-color,color] duration-200 ease-out " +
        "hover:scale-[1.04] active:scale-[0.98] motion-reduce:hidden " +
        "focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)] " +
        `${tones[tone]} ${className}`
      }
    >
      <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true" focusable="false">
        {paused ? (
          <path d="M3 1.5v9l7.5-4.5z" fill="currentColor" />
        ) : (
          <path d="M3.5 2v8M8.5 2v8" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
        )}
      </svg>
    </button>
  );
}
