import { ringProductName } from "@/content/keeplo-ring";

/*
 * "Keeplo Ring" wordmark in the display font (Figma "Ring / Logo", shown
 * without the ring mark at the client's request). Sizes differ per placement,
 * so the caller sets the size; the colour comes from the parent. The Latin
 * letters keep the display face (--font-stack-display-pure).
 */
export function RingLogo({
  className = "",
  textClassName = "",
}: {
  /** Text colour. */
  className?: string;
  /** Font size and line height of the wordmark. */
  textClassName?: string;
}) {
  return (
    <span dir="ltr" className={`inline-flex items-center ${className}`}>
      <span className={`font-(family-name:--font-stack-display-pure) font-bold whitespace-nowrap ${textClassName}`}>
        {ringProductName}
      </span>
    </span>
  );
}
