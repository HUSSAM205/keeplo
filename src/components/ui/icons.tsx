import type { SVGProps } from "react";

/*
 * Icons and feature illustrations, redrawn from the Figma vector paths
 * (file "keeplo"). Strokes use currentColor, so colour them with text-* tokens.
 * All are decorative (aria-hidden); the surrounding control carries the label.
 */

type IconProps = SVGProps<SVGSVGElement>;

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** Figma "Arrow up-left" (20×20). */
export function ArrowUpLeftIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false" {...props}>
      <g {...stroke} strokeWidth={1.6} transform="translate(5.833 5.833)">
        <path d="M0 8.333V0h8.333M8.333 8.333 0 0" />
      </g>
    </svg>
  );
}

/** Figma "Arrow left" (18×18), used after button labels. */
export function ArrowLeftIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 18 18" aria-hidden="true" focusable="false" {...props}>
      <path {...stroke} strokeWidth={2} d="M9 14.25 3.75 9 9 3.75M14.25 9H3.75" />
    </svg>
  );
}

/** Chevron of the "Nav dropdown" trigger (12×12). */
export function ChevronDownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false" {...props}>
      <path {...stroke} strokeWidth={1.8} d="m2 4 4 4 4-4" />
    </svg>
  );
}

/** Arrow of the "Dropdown item" hover state (16×16). */
export function ChevronLeftIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" {...props}>
      <path {...stroke} strokeWidth={2} d="M10 3 5 8l5 5" />
    </svg>
  );
}

/** Figma "Ring / Icon / Cross", as used in the mobile menu (20×20). */
export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false" {...props}>
      <path {...stroke} strokeWidth={2.5} d="m3.75 3.75 12.5 12.5M16.25 3.75 3.75 16.25" />
    </svg>
  );
}

/** Envelope of the contact rows (24×24): footer and Contact Us page. */
export function MailIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <path
        {...stroke}
        strokeWidth={2}
        transform="translate(2 4)"
        d="M20 3 10 9 0 3M2 0h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H2c-1.1 0-2-.9-2-2V2C0 .9.9 0 2 0Z"
      />
    </svg>
  );
}

/** Handset of the contact rows (24×24): footer and Contact Us page. */
export function PhoneIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <path
        {...stroke}
        strokeWidth={2}
        transform="translate(2.06 2.04)"
        d="M19.89 14.92v3c0 1.18-1.02 2.11-2.18 2-3.07-.33-6.03-1.38-8.63-3.07-2.42-1.54-4.47-3.58-6-6C1.39 8.23.34 5.26.01 2.18-.1 1.03.82 0 2 0h3c1-.01 1.86.73 2 1.72.12.96.35 1.9.7 2.81.28.73.1 1.56-.45 2.11L5.98 7.91c1.42 2.5 3.5 4.58 6 6l1.27-1.27c.55-.55 1.38-.73 2.11-.45.91.35 1.85.58 2.81.7 1 .14 1.74 1.02 1.72 2.03Z"
      />
    </svg>
  );
}

/** Tick of the "message received" badge (Figma "Success icon", 24×17 drawn in a 28×21 box). */
export function CheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 28 21" aria-hidden="true" focusable="false" {...props}>
      <path {...stroke} strokeWidth={3} d="m2 11 8 8L26 2" />
    </svg>
  );
}

/** Eye of the password fields' show/hide toggle (20×20). */
export function EyeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false" {...props}>
      <g {...stroke} strokeWidth={1.667}>
        <path d="M1.667 10S4.583 4.167 10 4.167 18.333 10 18.333 10 15.417 15.833 10 15.833 1.667 10 1.667 10Z" />
        <circle cx="10" cy="10" r="2.5" />
      </g>
    </svg>
  );
}

/** Crossed-out eye: the password is visible, press to hide it (20×20). */
export function EyeOffIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false" {...props}>
      <g {...stroke} strokeWidth={1.667}>
        <path d="M8.233 4.35A7.6 7.6 0 0 1 10 4.167C15.417 4.167 18.333 10 18.333 10a14 14 0 0 1-1.808 2.633M5.6 5.6C3.142 7.025 1.667 10 1.667 10S4.583 15.833 10 15.833a7.6 7.6 0 0 0 4.4-1.433" />
        <path d="M8.233 8.233a2.5 2.5 0 0 0 3.534 3.534M1.667 1.667l16.666 16.666" />
      </g>
    </svg>
  );
}

/** Padlock of the "نسيت كلمة المرور؟" badge (Figma 16×18 vector in a 24×24 box). */
export function LockIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <g {...stroke} strokeWidth={2}>
        <rect x="4" y="11" width="16" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 1 1 8 0v4" />
      </g>
    </svg>
  );
}

