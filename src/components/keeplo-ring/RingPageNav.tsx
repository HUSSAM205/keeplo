"use client";

import { useEffect, useState } from "react";
import {
  ringA11y,
  ringFooterId,
  ringPageNavItems,
  ringSectionIds,
  ringSubscribeAction,
} from "@/content/keeplo-ring";
import { ButtonLink } from "@/components/ui/Button";
import { RingLogo } from "./RingLogo";

/*
 * Keeplo Ring in-page navigation.
 *
 * - Desktop (lg and up), Figma "Ring / Page nav" (363:19802): a navy pill
 *   fixed at the bottom centre of the screen. The item of the section in view
 *   is "Active"; none while the hero is in view (Section=الرئيسية). Items
 *   fade to "Hover" in 150ms ease-out.
 * - Mobile and tablet, Figma "Ring / Mobile bottom bar" (342:17029): a white
 *   bar fixed to the bottom. Per its Figma note it is hidden while the hero is
 *   on screen and slides up (~250ms ease-out) once the user scrolls past it.
 *
 * The brand item / logo scrolls back to the top, "اشترك الآن" goes to pricing.
 * The desktop pill slides away (250ms ease-out) while the Ring footer is on
 * screen, so it never covers the footer links (client request).
 */

const focusRing =
  "focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)]";

/** Id of the section crossing the middle of the screen, or null on the hero. */
export function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = ringPageNavItems
      .map((item) => document.getElementById(item.sectionId))
      .filter((section): section is HTMLElement => section !== null);
    if (sections.length === 0 || typeof IntersectionObserver === "undefined")
      return;

    const inView = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inView.add(entry.target.id);
          else inView.delete(entry.target.id);
        }
        // Sections don't overlap, so at most one crosses the middle line.
        setActive(
          sections.find((section) => inView.has(section.id))?.id ?? null,
        );
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}

/** True once the hero has scrolled off screen. */
function usePastHero() {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(ringSectionIds.hero);
    // Without a hero or observer support the bar simply stays hidden.
    if (!hero || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) =>
      setPastHero(!entry.isIntersecting),
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return pastHero;
}

/** True while the Ring footer is on screen. */
function useFooterInView() {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const footer = document.getElementById(ringFooterId);
    if (!footer || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) =>
      setInView(entry.isIntersecting),
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return inView;
}

export function RingPageNav() {
  const active = useActiveSection();
  const pastHero = usePastHero();
  const footerInView = useFooterInView();

  return (
    <>
      <DesktopPill active={active} hidden={footerInView} />
      <MobileBar visible={pastHero} />
    </>
  );
}

function DesktopPill({
  active,
  hidden,
}: {
  active: string | null;
  hidden: boolean;
}) {
  return (
    // The wrapper slides the pill away over the footer; the nav keeps its entrance animation.
    <div
      inert={hidden}
      className={
        "fixed bottom-xl left-1/2 z-30 hidden -translate-x-1/2 transition-[translate,opacity] duration-250 ease-out motion-reduce:transition-none lg:block " +
        (hidden
          ? "translate-y-[calc(100%+var(--spacing-xl))] opacity-0"
          : "translate-y-0 opacity-100")
      }
    >
      <nav
        aria-label={ringA11y.pageNav}
        className="ring-nav-enter flex items-center gap-2xs rounded-full border border-navy-600 bg-navy-800 p-xs"
      >
        <a
          href={`#${ringSectionIds.hero}`}
          aria-label={ringA11y.backToTop}
          className={`flex h-10 items-center rounded-full bg-navy-700 px-md text-text-inverse ${focusRing}`}
        >
          <RingLogo
            className="gap-[4.8px]"
            markClassName="size-5"
            textClassName="text-[1.05rem] leading-6"
          />
        </a>

        {ringPageNavItems.map((item) => {
          const isActive = active === item.sectionId;
          return (
            <a
              key={item.sectionId}
              href={item.href}
              aria-current={isActive ? "location" : undefined}
              className={
                "flex h-11 items-center rounded-full px-md type-body-md-medium whitespace-nowrap transition-colors duration-150 ease-out " +
                (isActive
                  ? "bg-navy-600 text-text-inverse "
                  : "text-navy-100 hover:bg-navy-700 hover:text-text-inverse ") +
                focusRing
              }
            >
              {item.label}
            </a>
          );
        })}

        <span aria-hidden="true" className="h-6 w-px bg-navy-600" />

        <a
          href={ringSubscribeAction.href}
          className={`flex h-11 items-center rounded-full bg-brand-secondary px-md type-body-md-medium whitespace-nowrap text-text-on-brand transition-colors duration-150 ease-out hover:bg-coral-400 active:bg-coral-600 ${focusRing}`}
        >
          {ringSubscribeAction.label}
        </a>
      </nav>
    </div>
  );
}

function MobileBar({ visible }: { visible: boolean }) {
  return (
    <div
      inert={!visible}
      className={
        "fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-sm border-t border-border-default bg-surface-primary px-md pt-sm pb-xl " +
        "transition-[translate,opacity] duration-250 ease-out motion-reduce:transition-none lg:hidden " +
        (visible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0")
      }
    >
      <a
        href={`#${ringSectionIds.hero}`}
        aria-label={ringA11y.backToTop}
        className={`rounded-md ${focusRing}`}
      >
        <RingLogo
          className="gap-[5.2px] text-text-primary"
          markClassName="size-[22px]"
          textClassName="text-[1.25rem] leading-[1.625rem]"
        />
      </a>
      <ButtonLink href={ringSubscribeAction.href} variant="primary" size="sm">
        {ringSubscribeAction.label}
      </ButtonLink>
    </div>
  );
}
