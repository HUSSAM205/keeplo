import type { ReactNode } from "react";
import { productLabels, type Product } from "@/content/products";
import { ProductVisual } from "./ProductVisual";

/*
 * White panel inside the multi-product cards (carousel and mobile accordion):
 * visual, one-line summary, then problem and benefit.
 * "stacked": problem over benefit with a divider (mobile, Figma 238:9953).
 * "responsive": stacked on mobile, side by side from tablet (Figma carousel card).
 */
export function ProductDetails({
  product,
  layout,
  className = "",
  children,
}: {
  product: Product;
  layout: "stacked" | "responsive";
  className?: string;
  /** Extra content at the end of the panel (e.g. the accordion's button). */
  children?: ReactNode;
}) {
  const sideBySide = layout === "responsive";
  return (
    <div className={`flex flex-col gap-sm rounded-2xl bg-surface-primary p-md ${className}`}>
      <ProductVisual
        visual={product.visual}
        sizes="(min-width: 48rem) 328px, 286px"
        labelClassName="type-body-sm-medium"
        className={`h-[160px] shrink-0 ${sideBySide ? "md:h-[144px]" : ""}`}
      />
      <p className="type-body-md-medium text-text-primary">{product.summary}</p>
      <hr className="border-border-subtle" />
      <dl
        className={`flex flex-col gap-sm ${sideBySide ? "md:grid md:grid-cols-[1fr_1px_1fr] md:gap-md" : ""}`}
      >
        <div className="flex flex-col gap-2xs">
          <dt className="type-body-xs-semibold text-text-secondary">{productLabels.problem}</dt>
          <dd className="type-body-sm-regular text-text-primary">{product.problem}</dd>
        </div>
        <span
          aria-hidden="true"
          className={`h-px bg-border-subtle ${sideBySide ? "md:h-auto md:w-px" : ""}`}
        />
        <div className="flex flex-col gap-2xs">
          <dt className="type-body-xs-semibold text-text-secondary">{productLabels.benefit}</dt>
          <dd className="type-body-sm-regular text-text-primary">{product.benefit}</dd>
        </div>
      </dl>
      {children}
    </div>
  );
}

export const productAccents: Record<Product["accent"], string> = {
  coral: "bg-coral-100",
  navy: "bg-surface-tint-navy",
  gold: "bg-gold-100",
};

export const productIndex = (index: number) => `(${String(index + 1).padStart(2, "0")})`;
