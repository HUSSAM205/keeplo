import { navItems, routes } from "@/content/navigation";
import type { Crumb } from "@/lib/structured-data";

/*
 * Breadcrumb trails for structured data, named with the navbar's own labels
 * so they always match what visitors see.
 */

/** Label of a plain navbar link, or of a dropdown entry, for this href. */
function linkLabel(href: string): string {
  for (const item of navItems) {
    if (item.type === "dropdown") {
      const child = item.items.find((entry) => entry.href === href);
      if (child) return child.label;
    } else if (item.href === href) {
      return item.label;
    }
  }
  throw new Error(`No navbar link for ${href}`);
}

/** Label of the navbar dropdown that contains this href ("حلولنا" for products). */
function dropdownLabel(childHref: string): string {
  const dropdown = navItems.find(
    (item) => item.type === "dropdown" && item.items.some((entry) => entry.href === childHref),
  );
  if (!dropdown) throw new Error(`No navbar dropdown for ${childHref}`);
  return dropdown.label;
}

const home: Crumb = { name: linkLabel(routes.home), path: routes.home };

export const ringBreadcrumbs: Crumb[] = [
  home,
  { name: dropdownLabel(routes.keeploRing), path: routes.solutions },
  { name: linkLabel(routes.keeploRing), path: routes.keeploRing },
];

export const blogBreadcrumbs: Crumb[] = [home, { name: linkLabel(routes.blog), path: routes.blog }];