/** Keeplo Ring product mark from the solutions dropdown (26×26). */
export function KeeploRingIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 26 26" aria-hidden="true" focusable="false" {...props}>
      <path
        fill="none"
        stroke="var(--brand-primary)"
        strokeWidth={3.2}
        strokeLinecap="round"
        transform="translate(3.001 3.115)"
        d="M17.499 3.385C15.948 1.626 13.828.468 11.509.115 9.19-.239 6.821.233 4.816 1.449 2.81 2.665 1.296 4.547.537 6.766-.221 8.985-.175 11.401.667 13.59c.842 2.189 2.426 4.012 4.476 5.151 2.05 1.139 4.436 1.522 6.739 1.08 2.304-.441 4.379-1.678 5.862-3.494 1.484-1.817 2.282-4.097 2.255-6.442"
      />
      <circle cx={20.6} cy={6.6} r={2.6} fill="var(--brand-secondary)" />
    </svg>
  );
}

/** Gift (20×20), on the Keeplo Ring free-trial offer. Not in Figma; same stroke style as the others. */
export function GiftIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false" {...props}>
      <g {...stroke} strokeWidth={1.8}>
        <path d="M3 7.5h14v3H3zM4.5 10.5V17h11v-6.5M10 7.5V17" />
        <path d="M10 7.5C8.5 4 5 4 5.5 6s4.5 1.5 4.5 1.5Zm0 0c1.5-3.5 5-3.5 4.5-1.5S10 7.5 10 7.5Z" />
      </g>
    </svg>
  );
}

/** Figma "Download" (16×16), before "تنزيل الفاتورة" in the portal. */
export function DownloadIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" {...props}>
      <path {...stroke} strokeWidth={1.5} transform="translate(2 1)" d="M6 0v9M2 5.5l4 4 4-4M0 13h12" />
    </svg>
  );
}

/** Tick inside the portal success alert (Figma "Glyph" 10×7). */
export function SmallCheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 10 7" aria-hidden="true" focusable="false" {...props}>
      <path {...stroke} strokeWidth={1.5} d="M0.75 3.25 3.5 6 9.25.75" />
    </svg>
  );
}

/** Keeplo infinity mark with its two coral pills (Figma "Keeplo mark" 32×16, portal product icon). */
export function KeeploMarkIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 16" aria-hidden="true" focusable="false" {...props}>
      <path
        fill="var(--brand-primary)"
        d="M14.59 3.438 13.958 2.717C12.732 1.318 11.058.392 9.225.1 7.393-.193 5.515.165 3.917 1.112 2.319 2.059 1.101 3.537.472 5.289-.157 7.041-.157 8.959.472 10.711 1.101 12.463 2.319 13.941 3.917 14.888 5.515 15.835 7.393 16.193 9.225 15.9 11.058 15.608 12.732 14.682 13.958 13.284L20.961 5.293C21.589 4.576 22.447 4.102 23.386 3.952 24.325 3.802 25.287 3.985 26.106 4.471 26.924 4.956 27.549 5.713 27.871 6.611 28.193 7.509 28.193 8.491 27.871 9.389 27.549 10.287 26.924 11.044 26.106 11.529 25.287 12.015 24.325 12.198 23.386 12.048 22.447 11.898 21.589 11.424 20.961 10.707L20.329 9.985C20.041 9.657 19.543 9.625 19.216 9.914L17.481 11.445C17.154 11.733 17.122 12.234 17.41 12.562L18.042 13.284C19.268 14.682 20.942 15.608 22.775 15.9 24.607 16.193 26.485 15.835 28.083 14.888 29.681 13.941 30.899 12.463 31.528 10.711 32.157 8.959 32.157 7.041 31.528 5.289 30.899 3.537 29.681 2.059 28.083 1.112 26.485.165 24.607-.193 22.775.1 20.942.392 19.268 1.318 18.042 2.717L11.039 10.707C10.411 11.424 9.553 11.898 8.614 12.048 7.675 12.198 6.713 12.015 5.894 11.529 5.076 11.044 4.451 10.287 4.129 9.389 3.807 8.491 3.807 7.509 4.129 6.611 4.451 5.713 5.076 4.956 5.894 4.471 6.713 3.985 7.675 3.802 8.614 3.952 9.553 4.102 10.411 4.576 11.039 5.293L11.671 6.015C11.959 6.343 12.457 6.375 12.785 6.086L14.519 4.555C14.846 4.266 14.878 3.766 14.59 3.438Z"
      />
      <rect x="3.944" y="6.36" width="8.338" height="3.336" rx="1.668" fill="var(--brand-secondary)" />
      <rect x="19.718" y="6.36" width="8.338" height="3.336" rx="1.668" fill="var(--brand-secondary)" />
    </svg>
  );
}

