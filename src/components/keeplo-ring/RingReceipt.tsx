import type { CSSProperties } from "react";
import type { RingReceipt as Receipt } from "@/content/keeplo-ring";

/*
 * Receipt of "قارن بنفسك" (Figma "Receipt: pager" / "Receipt: Keeplo Ring"):
 * a 430px paper slip with a header, dashed dividers, five rows, the total, a
 * barcode and a torn (zigzag) bottom edge. Drawn at the desktop size; the
 * section scales the whole slip down on small screens, as in the mobile frame,
 * so its text uses fixed sizes (Figma desktop), not the responsive type tokens.
 *
 * - pager: the old way, grey paper (90% opacity), muted text, the crossed-out pager.
 * - ring: Keeplo Ring, light paper with a navy outline and the Ring phone icon.
 */

const looks = {
  pager: {
    paper: "bg-ring-surface-card border border-border-default",
    edgeFill: "var(--ring-surface-card)",
    edgeStroke: "var(--border-default)",
    edgeWidth: 1,
    title: "text-text-secondary",
    item: "font-normal text-text-secondary",
    value: "text-text-tertiary",
    total: "text-text-secondary",
    totalValue: "text-text-secondary",
    barcode: "var(--navy-200)",
  },
  ring: {
    paper: "bg-grey-50 border-[1.5px] border-b-0 border-navy-800",
    edgeFill: "var(--grey-50)",
    edgeStroke: "var(--navy-800)",
    edgeWidth: 1.5,
    title: "text-brand-secondary",
    item: "font-medium text-text-primary",
    value: "text-text-primary",
    total: "text-text-primary",
    totalValue: "text-brand-secondary",
    barcode: "var(--navy-800)",
  },
} as const;

/* Torn edge: a 7px zigzag, 12px deep, along the 430px bottom of the paper. */
const TEETH = Math.round(430 / 7);
const zigzag = Array.from({ length: TEETH }, (_, i) => `L${430 - 7 * i - 7 / 2} 14 L${430 - 7 * (i + 1)} 2`).join(" ");
const EDGE_FILL = `M0 0 H430 V2 ${zigzag} Z`;
const EDGE_STROKE = `M430 0 V2 ${zigzag} V0`;

/* Barcode (Figma "Barcode"): bars 2, 3, 1 and 4px wide, every 8px, 34px tall. */
function barcode(color: string): CSSProperties {
  return {
    backgroundImage: `linear-gradient(to right, ${color} 0 2px, transparent 2px 8px, ${color} 8px 11px, transparent 11px 16px, ${color} 16px 17px, transparent 17px 24px, ${color} 24px 28px, transparent 28px 32px)`,
    backgroundSize: "32px 100%",
  };
}

function Divider() {
  // 1.5px navy-200 dashes, 5px on / 5px off.
  return (
    <span
      aria-hidden="true"
      className="block h-[1.5px] w-full bg-[linear-gradient(to_left,var(--navy-200)_0_5px,transparent_5px_10px)] bg-size-[10px_100%]"
    />
  );
}

/** Ring phone icon of the Keeplo Ring receipt (52×52). */
function RingPhoneIcon() {
  const stroke = { fill: "none", stroke: "var(--navy-800)", strokeLinecap: "round" } as const;
  return (
    <svg viewBox="0 0 52 52" aria-hidden="true" focusable="false" className="size-[52px] shrink-0">
      <rect x={14} y={3} width={24} height={46} rx={7} fill="var(--grey-50)" stroke="var(--navy-800)" strokeWidth={2.5} />
      <rect x={21} y={7} width={10} height={3} rx={1.5} fill="var(--navy-800)" />
      <path
        {...stroke}
        strokeWidth={2.5}
        d="M31.4685 21.116C30.6633 19.8177 29.4324 18.8391 27.986 18.3473C26.5396 17.8555 24.9674 17.8809 23.5376 18.4193C22.1079 18.9577 20.9094 19.9756 20.1466 21.2993C19.3839 22.623 19.1042 24.1704 19.3554 25.6773C19.6065 27.1843 20.373 28.5573 21.5238 29.5621C22.6746 30.5668 24.1385 31.141 25.6655 31.1866C27.1926 31.2322 28.6881 30.7464 29.8968 29.812C31.1055 28.8777 31.9525 27.5528 32.2931 26.0635"
      />
      <circle cx={33.05} cy={20.69} r={2} fill="var(--navy-800)" />
      <path {...stroke} strokeWidth={2} d="M6 18C3.33 23.33 3.33 28.67 6 34M46 18C48.67 23.33 48.67 28.67 46 34" />
    </svg>
  );
}

