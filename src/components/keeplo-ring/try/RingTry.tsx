import Link from "next/link";
import { ringTryContent } from "@/content/keeplo-ring-try";
import { Button, ButtonLink } from "@/components/ui/Button";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { RingLogo } from "@/components/keeplo-ring/RingLogo";
import { RingTryDevice } from "./RingTryDevice";
import { RingTryTabs } from "./RingTryTabs";

/*
 * "جرّب Keeplo Ring بنفسك" (Figma desktop 344:18210, mobile 367:22358 /
 * 367:22528).
 *   desktop (lg+)  client reference instead of Figma: the steps in the top
 *                  bar (xl+), then the cashier screen and the customer phone
 *                  side by side at fixed ratios, filling the screen.
 *   mobile/tablet  sticky top bar, intro, a two-tab switch (cashier, then
 *                  customer) over one device, and a fixed small "فعّل" bar.
 * The devices are sized to the screen height so each stays fully visible:
 * on desktop the bar and the devices fit in the first screen; on mobile the
 * device fits between the top bar and the bottom bar.
 */

const content = ringTryContent;
const focusRing = "focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)]";

export function RingTryPage() {
  return (
    <>
      <TopBar />
      <main
        id="main-content"
        className="flex-1 bg-surface-primary bg-[linear-gradient(to_right,var(--pattern-grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--pattern-grid-line)_1px,transparent_1px)] bg-size-[80px_80px] bg-position-[50%_0] pb-[calc(77px+var(--spacing-xl))] lg:pb-0"
      >
        <Intro />
        <div className="hidden lg:block">
          <DesktopStage />
        </div>
        <div className="lg:hidden">
          <RingTryTabs devices={content.devices} tabsLabel={content.a11y.tabs} />
        </div>
      </main>
      <MobileCtaBar />
    </>
  );
}

function TopBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border-default bg-ring-surface-card lg:bg-surface-primary">
      <div className="layout-container flex h-[57px] items-center justify-between gap-md lg:h-[73px] lg:max-w-[none]">
        <div className="flex items-center gap-md">
          <Link href={content.home.href} aria-label={content.a11y.home} className={`rounded-md text-text-primary ${focusRing}`}>
            <RingLogo
              className="gap-[5.2px] lg:gap-1.5"
              markClassName="size-[22px] lg:size-[26px]"
              textClassName="text-[1.25rem] leading-[1.625rem] lg:leading-[1.875rem]"
            />
          </Link>
          <span aria-hidden="true" className="h-6 w-px bg-border-default" />
          <p className="hidden rounded-full bg-gold-100 px-sm py-[2px] type-body-xs-medium text-text-primary lg:block">
            {content.tag}
          </p>
        </div>

        <Stepper className="hidden xl:flex" />

        {/* Restart: inactive until the demo is embedded. The wrappers switch the
            sizes per breakpoint (the buttons set their own display). */}
        <div className="lg:hidden">
          <Button variant="tertiary" size="sm" disabled>
            {content.restart}
          </Button>
        </div>
        <div className="hidden items-center gap-xs lg:flex">
          <Button variant="tertiary" size="md" disabled>
            {content.restart}
          </Button>
          <ButtonLink href={content.activate.href} variant="primary" size="md">
            {content.activate.label}
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}

/* Steps of the demo (client reference: numbered circles with plain text).
 * Step 1 is marked current until the demo drives it. */
function Stepper({ className = "" }: { className?: string }) {
  return (
    <ol aria-label={content.a11y.steps} className={`items-center gap-xl ${className}`}>
      {content.steps.map((step, index) => (
        <li
          key={step}
          aria-current={index === 0 ? "step" : undefined}
          className="flex items-center gap-xs type-body-md-medium whitespace-nowrap text-text-primary"
        >
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-secondary type-body-xs-semibold text-text-inverse">
            {index + 1}
          </span>
          {step}
        </li>
      ))}
    </ol>
  );
}

function Intro() {
  return (
    // From lg the page follows the client reference: no visible intro, the
    // devices fill the screen (the H1 stays for screen readers and SEO).
    <RevealGroup className="layout-container flex flex-col items-center gap-xs pt-xs text-center lg:sr-only">
      <p data-reveal="" style={revealOrder(0)} className="rounded-full bg-gold-100 px-sm py-[2px] type-body-xs-medium text-text-primary lg:hidden">
        {content.tag}
      </p>
      <h1 data-reveal="" style={revealOrder(0)} className="max-w-[358px] type-display-lg-bold text-text-primary md:max-w-[none]">
        {content.title}
      </h1>
      <p data-reveal="" style={revealOrder(1)} className="type-body-md-regular text-text-secondary lg:hidden">
        {content.mobileDescription}
      </p>

    </RevealGroup>
  );
}

/* Desktop, after the client reference (1222×707 screen + 475×707 phone, 16px
 * apart, bezel 12px): fixed ratios, one shared height that fits both the
 * screen below the bar (73 + 40px above and below) and the page width,
 * centred in the space under the bar. From lg to xl the steps sit above
 * (--try-steps: their 24px row plus the 24px gap). */
const stageHeight = "min(calc(100svh - 73px - 80px - var(--try-steps)), calc((100cqw - 16px) / (1222 / 707 + 475 / 707)))";

function DesktopStage() {
  const [cashier, customer] = content.devices;

  return (
    <div className="@container flex min-h-[calc(100svh-73px)] [--try-steps:48px] xl:[--try-steps:0px] flex-col items-center justify-center gap-xl px-(--layout-margin) py-3xl">
      <Stepper className="flex xl:hidden" />
      <RevealGroup className="flex justify-center gap-md" style={{ height: stageHeight }}>
        <section aria-label={cashier.title} data-reveal="" style={revealOrder(0)} className="aspect-[1222/707] h-full">
          <RingTryDevice device="cashier" className="size-full" />
        </section>
        <section aria-label={customer.title} data-reveal="" style={revealOrder(1)} className="aspect-[475/707] h-full">
          <RingTryDevice device="customer" className="size-full" />
        </section>
      </RevealGroup>
    </div>
  );
}

function MobileCtaBar() {
  return (
    // Full width on phones; on tablets the button hugs its label, centred (client request).
    <div className="fixed inset-x-0 bottom-0 z-30 flex justify-center border-t border-border-default bg-surface-primary px-md pt-sm pb-xl md:px-2xl lg:hidden">
      <ButtonLink href={content.activate.href} variant="primary" size="sm" className="w-full md:w-auto">
        {content.activate.label}
      </ButtonLink>
    </div>
  );
}
