import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/layout/Logo";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { authShared } from "@/content/auth";

/*
 * Frame shared by every auth screen (Figma "Log In - Desktop (designed)"
 * 260:13416 and its siblings): navy gradient, faint infinity watermark,
 * "العودة إلى الرئيسية" link and the white card with the Keeplo logo.
 *
 * Desktop (≥1280): the back link floats in the top corner as in Figma.
 * Below that (approved adaptation, no mobile frames exist) it sits above
 * the card, and on phones the card fills the width minus 16px gutters.
 */

function Watermark() {
  return (
    <svg
      viewBox="0 0 1300 647"
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute top-[190px] left-1/2 w-[min(1300px,94vw)] -translate-x-1/2 opacity-30"
    >
      <path
        fill="var(--navy-700)"
        d="M592.729 139.032L567.032 109.849C517.235 53.2955 449.246 15.8678 374.782 4.02628C300.321 -7.81862 224.059 6.66001 159.139 44.969C94.2223 83.2746 44.717 143.01 19.1644 213.867C-6.38814 284.727 -6.38814 362.271 19.1644 433.131C44.717 503.992 94.2223 563.724 159.139 602.033C224.059 640.338 300.321 654.82 374.782 642.975C449.246 631.13 517.235 593.706 567.032 537.153L851.55 214.032C877.065 185.054 911.901 165.88 950.053 159.81C988.205 153.744 1027.28 161.162 1060.54 180.791C1093.8 200.417 1119.17 231.024 1132.26 267.327C1145.35 303.633 1145.35 343.365 1132.26 379.672C1119.17 415.978 1093.8 446.585 1060.54 466.211C1027.28 485.837 988.205 493.258 950.053 487.188C911.901 481.121 877.065 461.945 851.55 432.97L825.853 403.787C814.164 390.512 793.919 389.215 780.633 400.892L710.172 462.798C696.882 474.472 695.584 494.695 707.274 507.97L732.971 537.153C782.768 593.706 850.757 631.13 925.218 642.975C999.678 654.82 1075.94 640.338 1140.86 602.033C1205.78 563.724 1255.29 503.992 1280.84 433.131C1306.39 362.271 1306.39 284.727 1280.84 213.867C1255.29 143.01 1205.78 83.2746 1140.86 44.969C1075.94 6.66001 999.678 -7.81862 925.218 4.02628C850.757 15.8678 782.768 53.2955 732.971 109.849L448.453 432.97C422.938 461.945 388.102 481.121 349.95 487.188C311.798 493.258 272.723 485.837 239.46 466.211C206.2 446.585 180.836 415.978 167.742 379.672C154.652 343.365 154.652 303.633 167.742 267.327C180.836 231.024 206.2 200.417 239.46 180.791C272.723 161.162 311.798 153.744 349.95 159.81C388.102 165.88 422.938 185.054 448.453 214.032L474.15 243.215C485.836 256.49 506.081 257.783 519.37 246.109L589.831 184.203C603.121 172.526 604.418 152.304 592.729 139.032Z"
      />
      <rect x="160" y="257" width="339" height="135" rx="67.5" fill="var(--navy-700)" />
      <rect x="801" y="257" width="339" height="135" rx="67.5" fill="var(--navy-700)" />
    </svg>
  );
}

export function AuthScreen({ children }: { children: ReactNode }) {
  return (
    <main
      id="main-content"
      className="relative flex min-h-svh flex-1 flex-col items-center gap-lg overflow-hidden bg-linear-to-b from-navy-800 to-navy-700 px-md py-xl md:gap-xl md:px-2xl md:py-4xl xl:justify-center xl:py-5xl"
    >
      <Watermark />

      <div className="relative flex w-full max-w-[612px] xl:absolute xl:top-14 xl:right-[max(120px,calc((100%-1440px)/2+120px))] xl:w-auto">
        <Link
          href={authShared.backHome.href}
          className="rounded-xs type-body-md-semibold text-text-inverse hover:text-white/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {authShared.backHome.label}
        </Link>
      </div>

      <RevealGroup className="relative my-auto flex w-full max-w-[612px] flex-col items-center gap-xl rounded-2xl bg-surface-primary px-xl py-2xl md:rounded-3xl md:px-5xl md:py-3xl xl:my-0">
        <div data-reveal="" style={revealOrder(0)}>
          <Logo className="h-auto w-[126px]" />
        </div>
        {children}
      </RevealGroup>
    </main>
  );
}
