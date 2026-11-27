import Image from "next/image";
import { blogLabels, type BlogImage } from "@/content/blog";

/*
 * Article image area: the approved image, or the Figma placeholder (grey
 * panel, 1.5px dashed border, "صورة المقال") until one exists.
 * Inside a `group/post` link the content zooms in slightly on hover.
 */
const zoom =
  "transition-[scale] duration-300 ease-out group-hover/post:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover/post:scale-100";

export function BlogImageFrame({
  image,
  sizes,
  className = "",
  labelClassName = "type-body-md-medium",
  priority = false,
}: {
  image: BlogImage | null;
  /** `sizes` for the responsive image. */
  sizes: string;
  /** Height, width and radius of the frame. */
  className?: string;
  labelClassName?: string;
  priority?: boolean;
}) {
  if (image) {
    return (
      <div className={`relative overflow-hidden bg-surface-secondary ${className}`}>
        <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className={`object-cover ${zoom}`} />
      </div>
    );
  }
  return (
    <div className={`overflow-hidden border-[1.5px] border-dashed border-border-strong bg-surface-secondary ${className}`}>
      <div className={`grid size-full place-items-center ${zoom}`}>
        <span className={`${labelClassName} text-text-tertiary`}>{blogLabels.imagePlaceholder}</span>
      </div>
    </div>
  );
}