/* Feature card illustrations (hero "الفرق اللي نصنعه"). Drawn at the desktop
 * size; they scale down for mobile exactly as in Figma. */

/** "كفاءة التشغيل": people queue, arrow and service counter (155×76). */
export function FeatureOperationsIllustration(props: IconProps) {
  return (
    <svg viewBox="0 0 155 76" overflow="visible" aria-hidden="true" focusable="false" {...props}>
      <g {...stroke} strokeWidth={2.8}>
        <circle cx={11} cy={46} r={5.4} />
        <path d="M0 68V63.7C0 57.4 4.9 52.9 11 52.9s11 4.5 11 10.8V68H0Z" />
        <circle cx={37} cy={43} r={5.4} />
        <path d="M26 68V63.7C26 57.4 30.9 52.9 37 52.9s11 4.5 11 10.8V68H26Z" />
        <path d="M55 55h23M72 49l6 6-6 6" />
        <rect x={90} y={20} width={51} height={11} rx={2} />
        <path d="M95 31v34h41V31" />
        <rect x={90} y={65} width={51} height={11} rx={1.5} />
        <circle cx={115.5} cy={44} r={5.3} />
        <path d="M103 61v-2.2c0-6.6 5.6-10.2 12.5-10.2S128 52.2 128 58.8V61" />
        <path d="M139 7V0M150 12l5-5M147 23h8" />
      </g>
    </svg>
  );
}

/** "تجربة العميل": two people inside circular arrows (79×76). */
export function FeatureCustomerIllustration(props: IconProps) {
  return (
    <svg viewBox="0 0 79 76" overflow="visible" aria-hidden="true" focusable="false" {...props}>
      <g {...stroke} strokeWidth={2}>
        <path
          transform="translate(5.582 0)"
          d="M0 34.35C1.29 14.6 16.32 0 36.07 0c13.31 0 25.33 6.44 32.2 17.18"
        />
        <path transform="matrix(0.978 0.21 -0.21 0.978 66.32 6.012)" d="M6.87 0l6.01 11.16L0 9.88" />
        <path
          transform="translate(6.011 42.079)"
          d="M70.85 0C67.84 18.89 52.38 33.92 33.06 33.92 19.32 33.92 6.87 26.62 0 15.46"
        />
        <path transform="matrix(0.941 0.34 -0.34 0.941 3.5 54.961)" d="M6.44 10.31 0 0l12.88.43" />
        <circle cx={33.92} cy={30.92} r={6.87} />
        <path
          fill="var(--white)"
          transform="translate(22.328 37.785)"
          d="M0 13.74v-2.15C0 5.15 5.15 0 11.59 0s11.6 5.15 11.6 11.59v2.15H0Z"
        />
        <circle cx={51.1} cy={30.06} r={6.01} fill="var(--white)" />
        <path
          transform="translate(46.802 38.645)"
          d="M0 2.15C1.29.86 3.01 0 5.15 0c5.16 0 9.45 4.29 9.45 9.45v3.43H3.01"
        />
        <path
          strokeLinejoin="miter"
          transform="translate(82.012 0)"
          d="M5.58 7.73 9.88 4.29M5.58 14.17h5.58M0 5.58 1.72 0"
        />
      </g>
    </svg>
  );
}

/** "تجربة أفضل": stopwatch with speed lines (118×76). */
export function FeatureWaitingIllustration(props: IconProps) {
  return (
    <svg viewBox="0 0 118 76" overflow="visible" aria-hidden="true" focusable="false" {...props}>
      <g {...stroke} strokeWidth={2.6}>
        <path
          transform="translate(0 18.123)"
          d="M1.17 19.29 31.57 23.97M11.69 7.6l22.22 4.09M23.38 0l16.37 2.34M0 33.32l29.23 3.51"
        />
        <path transform="translate(69.57 0)" d="M4.68 11.69V5.26M0 0h12.86v5.26H0V0Z" />
        <circle cx={70.735} cy={43.842} r={32.155} />
        <path
          strokeWidth={1.7}
          transform="translate(43.847 16.953)"
          d="M26.89 0v3.51M26.89 50.28v3.5M0 26.89h3.51M50.28 26.89h3.5"
        />
        <path transform="translate(61.385 25.138)" d="M11.69 0 9.35 18.71 0 25.72" />
        <path transform="translate(104.062 7.599)" d="M0 9.35 7.02 0M4.68 17.54l9.35-4.68" />
      </g>
      <circle cx={70.739} cy={43.845} r={3.04} fill="currentColor" />
    </svg>
  );
}
