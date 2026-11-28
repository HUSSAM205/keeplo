import Image from "next/image";
import { productLabels, type ProductVisual as Visual } from "@/content/products";

/*
 * Product image area: the whole product mockup image, never cropped. Panels
 * differ in ratio, so the panel takes the image's own light backdrop (#F7F7F7,
 * no token) and the spare space blends in. Without an approved visual it shows the Figma placeholder: grey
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
      <div className={`relative overflow-hidden rounded-xl bg-[#f7f7f7] ${className}`}>
        <Image src={visual.src} alt={visual.alt} fill sizes={sizes} className="object-contain" />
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