/** Small crossed-out pager of the old-way receipt (Figma "Pager icon", 56×56). */
function CrossedPagerIcon() {
  return (
    <svg viewBox="8 0 57 56" aria-hidden="true" focusable="false" className="size-14 shrink-0" overflow="visible">
      <circle cx={36.4} cy={28} r={27.65} fill="var(--ring-device-body)" stroke="var(--ring-device-rim)" strokeWidth={0.7} />
      <circle cx={36.4} cy={28} r={22.4} fill="var(--ring-device-bezel)" />
      <path
        d="M53.66 42.28a22.4 22.4 0 0 1-34.52 0l1.73-1.43a20.16 20.16 0 0 0 31.07 0z"
        fill="var(--brand-secondary)"
      />
      <circle cx={36.4} cy={28} r={18.2} fill="var(--ring-device-face)" />
      <circle cx={17.15} cy={28} r={1.05} fill="var(--brand-secondary)" />
      <circle cx={55.65} cy={28} r={1.05} fill="var(--ring-device-lamp-off)" />
      <text
        x={36.4}
        y={31.5}
        textAnchor="middle"
        fill="var(--white)"
        className="font-(family-name:--font-stack-body) text-[14px] font-semibold"
      >
        12
      </text>
      {/* Stamped on suddenly once the receipt has revealed (src/styles/keeplo-ring.css). */}
      <path
        className="ring-stamp"
        d="M8.4 0 64.4 56M64.4 0 8.4 56"
        fill="none"
        stroke="var(--status-error)"
        strokeWidth={3}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RingReceipt({ receipt, variant }: { receipt: Receipt; variant: keyof typeof looks }) {
  const look = looks[variant];

  return (
    <div className={`w-[430px] ${variant === "pager" ? "opacity-90" : ""}`}>
      <div className={`flex flex-col gap-sm rounded-t-xl px-2xl pt-2xl pb-xl ${look.paper}`}>
        {/* Header: icon at the start (right), title beside it. */}
        <div className="flex items-center gap-sm">
          {variant === "ring" ? <RingPhoneIcon /> : <CrossedPagerIcon />}
          <h3
            dir={variant === "ring" ? "ltr" : undefined}
            className={`font-(family-name:--font-stack-display) text-[1.75rem] leading-10 font-bold ${look.title}`}
          >
            {receipt.title}
          </h3>
        </div>

        <Divider />

        <dl className="flex flex-col gap-sm">
          {receipt.rows.map((row) => (
            <div key={row.item} className="flex items-center justify-between gap-md">
              <dt className={`text-[1.125rem] leading-[1.875rem] ${look.item}`}>{row.item}</dt>
              <dd className={`text-[1rem] leading-7 font-semibold ${look.value}`}>
                {row.value}
              </dd>
            </div>
          ))}
        </dl>

        <Divider />

        <p className="flex items-center justify-between gap-md">
          <span className={`text-[1.125rem] leading-[1.875rem] font-bold ${look.total}`}>{receipt.totalLabel}</span>
          <span className={`text-[1.25rem] leading-8 font-bold ${look.totalValue}`}>
            {receipt.totalValue}
          </span>
        </p>

        <span aria-hidden="true" style={barcode(look.barcode)} className="block h-[34px] w-full" />

        {receipt.footerNote && <p className="text-center text-[0.75rem] leading-5 font-medium text-text-tertiary">{receipt.footerNote}</p>}
      </div>

      {/* Torn bottom edge. */}
      <svg viewBox="0 0 430 14" aria-hidden="true" focusable="false" className="-mt-px block h-[14px] w-full" overflow="visible">
        <path d={EDGE_FILL} fill={look.edgeFill} />
        <path d={EDGE_STROKE} fill="none" stroke={look.edgeStroke} strokeWidth={look.edgeWidth} strokeLinejoin="round" />
      </svg>
    </div>
  );
}
