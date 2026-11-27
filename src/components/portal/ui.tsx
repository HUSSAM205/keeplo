import type { ReactNode } from "react";
import { SmallCheckIcon } from "@/components/ui/icons";

/*
 * Small building blocks shared by the portal pages, from the Figma portal
 * frames and the "Badge" / "Alert" components.
 */

/** White card: 24px radius, 1px border; 24px padding on desktop, 20px on mobile. */
export const portalCardClass = "rounded-2xl border border-border-default bg-surface-primary p-lg lg:p-xl";

/** Section title above the cards (Figma Display/xs). */
export const portalSectionTitleClass = "type-display-xs-bold text-text-primary";

/** Coral text link (Figma Body/sm SemiBold, text/link). */
export const portalLinkClass =
  "inline-flex items-center gap-2xs rounded-xs type-body-sm-semibold text-text-link transition-colors duration-150 ease-out hover:text-coral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800";

/** Thin divider (border/subtle). */
export function Divider({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`h-px shrink-0 bg-border-subtle ${className}`} />;
}

export type BadgeTone = "success" | "warning" | "neutral" | "error";

const badgeTones: Record<BadgeTone, string> = {
  success: "bg-success-50 text-status-success",
  warning: "bg-gold-100 text-gold-800",
  neutral: "bg-surface-subtle text-text-secondary",
  error: "bg-error-50 text-status-error",
};

/** Figma "Badge": pill with a 6px dot before the label. */
export function Badge({ tone, children }: { tone: BadgeTone; children: ReactNode }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-xs rounded-full px-sm py-2xs type-body-xs-semibold ${badgeTones[tone]}`}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}

/** Figma "Alert" (error): a failure message shown above the page content. */
export function ErrorAlert({ children }: { children: ReactNode }) {
  return (
    <div role="alert" className="flex items-center gap-sm rounded-lg border border-error-200 bg-error-50 px-md py-sm">
      <span
        aria-hidden="true"
        className="grid size-xl shrink-0 place-items-center rounded-full bg-status-error text-text-inverse"
      >
        <svg viewBox="0 0 24 24" className="size-6" focusable="false">
          <path d="M12 7v6M12 16.5v.5" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
        </svg>
      </span>
      <p className="type-body-sm-semibold text-status-error">{children}</p>
    </div>
  );
}

/** Figma "Alert" (success): a confirmation shown above the page content. */
export function SuccessAlert({ children }: { children: ReactNode }) {
  return (
    <div
      role="status"
      className="flex items-center gap-sm rounded-lg border border-success-200 bg-success-50 px-md py-sm"
    >
      <span aria-hidden="true" className="grid size-xl shrink-0 place-items-center rounded-full bg-status-success">
        <SmallCheckIcon className="h-[7px] w-2.5 text-text-inverse" />
      </span>
      <p className="type-body-sm-semibold text-status-success">{children}</p>
    </div>
  );
}

/**
 * Hidden live region for server field errors (useAuthForm `announcement`):
 * an error can land on the field that already has focus (submitted with
 * Enter), which screen readers wouldn't read again.
 */
export function FormAnnouncement({ message }: { message?: string }) {
  return (
    <p role="status" aria-live="polite" className="sr-only">
      {message}
    </p>
  );
}

/** Page title and supporting line at the top of a portal page (Figma "Page heading"). */
export function PageHeading({ id, title, subtitle }: { id: string; title: string; subtitle?: string }) {
  return (
    <div className="flex flex-col gap-2xs">
      <h2 id={id} className={portalSectionTitleClass}>
        {title}
      </h2>
      {subtitle && <p className="type-body-md-regular text-text-secondary">{subtitle}</p>}
    </div>
  );
}

/** Card title (Figma Body/lg SemiBold). */
export const portalCardTitleClass = "type-body-lg-semibold text-text-primary";

/** Amount followed by "ر.س" in pure Thmanyah, which draws it as the riyal symbol (as in Figma). */
export function Amount({ value, currency }: { value: string; currency: string }) {
  return (
    <span className="whitespace-nowrap">
      {value && <span dir="ltr">{value}</span>}
      {value && " "}
      <span className="font-(family-name:--font-stack-display-pure) font-light">{currency}</span>
    </span>
  );
}

/** Page content under the portal header: 1200px wide on desktop, 40/96px above/below (24/40 on mobile). */
export const portalContentClass =
  "mx-auto flex max-w-[1264px] flex-col gap-md px-lg pt-xl pb-3xl md:px-2xl md:pt-2xl md:pb-6xl lg:gap-xl lg:pt-3xl lg:pb-7xl";

/** Desktop two columns: main 780 at the start, side 396 at the end; stacked below lg. */
export const portalColumnsClass = "grid gap-md lg:grid-cols-[minmax(0,780fr)_minmax(0,396fr)] lg:items-start lg:gap-xl";
