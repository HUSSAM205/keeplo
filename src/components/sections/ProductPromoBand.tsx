import Image from "next/image";
import type { PromoBandContent } from "@/content/keeplo-ring";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { ButtonLink } from "@/components/ui/Button";

/*
 * Full-width navy product band closing a product page (Figma "08 Product
 * promo": desktop 363:19744, mobile 338:16484). A separate component from the
 * blog's card-style promo (client decision): edge to edge, top corners
 * rounded (32px), two buttons, light tag. Content comes in as data
 * (PromoBandContent), so other product pages can reuse it.
 *
 * Desktop (lg+): text at the start (right), bottom-aligned, the product image
 * at the end (left), flush with the bottom edge. Below lg: text and buttons,
 * then the image, at its own ratio so nothing is cropped (a marked
 * placeholder, 240 / 380px tall, when there is no image).
 */
export function ProductPromoBand({ content, id = "product-promo" }: { content: PromoBandContent; id?: string }) {
  return (
    <section aria-labelledby={`${id}-title`} className="relative">
      <RevealGroup
        className={
          "flex flex-col gap-xl rounded-t-3xl bg-surface-brand px-md pt-3xl pb-3xl " +
          "md:px-(--layout-margin) lg:flex-row lg:items-end lg:justify-between lg:gap-5xl lg:pt-5xl lg:pb-0"
        }
      >
        <div className="flex flex-col items-start gap-md lg:max-w-[520px] lg:flex-1 lg:pb-5xl">
          <p
            dir="ltr"
            data-reveal=""
            style={revealOrder(0)}
            className="rounded-full bg-ring-surface-card px-sm py-2xs type-body-sm-semibold text-text-primary"
          >
            {content.tag}
          </p>
          <h2
            id={`${id}-title`}
            data-reveal=""
            style={revealOrder(0)}
            className="type-display-sm-bold text-text-inverse lg:type-display-lg-bold"
          >
            {content.title}
          </h2>
          <p
            data-reveal=""
            style={revealOrder(1)}
            className="type-body-md-regular text-text-inverse-secondary lg:type-body-lg-regular"
          >
            {content.description}
          </p>
          <div
            data-reveal=""
            style={revealOrder(2)}
            className="grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,10.25rem),1fr))] gap-sm md:flex md:w-auto"
          >
            <ButtonLink href={content.primaryAction.href} variant="primary" size="md-lg">
              {content.primaryAction.label}
            </ButtonLink>
            <ButtonLink href={content.secondaryAction.href} variant="secondaryInverse" size="md-lg">
              {content.secondaryAction.label}
            </ButtonLink>
          </div>
        </div>

        {/* Product image, flush with the bottom on desktop (Figma 560 wide). */}
        <div
          data-reveal=""
          style={revealOrder(3)}
          className={
            "relative grid w-full shrink-0 place-items-center overflow-hidden rounded-t-2xl bg-surface-brand-raised text-center lg:w-[min(560px,45%)] " +
            (content.image ? "aspect-[1600/906]" : "h-60 lg:h-[380px]")
          }
        >
          {content.image ? (
            <Image src={content.image.src} alt={content.image.alt} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          ) : (
            <span className="px-md type-body-sm-medium text-text-inverse-secondary">{content.imagePlaceholder}</span>
          )}
        </div>
      </RevealGroup>
    </section>
  );
}
