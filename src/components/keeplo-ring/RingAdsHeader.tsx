"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ringAdsHeaderContent, ringSectionIds } from "@/content/keeplo-ring";
import { navA11y } from "@/content/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { CloseIcon } from "@/components/ui/icons";
import { RingLogo } from "./RingLogo";
import { useActiveSection } from "./RingPageNav";

/*
 * Header of the Keeplo Ring ads page (/keeplo-ring). Same floating glass bar
 * as the site navbar, but only for this page:
 * - Desktop (lg and up), Figma "Landing page ads" navbar 381:20779: Ring logo,
 *   the section links (the one in view gets the coral indicator), تسجيل الدخول
 *   and اشترك الآن.
 * - Mobile and tablet: the site's compact bar with the Ring logo (client
 *   decision; no Figma frame), opening the "Ring Mobile Menu" sheet 342:17591
 *   as a modal dialog, with تسجيل الدخول added under اشترك الآن.
 * The logo scrolls back to the top; there are no links to other site pages.
 */

const focusRing = "focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)]";

/* Same "pop" as the site navbar links. */
const pop =
  "transition-colors duration-200 ease-out hover:scale-[1.04] active:scale-[0.98] motion-reduce:hover:scale-100 motion-reduce:active:scale-100";

const content = ringAdsHeaderContent;
const topHref = `#${ringSectionIds.hero}`;

export function RingAdsHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-full bg-white px-lg py-xs type-body-md-semibold text-text-primary focus:not-sr-only focus:absolute focus:start-md focus:top-md focus:shadow-[0_0_0_3px_var(--navy-300)] focus:outline-none"
      >
        {navA11y.skipLink}
      </a>
      <DesktopBar />
      <MobileBar />
    </header>
  );
}

function DesktopBar() {
  const active = useActiveSection();

  return (
    <div className="layout-container hidden pt-md lg:block">
      <div className="grid h-20 grid-cols-[1fr_auto_1fr] items-center gap-xl rounded-full border border-navy-100 bg-surface-glass py-sm ps-[28px] pe-sm shadow-[0_4px_32px_0_var(--effect-shadow-soft)] backdrop-blur-[10px]">
        <a href={topHref} aria-label={content.a11y.top} className={`justify-self-start rounded-md text-text-primary ${focusRing}`}>
          <RingLogo className="gap-[4.8px]" markClassName="size-5" textClassName="text-[1.5rem] leading-6" />
        </a>

        <nav aria-label={content.a11y.nav}>
          <ul className="flex items-start gap-2xs">
            {content.links.map((item) => {
              const current = active === item.sectionId;
              return (
                <li key={item.sectionId}>
                  <a
                    href={item.href}
                    aria-current={current ? "location" : undefined}
                    className={`group/navlink flex flex-col items-center gap-2xs rounded-full px-sm pt-xs pb-1.5 hover:bg-navy-50 xl:px-md ${pop} ${focusRing}`}
                  >
                    <span
                      className={
                        current
                          ? "type-body-md-semibold text-navy-800"
                          : "type-body-md-medium text-navy-600 transition-colors duration-200 ease-out group-hover/navlink:text-navy-800"
                      }
                    >
                      {item.label}
                    </span>
                    <span aria-hidden="true" className={`h-[3px] w-md rounded-full ${current ? "bg-coral-500" : ""}`} />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center justify-end gap-xs">
          <ButtonLink href={content.login.href} variant="tertiary" size="md">
            {content.login.label}
          </ButtonLink>
          <ButtonLink href={content.subscribe.href} variant="primary" size="md">
            {content.subscribe.label}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

function MobileBar() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const dialogId = useId();

  const openMenu = () => {
    dialogRef.current?.showModal();
    setOpen(true);
  };
  const closeMenu = () => dialogRef.current?.close();

  // Lock page scroll while the sheet is open; close it when resizing to desktop.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const desktop = window.matchMedia("(width >= 64rem)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) dialogRef.current?.close();
    };
    desktop.addEventListener("change", onChange);
    return () => {
      root.style.overflow = previous;
      desktop.removeEventListener("change", onChange);
    };
  }, [open]);

  const logo = (
    <RingLogo className="gap-[5.2px] text-text-primary" markClassName="size-[22px]" textClassName="text-[1.25rem] leading-[1.625rem]" />
  );

  return (
    <div className="px-lg pt-xs md:px-2xl lg:hidden">
      <div className="flex h-[58px] items-center justify-between rounded-full border border-navy-100 bg-surface-glass px-md py-sm shadow-[0_4px_32px_-8px_var(--effect-shadow-soft)] backdrop-blur-[10px]">
        <button
          type="button"
          aria-label={navA11y.openMenu}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={dialogId}
          onClick={openMenu}
          className={`flex size-10 flex-col items-center justify-center gap-2xs rounded-full ${focusRing}`}
        >
          <span aria-hidden="true" className="h-0.5 w-md rounded-xs bg-text-primary" />
          <span aria-hidden="true" className="h-0.5 w-md rounded-xs bg-text-primary" />
          <span aria-hidden="true" className="h-0.5 w-md rounded-xs bg-text-primary" />
        </button>
        <a href={topHref} aria-label={content.a11y.top} className={`rounded-md ${focusRing}`}>
          {logo}
        </a>
      </div>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-label={content.a11y.nav}
        onClose={() => setOpen(false)}
        className="fixed inset-0 m-0 h-dvh max-h-[none] w-full max-w-[none] bg-transparent p-0 backdrop:bg-transparent"
      >
        {/* Scrim: closes the menu when tapped. */}
        <div aria-hidden="true" onClick={closeMenu} className="absolute inset-0 bg-ring-surface-inverse opacity-50" />

        <div className="relative flex flex-col gap-md rounded-b-2xl bg-ring-surface-page px-lg pt-xs pb-xl md:px-2xl">
          <div className="flex h-[58px] items-center justify-between pe-md">
            <button
              type="button"
              aria-label={navA11y.closeMenu}
              onClick={closeMenu}
              className={`grid size-10 place-items-center rounded-full bg-ring-surface-muted ${focusRing}`}
            >
              <CloseIcon className="size-5 text-ring-text-primary" />
            </button>
            <a href={topHref} aria-label={content.a11y.top} onClick={closeMenu} className={`rounded-md ${focusRing}`}>
              {logo}
            </a>
          </div>

          <nav aria-label={content.a11y.nav}>
            <ul className="border-b border-ring-border-default">
              {content.menuLinks.map((item) => (
                <li key={item.href} className="border-t border-ring-border-default">
                  <a
                    href={item.href}
                    onClick={closeMenu}
                    className={`group/menuitem block rounded-md py-lg type-body-lg-semibold text-ring-text-primary ${focusRing}`}
                  >
                    <span className="inline-block origin-right group-hover/menuitem:scale-[1.06] group-active/menuitem:scale-[0.98] motion-reduce:group-hover/menuitem:scale-100 motion-reduce:group-active/menuitem:scale-100">
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-xs">
            <ButtonLink href={content.subscribe.href} variant="primary" size="lg" onClick={closeMenu} className="w-full">
              {content.subscribe.label}
            </ButtonLink>
            <ButtonLink href={content.login.href} variant="tertiary" size="lg" onClick={closeMenu} className="w-full">
              {content.login.label}
            </ButtonLink>
          </div>
        </div>
      </dialog>
    </div>
  );
}
