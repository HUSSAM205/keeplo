"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { navA11y, navAccount, portalSections } from "@/content/navigation";
import { ChevronDownIcon } from "@/components/ui/icons";
import { isPortalSectionCurrent } from "@/components/portal/PortalTabs";
import type { PortalAccount } from "@/lib/portal/types";

/*
 * "حسابي" trigger and its menu, from the Figma "Account trigger" (266:16170),
 * "Account menu item" (266:16153) and the "Navbar" Account=Menu open variant
 * (266:16183): name and email, the portal sections, then "تسجيل الخروج".
 *
 * A disclosure (button + list of links), like the "حلولنا" dropdown. The
 * menu hangs 24px below the trigger, its right edge 35px past the trigger's,
 * as drawn. Desktop only: on mobile and tablet these links sit in the menu
 * sheet under "حسابي" (client decision, 2026-11-19; see Navbar).
 *
 * Signing out needs a backend: `signOutAction` (a Server Action that ends
 * the session and redirects) is optional, and without it the item is
 * disabled (text/disabled colour).
 */

const focusRing = "focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)]";

/** Shared look of the "حسابي" trigger: dark avatar disc with the initial, label, chevron. */
const accountTriggerClass =
  "flex h-12 items-center gap-xs rounded-full border border-border-default ps-1 pe-md " +
  "transition-colors duration-200 ease-out hover:bg-navy-50 " +
  "aria-expanded:border-brand-primary aria-expanded:bg-navy-50 " +
  focusRing;

function AccountTriggerContent({ initial, open }: { initial: string; open: boolean }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="grid size-10 place-items-center rounded-full bg-brand-primary type-body-sm-semibold text-text-inverse"
      >
        {initial}
      </span>
      <span className="type-body-md-medium text-text-primary">{navAccount.trigger}</span>
      <ChevronDownIcon
        className={`size-3 text-text-secondary transition-transform duration-200 ease-out motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
      />
    </>
  );
}

export function AccountMenu({
  account,
  pathname,
  signOutAction,
}: {
  account: PortalAccount;
  /** Current path, to mark the current portal section. */
  pathname: string;
  signOutAction?: () => Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Close on outside click or Escape.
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

  const close = () => setOpen(false);
  const itemClass = `flex h-11 w-full items-center rounded-md px-sm type-body-md-medium transition-colors duration-150 ease-out ${focusRing}`;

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
        aria-label={`${navAccount.trigger}، ${navA11y.accountMenu}`}
        onClick={() => setOpen((value) => !value)}
        className={accountTriggerClass}
      >
        <AccountTriggerContent initial={account.initial} open={open} />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute start-[-35px] top-[calc(100%+24px)] z-10 flex w-[260px] flex-col gap-3xs rounded-2xl border border-border-default bg-surface-primary p-xs"
      >
        <div className="flex flex-col px-sm py-xs">
          <span className="type-body-sm-semibold text-text-primary">{account.fullName}</span>
          <span dir="ltr" className="self-start truncate type-body-xs-regular text-text-tertiary">
            {account.email}
          </span>
        </div>
        <div aria-hidden="true" className="h-px bg-border-subtle" />
        <ul className="flex flex-col gap-3xs">
          {portalSections.map((section) => (
            <li key={section.href}>
              <Link
                href={section.href}
                onClick={close}
                aria-current={isPortalSectionCurrent(pathname, section.href) ? "page" : undefined}
                className={`${itemClass} text-text-primary hover:bg-surface-subtle`}
              >
                {section.label}
              </Link>
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="h-px bg-border-subtle" />
        <form action={signOutAction} method={signOutAction ? undefined : "post"}>
          <button
            type={signOutAction ? "submit" : "button"}
            disabled={!signOutAction}
            className={`${itemClass} text-status-error hover:bg-error-50 disabled:pointer-events-none disabled:text-text-disabled`}
          >
            {navAccount.signOut}
          </button>
        </form>
      </div>
    </div>
  );
}
