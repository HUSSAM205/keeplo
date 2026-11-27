"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { portalSections, routes } from "@/content/navigation";
import { portalHeader } from "@/content/portal";

/*
 * Section tabs under the portal greeting (Figma "Account tabs" in "Portal
 * header" 266:17923, "Tab" component). They are links to the portal pages,
 * so they're a nav with aria-current, not ARIA tabs.
 *
 * Mobile (Figma "Tabs (swipe)"): one row that scrolls sideways, with the
 * current tab scrolled into view.
 *
 * The current tab comes from usePathname(), which a dynamic route
 * (/portal/subscriptions/[id]) only knows at request time, so the layout
 * renders <PortalTabs> in <Suspense> with <PortalTabsList> as fallback.
 */

/** The portal section a path belongs to ("نظرة عامة" only for /portal itself). Also used by the navbar account menus. */
export function isPortalSectionCurrent(pathname: string, href: string) {
  return href === routes.portal ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

export function PortalTabs() {
  return <PortalTabsList pathname={usePathname()} />;
}

/** The tabs for a given path; with no path (Suspense fallback) none is marked current. */
export function PortalTabsList({ pathname }: { pathname?: string }) {
  const currentRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    currentRef.current?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [pathname]);

  return (
    <nav
      aria-label={portalHeader.tabsLabel}
      className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <ul className="flex w-max gap-xl px-lg md:px-0 lg:gap-2xl">
        {portalSections.map((section) => {
          const current = pathname !== undefined && isPortalSectionCurrent(pathname, section.href);
          return (
            <li key={section.href}>
              <Link
                ref={current ? currentRef : undefined}
                href={section.href}
                aria-current={current ? "page" : undefined}
                className="group/tab flex flex-col gap-sm rounded-xs pt-sm whitespace-nowrap focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-navy-300"
              >
                <span
                  className={
                    current
                      ? "type-body-md-semibold text-text-primary"
                      : "type-body-md-medium text-text-secondary transition-colors duration-150 ease-out group-hover/tab:text-text-primary"
                  }
                >
                  {section.label}
                </span>
                <span
                  aria-hidden="true"
                  className={`h-[3px] rounded-full ${current ? "bg-brand-secondary" : "bg-border-default"}`}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
