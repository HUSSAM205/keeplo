import { productLabels, type Product } from "@/content/products";
import { ButtonLink } from "@/components/ui/Button";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { ProductVisual } from "./ProductVisual";

/*
 * Single-product layout (Figma "Product card: Keeplo Ring", desktop 196:10365,
 * mobile 202:15991): a navy card with the product name, index and sector tag,
 * and a white panel with the visual, a short description, problem / benefit
 * and a button to the product page.
 * Desktop: info on the right, visual on the left. Mobile/tablet: stacked.
 */
export function ProductFeature({ product }: { product: Product }) {
  return (
    <RevealGroup className="layout-container max-md:px-lg lg:max-w-[calc(1200px+2*var(--layout-margin))]">
      <article
        data-reveal=""
        style={revealOrder(2)}
        aria-labelledby={`product-${product.slug}`}
        className="flex flex-col gap-md rounded-3xl bg-surface-brand px-md py-lg lg:gap-xl lg:p-2xl"
      >
        <header className="flex items-center justify-between gap-xs">
          <h3 id={`product-${product.slug}`} className="flex items-start gap-sm">
            <span className="type-body-sm-semibold text-brand-tertiary lg:type-body-xl-medium">(01)</span>
            <span dir="ltr" className="type-button-lg text-text-inverse lg:type-english-heading-lg">
              {product.name}
            </span>
          </h3>
          <p className="shrink-0 rounded-full bg-brand-tertiary px-md py-2xs type-body-xs-medium text-text-primary lg:py-xs lg:type-body-sm-medium">
            {product.audience}
          </p>
        </header>

        <div className="flex flex-col gap-md rounded-2xl bg-surface-primary px-sm py-md lg:flex-row lg:gap-xl lg:p-xl">
          <div className="flex flex-col gap-xl px-xs pt-md lg:w-[400px] lg:shrink-0">
            <p className="type-body-xl-medium text-text-primary">{product.summary}</p>
            <hr className="border-border-subtle" />
            <dl className="grid grid-cols-2 gap-xl lg:grid-cols-1">
              <div className="flex flex-col gap-xs">
                <dt className="type-body-sm-semibold text-text-secondary">{productLabels.problem}</dt>
                <dd className="type-body-md-regular text-text-primary lg:type-body-lg-regular">{product.problem}</dd>
              </div>
              <div className="flex flex-col gap-xs">
                <dt className="type-body-sm-semibold text-text-secondary">{productLabels.benefit}</dt>
                <dd className="type-body-md-regular text-text-primary lg:type-body-lg-regular">{product.benefit}</dd>
              </div>
            </dl>
            <ButtonLink
              href={product.href}
              variant="special"
              size="md-lg"
              spread
              className="max-md:w-full md:self-start"
            >
              {productLabels.cta(product.name)}
            </ButtonLink>
          </div>

          <ProductVisual
            visual={product.visual}
            sizes="(min-width: 64rem) 664px, 100vw"
            labelClassName="type-body-md-medium"
            className="h-[200px] max-lg:order-first lg:h-[375px] lg:flex-1"
          />
        </div>
      </article>
    </RevealGroup>
  );
}
