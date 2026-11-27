import Image from "next/image";
import { productLabels, type ProductVisual as Visual } from "@/content/products";

/*
 * Product image area: the product's device mockups, fitted inside the grey
 * panel. Without an approved visual it shows the Figma placeholder: grey
 * panel, 1.5px dashed border, "عرض بصري للمنتج".
 */
export function ProductVisual({
  visual,
  className = "",
  labelClassName = "type-body-md-medium",
  sizes,
}: {
  visual: Visual | null;
  className?: string;
  labelClassName?: string;
  sizes: string;
}) {
  if (visual) {
    return (
      <div className={`relative overflow-hidden rounded-xl bg-surface-secondary ${className}`}>
        <Image src={visual.src} alt={visual.alt} fill sizes={sizes} className="object-contain p-md lg:p-xl" />
      </div>
    );
  }
  return (
    <div
      className={`grid place-items-center rounded-xl border-[1.5px] border-dashed border-border-strong bg-surface-secondary text-center text-text-tertiary ${className}`}
    >
      <span className={labelClassName}>{productLabels.visualPlaceholder}</span>
    </div>
  );
}
