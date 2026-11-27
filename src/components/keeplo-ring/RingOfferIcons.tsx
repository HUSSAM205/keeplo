import type { CSSProperties, SVGProps } from "react";
import type { RingOfferIcon } from "@/content/keeplo-ring";

/*
 * 72×72 illustrations of the "للمنشأة" tiles (Figma "Ring / Illustration / …"),
 * redrawn from the Figma vectors with tokens. Decorative.
 *
 * Parts marked data-ic move when their tile is hovered (desktop) or reaches
 * the middle of the screen (mobile); each sets its animation in --ring-ic
 * (keyframes in src/styles/keeplo-ring.css). Client request, not in Figma.
 */

type Props = SVGProps<SVGSVGElement>;

const line = {
  fill: "none",
  stroke: "var(--navy-800)",
  strokeWidth: 2.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** Animation for a moving part: keyframes, a delay for staggered parts, and where it scales or turns from. */
function ic(name: string, delay = 0, origin = "center"): CSSProperties {
  return { "--ring-ic": `${name} 600ms var(--ease-out-quad) ${delay}ms both`, transformOrigin: origin } as CSSProperties;
}

/* Board: the three order rows slide in one after another. */
function OrderBoard(props: Props) {
  return (
    <svg viewBox="0 0 72 72" {...props}>
      <rect x={9.25} y={13.25} width={53.5} height={45.5} rx={6.75} {...line} />
      <path d="M9.5 24H62.5" {...line} />
      {[
        { y: 33, end: 54, dot: "var(--brand-secondary)" },
        { y: 42, end: 46, dot: "var(--navy-800)" },
        { y: 51, end: 54, dot: "var(--navy-800)" },
      ].map((row, index) => (
        <g key={row.y} data-ic="" style={ic("ring-ic-slide", index * 90)}>
          <circle cx={19} cy={row.y} r={3} fill={row.dot} />
          <path d={`M28 ${row.y}H${row.end}`} {...line} />
        </g>
      ))}
    </svg>
  );
}

/* No devices: the crossed-out pager fades back, the phone hops. */
function PagerSwap(props: Props) {
  return (
    <svg viewBox="0 0 72 72" {...props}>
      <g data-ic="" style={ic("ring-ic-fade")}>
        <rect x={8} y={16} width={30} height={30} rx={9} fill="var(--grey-200)" stroke="var(--grey-400)" strokeWidth={2} />
        <circle cx={23} cy={33} r={7} fill="none" stroke="var(--grey-400)" strokeWidth={2} />
        <path d="M6 50 40 12" fill="none" stroke="var(--grey-400)" strokeWidth={2.5} strokeLinecap="round" />
      </g>
      <g data-ic="" style={ic("ring-ic-hop", 120)}>
        <rect x={43.25} y={19.25} width={19.5} height={39.5} rx={4.75} {...line} fill="var(--ring-surface-card)" />
        <path d="M48 39c3.33-4 6.67-4 10 0" {...line} strokeWidth={2} />
        <circle cx={53} cy={44} r={2} fill="var(--navy-800)" />
      </g>
    </svg>
  );
}

/* Monthly report: the coral trend line draws itself, then its dot pops. */
function MonthlyReport(props: Props) {
  return (
    <svg viewBox="0 0 72 72" {...props}>
      <rect x={15.25} y={11.25} width={41.5} height={51.5} rx={2.75} {...line} />
      <path d="M26 6v8M46 6v8M14 22h44" {...line} />
      <path
        data-ic=""
        style={ic("ring-ic-draw")}
        pathLength={1}
        strokeDasharray="1 1"
        d="M22 52 30 42l8 4 12-14"
        {...line}
        stroke="var(--brand-secondary)"
      />
      <circle data-ic="" style={ic("ring-ic-pop", 450)} cx={50} cy={32} r={3} fill="var(--brand-secondary)" />
    </svg>
  );
}

/* Ask your numbers: the three bars grow from the bottom, one after another. */
function AskNumbers(props: Props) {
  return (
    <svg viewBox="0 0 72 72" {...props}>
      <rect x={9.25} y={11.25} width={53.5} height={37.5} rx={10.75} {...line} />
      <path d="M22 50 18 62l14-12" {...line} />
      <rect data-ic="" style={ic("ring-ic-grow", 0, "bottom")} x={22} y={34} width={6} height={8} rx={2} fill="var(--navy-800)" />
      <rect data-ic="" style={ic("ring-ic-grow", 100, "bottom")} x={33} y={28} width={6} height={14} rx={2} fill="var(--navy-800)" />
      <rect data-ic="" style={ic("ring-ic-grow", 200, "bottom")} x={44} y={20} width={6} height={22} rx={2} fill="var(--brand-secondary)" />
    </svg>
  );
}

/* Returning customers: the two arrows turn around the customer. */
function Returning(props: Props) {
  return (
    <svg viewBox="0 0 72 72" {...props}>
      <circle cx={36} cy={27} r={5.75} {...line} />
      <path d="M24 48c0-8 24-8 24 0" {...line} />
      <g data-ic="" style={ic("ring-ic-turn")}>
        <path d="M60 30C56 16 42 8 28 12M12 42c4 14 18 22 32 18" {...line} />
        <path d="m62 22-2 8-8-2" {...line} stroke="var(--brand-secondary)" />
      </g>
    </svg>
  );
}

/* Upsell: the steam rises and the "+" pops. */
function Upsell(props: Props) {
  return (
    <svg viewBox="0 0 72 72" {...props}>
      <path d="M14 28h32l-4 30c-.5 3-3 4-6 4H24c-3 0-5.5-1-6-4l-4-30z" {...line} />
      <path d="M46 34c8 0 8 12-2 12" {...line} />
      <path data-ic="" style={ic("ring-ic-steam")} d="M24 18c-2-4 2-6 0-10" {...line} />
      <path data-ic="" style={ic("ring-ic-steam", 120)} d="M34 18c-2-4 2-6 0-10" {...line} />
      <g data-ic="" style={ic("ring-ic-pop", 200)}>
        <circle cx={56} cy={16} r={12} fill="var(--brand-secondary)" />
        <path d="M56 10v12M50 16h12" {...line} stroke="var(--white)" />
      </g>
    </svg>
  );
}

const icons: Record<RingOfferIcon, (props: Props) => React.JSX.Element> = {
  orderBoard: OrderBoard,
  pagerSwap: PagerSwap,
  monthlyReport: MonthlyReport,
  askNumbers: AskNumbers,
  returning: Returning,
  upsell: Upsell,
};

export function RingOfferIllustration({ icon, className = "" }: { icon: RingOfferIcon; className?: string }) {
  const Icon = icons[icon];
  return <Icon aria-hidden="true" focusable="false" overflow="visible" className={className} />;
}
