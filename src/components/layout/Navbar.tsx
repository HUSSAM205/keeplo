"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import {
  navA11y,
  navAccount,
  navActions,
  navItems,
  portalSections,
  type NavDropdownItem,
  type NavItem,
} from "@/content/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { ChevronDownIcon, ChevronLeftIcon, CloseIcon, KeeploRingIcon } from "@/components/ui/icons";
import type { PortalAccount } from "@/lib/portal/types";
import { isPortalSectionCurrent } from "@/components/portal/PortalTabs";
import { AccountMenu } from "./AccountMenu";
import { Logo } from "./Logo";

/*
 * Navbar, from the Figma "Navbar" component: Account=Guest, or Account=Signed in
 * when an `account` is passed (the portal pages). Signed in, "تسجيل الدخول" is
 * replaced by the "حسابي" menu (AccountMenu). On mobile and tablet the menu
 * sheet shows the customer's name and email (Figma 342:17681), and its
 * "حسابي" item expands to the account links and "تسجيل الخروج" (client
 * decision, 2026-11-19: no separate dropdown or "حسابي" button in the bar).
 * - Desktop (lg and up): floating glass bar with links, the "حلولنا" dropdown and actions.
 * - Mobile and tablet: compact bar with a menu button that opens the
 *   "Navbar/Guest/Open/Mobile" sheet as a modal dialog.
 * The bar floats over the page and stays fixed at the top while scrolling
 * (client decision; in the Homepage frames it sits at the top of the page).
 */

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

const focusRing = "focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)]";

/* "Pop" on hover: an instant 4% grow (no easing, at the client's request) and a
 * slight press-in on click; the background still fades. Off for reduced motion. */
const pop =
  "transition-colors duration-200 ease-out hover:scale-[1.04] active:scale-[0.98] motion-reduce:hover:scale-100 motion-reduce:active:scale-100";

type NavbarProps = {
  /** The signed-in customer; omit for the guest navbar. */
  account?: PortalAccount;
  /** Ends the session (Server Action). Not wired yet: see AccountMenu. */
  signOutAction?: () => Promise<void>;
};

export function Navbar({ account, signOutAction }: NavbarProps = {}) {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-full bg-white px-lg py-xs type-body-md-semibold text-text-primary focus:not-sr-only focus:absolute focus:start-md focus:top-md focus:shadow-[0_0_0_3px_var(--navy-300)] focus:outline-none"
      >
        {navA11y.skipLink}
      </a>
      <DesktopBar pathname={pathname} account={account} signOutAction={signOutAction} />
      <MobileBar pathname={pathname} account={account} signOutAction={signOutAction} />
    </header>
  );
}

/* ----------------------------------------------------------------------------
 * Desktop
 * ------------------------------------------------------------------------- */

type BarProps = NavbarProps & { pathname: string };

