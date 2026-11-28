import Image from "next/image";
import { blogPromoContent } from "@/content/blog";
import { productLabels, products } from "@/content/products";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { ButtonLink } from "@/components/ui/Button";
import { stylisticAlternates } from "@/lib/typography";

/*
 * Navy product banner closing both blog pages (Figma "04 Product promo":
 * desktop 221:19211, mobile 221:19567). Desktop: text on the right, the
 * product visual on the left, flush with the bottom edge. Mobile and tablet:
 * tag, title, visual, text, then the button (sized to its label; client request).
 * The visual is Keeplo Ring's mockup image (the same as its product card),
 * shown at its own ratio; a marked placeholder shows if it is removed.
 */
const ringVisual = products.find((product) => product.slug === "keeplo-ring")?.visual ?? null;

function Visual({ className, sizes }: { className: string; sizes: string }) {
  return (
    <div className={`relative place-items-center overflow-hidden bg-surface-brand-raised text-center ${className}`}>
      {ringVisual ? (
        <Image
          src={ringVisual.src}
          alt={ringVisual.alt}
          fill
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <span className="type-body-md-medium text-text-inverse-secondary">{productLabels.visualPlaceholder}</span>
      )}
    </div>
  );
}

export function BlogProductPromo() {
  const content = blogPromoContent;

  return (
    <section aria-labelledby="blog-promo-title" className="relative">
      <RevealGroup className="layout-container py-2xl max-md:px-lg md:pb-4xl lg:pt-0 lg:pb-5xl">
        <div className="flex flex-col rounded-2xl bg-surface-brand px-lg py-2xl md:px-2xl lg:flex-row lg:items-stretch lg:gap-2xl lg:rounded-3xl lg:px-4xl lg:pt-5xl lg:pb-0 xl:gap-5xl xl:px-5xl">
          <div className="flex flex-col items-start gap-md lg:min-w-0 lg:flex-1 lg:justify-center lg:gap-lg lg:pb-5xl">
            <p
              dir="ltr"
              data-reveal=""
              style={revealOrder(0)}
              className="rounded-full bg-brand-tertiary px-md py-2xs type-body-sm-regular text-text-primary"
            >
              {content.tag}
            </p>
            <h2
              id="blog-promo-title"
              data-reveal=""
              style={{ ...revealOrder(0), ...stylisticAlternates }}
              className="type-display-lg-bold text-text-inverse"
            >
              {content.title}
            </h2>
            <Visual className={`grid w-full rounded-xl lg:hidden ${ringVisual ? "aspect-[1600/906]" : "h-[200px] md:h-[280px]"}`} sizes="(min-width: 48rem) 690px, 100vw" />
            <p
              data-reveal=""
              style={revealOrder(1)}
              className="type-body-lg-regular text-text-inverse-secondary max-lg:mb-md"
            >
              {content.description}
            </p>
            <div data-reveal="" style={revealOrder(2)}>
              <ButtonLink href={content.action.href} variant="special" size="sm-md">
                {content.action.label}
              </ButtonLink>
            </div>
          </div>
          <Visual
            className={`hidden w-[47%] max-w-[520px] shrink-0 rounded-t-2xl lg:grid ${ringVisual ? "aspect-[1600/906] self-end" : "h-[388px]"}`}
            sizes="520px"
          />
        </div>
      </RevealGroup>
    </section>
  );
}
