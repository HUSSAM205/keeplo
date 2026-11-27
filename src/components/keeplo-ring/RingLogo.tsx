import { ringProductName } from "@/content/keeplo-ring";

/*
 * Figma "Ring / Logo": the Ring mark (an open ring with a dot) and the
 * "Keeplo Ring" wordmark in the display font. Sizes differ per placement, so
 * the caller sets the mark size, the wordmark size and the gap. The wordmark
 * keeps the display face for its Latin letters too (--font-stack-display-pure). The mark uses
 * currentColor (coral by default); the wordmark colour comes from the parent.
 */
export function RingMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 34 34" aria-hidden="true" focusable="false" className={`shrink-0 ${className}`}>
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth={4}
        strokeLinecap="round"
        d="M27.3994 9.59967C25.535 7.11803 22.8442 5.38539 19.8135 4.71503C16.7828 4.04466 13.6122 4.48082 10.8751 5.94464C8.13798 7.40846 6.01495 9.80333 4.88988 12.6962C3.76481 15.5891 3.71196 18.7891 4.74088 21.7175C5.7698 24.646 7.81258 27.1097 10.4999 28.6631C13.1871 30.2165 16.3416 30.7571 19.3928 30.1872C22.444 29.6173 25.1905 27.9745 27.1359 25.5558C29.0813 23.137 30.097 20.1021 29.9994 16.9997"
      />
      <circle cx={29.0008} cy={7.4998} r={3.2} fill="currentColor" />
    </svg>
  );
}

export function RingLogo({
  className = "",
  markClassName = "",
  textClassName = "",
  markTone = "coral",
}: {
  /** Gap and text colour. */
  className?: string;
  /** Size of the mark. */
  markClassName?: string;
  /** Font size and line height of the wordmark. */
  textClassName?: string;
  /** Coral mark (default) or the same colour as the wordmark (yellow band). */
  markTone?: "coral" | "inherit";
}) {
  return (
    <span dir="ltr" className={`inline-flex items-center ${className}`}>
      <RingMark className={`${markTone === "coral" ? "text-brand-secondary" : ""} ${markClassName}`} />
      <span className={`font-(family-name:--font-stack-display-pure) font-bold whitespace-nowrap ${textClassName}`}>
        {ringProductName}
      </span>
    </span>
  );
}