function DesktopBar({ pathname, account, signOutAction }: BarProps) {
  return (
    <div className="layout-container hidden pt-md lg:block">
      <div className="grid h-20 grid-cols-[1fr_auto_1fr] items-center gap-xl rounded-full border border-navy-100 bg-surface-glass py-sm ps-[28px] pe-sm shadow-[0_4px_32px_0_var(--effect-shadow-soft)] backdrop-blur-[10px]">
        <Link href="/" aria-label={navA11y.home} className={`justify-self-start rounded-md ${focusRing}`}>
          <Logo className="h-auto w-[105px]" />
        </Link>

        <nav aria-label={navA11y.mainNav}>
          <ul className="flex items-start gap-2xs">
            {navItems.map((item) => (
              <li key={item.label}>
                {item.type === "link" ? (
                  <DesktopNavLink item={item} current={isCurrent(pathname, item.href)} />
                ) : (
                  <NavDropdown item={item} pathname={pathname} />
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-end gap-xs">
          {account ? (
            <AccountMenu account={account} pathname={pathname} signOutAction={signOutAction} />
          ) : (
            <ButtonLink href={navActions.login.href} variant="tertiary" size="md">
              {navActions.login.label}
            </ButtonLink>
          )}
          <ButtonLink href={navActions.bookMeeting.href} variant="primary" size="md">
            {navActions.bookMeeting.label}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

const navLinkBase =
  "group/navlink flex flex-col items-center gap-2xs rounded-full px-sm pt-xs pb-1.5 hover:bg-navy-50 xl:px-md " +
  pop +
  " " +
  focusRing;

function DesktopNavLink({ item, current }: { item: Extract<NavItem, { type: "link" }>; current: boolean }) {
  return (
    <Link href={item.href} aria-current={current ? "page" : undefined} className={navLinkBase}>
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
    </Link>
  );
}

function NavDropdown({ item, pathname }: { item: Extract<NavItem, { type: "dropdown" }>; pathname: string }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const current = item.items.some((child) => isCurrent(pathname, child.href));

  // Close on outside click, Escape, or when focus leaves the dropdown.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className={
          "flex items-center gap-2xs rounded-full px-sm pt-xs pb-2xs hover:bg-navy-50 aria-expanded:bg-navy-50 xl:px-md " +
          pop +
          " " +
          focusRing
        }
      >
        <span
          className={
            open || current ? "type-body-md-medium text-text-primary" : "type-body-md-medium text-text-secondary"
          }
        >
          {item.label}
        </span>
        <ChevronDownIcon className="size-3 text-text-secondary" />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute start-0 top-[52px] w-80 rounded-2xl border border-grey-200 bg-white p-xs"
      >
        <ul className="flex flex-col gap-2xs">
          {item.items.map((child) => (
            <li key={child.href}>
              <DropdownItem item={child} current={isCurrent(pathname, child.href)} onNavigate={() => setOpen(false)} />
            </li>
          ))}
        </ul>
        {/* Divider under the items, as in the Figma "Nav dropdown / Open" state. */}
        <div aria-hidden="true" className="mt-2xs h-px bg-grey-100" />
      </div>
    </div>
  );
}

function DropdownItem({
  item,
  current,
  onNavigate,
}: {
  item: NavDropdownItem;
  current: boolean;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={item.href}
      aria-current={current ? "page" : undefined}
      onClick={onNavigate}
      className={
        "group/item flex items-center gap-sm rounded-lg p-sm hover:bg-navy-50 " +
        pop.replace("hover:scale-[1.04]", "hover:scale-[1.02]") +
        " " +
        focusRing
      }
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-white">
        <KeeploRingIcon className="size-[26px]" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-3xs text-start">
        <span dir="ltr" className="self-start type-english-heading-sm text-text-primary">
          {item.label}
        </span>
        <span className="type-body-sm-regular text-text-secondary">{item.description}</span>
      </span>
      <ChevronLeftIcon className="size-4 shrink-0 text-text-secondary opacity-0 transition-opacity duration-150 ease-out group-hover/item:opacity-100 group-focus-visible/item:opacity-100" />
    </Link>
  );
}

/* ----------------------------------------------------------------------------
 * Mobile and tablet
 * ------------------------------------------------------------------------- */

function MobileBar({ pathname, account, signOutAction }: BarProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const dialogId = useId();

  const [accountOpen, setAccountOpen] = useState(false);
  const accountListId = useId();

  const openMenu = () => {
    setAccountOpen(false);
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
          className={`flex size-10 flex-col items-center justify-center gap-2xs rounded-full ${account ? "border border-border-default" : ""} ${focusRing}`}
        >
          <span aria-hidden="true" className="h-0.5 w-md rounded-xs bg-text-primary" />
          <span aria-hidden="true" className="h-0.5 w-md rounded-xs bg-text-primary" />
          <span aria-hidden="true" className="h-0.5 w-md rounded-xs bg-text-primary" />
        </button>
        <Link href="/" aria-label={navA11y.home} className={`rounded-md ${focusRing}`}>
          <Logo className="h-auto w-[84px]" />
        </Link>
      </div>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-label={navA11y.mainNav}
        onClose={() => setOpen(false)}
        className="fixed inset-0 m-0 h-dvh max-h-[none] w-full max-w-[none] bg-transparent p-0 backdrop:bg-transparent"
      >
        {/* Scrim: closes the menu when tapped. */}
        <div aria-hidden="true" onClick={closeMenu} className="absolute inset-0 bg-ring-surface-inverse opacity-50" />

        <div className="relative flex max-h-dvh flex-col gap-md overflow-y-auto overscroll-contain rounded-b-2xl bg-ring-surface-page px-lg pt-xs pb-xl md:px-2xl">
          <div className="flex h-[58px] items-center justify-between pe-md">
            <button
              type="button"
              aria-label={navA11y.closeMenu}
              onClick={closeMenu}
              className={`grid size-10 place-items-center rounded-full bg-ring-surface-muted ${focusRing}`}
            >
              <CloseIcon className="size-5 text-ring-text-primary" />
            </button>
            <Link href="/" aria-label={navA11y.home} onClick={closeMenu} className={`rounded-md ${focusRing}`}>
              <Logo className="h-auto w-[84px]" />
            </Link>
          </div>

          {account && (
            <div className="flex flex-col gap-3xs rounded-lg bg-ring-surface-subtle px-md py-sm">
              <span className="type-body-md-semibold text-ring-text-primary">{account.fullName}</span>
              <span dir="ltr" className="self-start truncate type-body-sm-regular text-ring-text-tertiary">
                {account.email}
              </span>
            </div>
          )}

          <nav aria-label={navA11y.mainNav}>
            <ul className="border-b border-ring-border-default">
              {navItems.map((item) => (
                <li key={item.label} className="border-t border-ring-border-default">
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                    className={`group/menuitem block rounded-md py-lg type-body-lg-semibold text-ring-text-primary ${focusRing}`}
                  >
                    <span className="inline-block origin-right group-hover/menuitem:scale-[1.06] group-active/menuitem:scale-[0.98] motion-reduce:group-hover/menuitem:scale-100 motion-reduce:group-active/menuitem:scale-100">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
              {account && (
                <li className="border-t border-ring-border-default">
                  <button
                    type="button"
                    aria-expanded={accountOpen}
                    aria-controls={accountListId}
                    onClick={() => setAccountOpen((value) => !value)}
                    className={`flex w-full items-center justify-between rounded-md py-lg type-body-lg-semibold text-ring-text-primary ${focusRing}`}
                  >
                    {navAccount.trigger}
                    <ChevronDownIcon
                      className={`size-3.5 text-ring-text-secondary transition-transform duration-200 ease-out motion-reduce:transition-none ${accountOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <ul id={accountListId} hidden={!accountOpen} className="flex flex-col gap-3xs pb-md">
                    {portalSections.map((section) => (
                      <li key={section.href}>
                        <Link
                          href={section.href}
                          onClick={closeMenu}
                          aria-current={isPortalSectionCurrent(pathname, section.href) ? "page" : undefined}
                          className={`flex h-11 items-center rounded-md px-sm type-body-md-medium text-ring-text-primary hover:bg-ring-surface-subtle aria-[current=page]:bg-ring-surface-subtle ${focusRing}`}
                        >
                          {section.label}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <form action={signOutAction} method={signOutAction ? undefined : "post"}>
                        <button
                          type={signOutAction ? "submit" : "button"}
                          disabled={!signOutAction}
                          className={`flex h-11 w-full items-center rounded-md px-sm type-body-md-medium text-status-error hover:bg-error-50 disabled:pointer-events-none disabled:text-ring-text-disabled ${focusRing}`}
                        >
                          {navAccount.signOut}
                        </button>
                      </form>
                    </li>
                  </ul>
                </li>
              )}
            </ul>
          </nav>

          <div className="flex flex-col gap-xs">
            <ButtonLink
              href={navActions.bookMeeting.href}
              variant="primary"
              size="lg"
              onClick={closeMenu}
              className="w-full"
            >
              {navActions.bookMeeting.label}
            </ButtonLink>
            {!account && (
              <ButtonLink
                href={navActions.login.href}
                variant="tertiary"
                size="lg"
                onClick={closeMenu}
                className="w-full"
              >
                {navActions.login.label}
              </ButtonLink>
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
