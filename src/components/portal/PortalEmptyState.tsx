import { ButtonLink } from "@/components/ui/Button";
import type { NavLink } from "@/content/navigation";
import { ProductIcon } from "./SubscriptionSummaryCard";

/*
 * Empty state card. Only drawn as wireframes (Figma "wireframe" page:
 * 11:2469, 11:2558, 11:2654); restyled with the portal cards, the product
 * mark tile and the site buttons (client decision, 2026-11-19, pending
 * design review). Copy is the wireframe copy.
 */
export function PortalEmptyState({
  title,
  text,
  primary,
  secondary,
  headingLevel: Heading = "h2",
}: {
  title: string;
  text: string;
  primary: NavLink;
  secondary: NavLink;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <div className="flex flex-col items-center gap-xl rounded-2xl border border-border-default bg-surface-primary px-lg py-4xl text-center md:py-5xl">
      <ProductIcon />
      <div className="flex flex-col gap-xs">
        <Heading className="type-body-xl-bold text-text-primary">{title}</Heading>
        <p className="type-body-md-regular text-text-secondary">{text}</p>
      </div>
      <div className="flex w-full flex-col gap-xs md:w-auto md:flex-row md:gap-sm">
        <ButtonLink href={primary.href} variant="primary" size="sm-md">
          {primary.label}
        </ButtonLink>
        <ButtonLink href={secondary.href} variant="secondary" size="sm-md">
          {secondary.label}
        </ButtonLink>
      </div>
    </div>
  );
}
