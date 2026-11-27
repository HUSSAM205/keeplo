import Link from "next/link";
import type { NavLink } from "@/content/navigation";
import { portalA11y } from "@/content/portal";

/*
 * Figma "Breadcrumb" (Depth=2 / 3): coral parent links, "/" separators and
 * the current page in semibold.
 */
export function Breadcrumb({ parents, current }: { parents: NavLink[]; current: string }) {
  return (
    <nav aria-label={portalA11y.breadcrumb}>
      <ol className="flex flex-wrap items-center gap-xs type-body-sm-regular">
        {parents.map((parent) => (
          <li key={parent.href} className="flex items-center gap-xs">
            <Link
              href={parent.href}
              className="rounded-xs text-text-link hover:text-coral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800"
            >
              <span dir="auto">{parent.label}</span>
            </Link>
            <span aria-hidden="true" className="text-text-tertiary">
              /
            </span>
          </li>
        ))}
        <li aria-current="page" className="type-body-sm-semibold text-text-primary">
          <span dir="auto">{current}</span>
        </li>
      </ol>
    </nav>
  );
}
