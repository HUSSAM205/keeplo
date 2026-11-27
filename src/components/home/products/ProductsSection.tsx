import { productsSectionContent } from "@/content/home";
import { products, type Product } from "@/content/products";
import { RevealGroup } from "@/components/motion/Reveal";
import { GridBackground } from "@/components/layout/GridBackground";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductFeature } from "./ProductFeature";
import { ProductCarousel } from "./ProductCarousel";
import { ProductAccordion } from "./ProductAccordion";

/*
 * "حلولنا" products section (Figma section-3: desktop 196:10357, mobile 202:15983).
 *
 * Data-driven: it reads src/content/products.ts and picks the layout from the
 * number of products, so adding a product needs no component changes.
 *   - 1 product:   ProductFeature, the large navy card ("version A").
 *   - 2+ products: ProductCarousel on tablet/desktop (Figma "Product carousel",
 *                  "version B") and ProductAccordion on mobile (Figma "Option B
 *                  (stacked)"). Both render; CSS shows the one for the width.
 */
export function ProductsSection({ items = products }: { items?: Product[] }) {
  const content = productsSectionContent;
  if (items.length === 0) return null;
  const single = items.length === 1;

  return (
    <section aria-labelledby="products-title" className="relative overflow-clip bg-surface-primary">
      <GridBackground />

      <div className="relative flex flex-col gap-2xl pt-2xl pb-2xl lg:pt-5xl lg:pb-6xl">
        <RevealGroup className="layout-container max-md:px-lg lg:max-w-[calc(1200px+2*var(--layout-margin))]">
          <SectionHeading
            id="products-title"
            eyebrow={content.eyebrow}
            heading={content.heading}
            description={content.description}
          />
        </RevealGroup>

        {single ? (
          <ProductFeature product={items[0]} />
        ) : (
          <>
            <div className="md:hidden">
              <ProductAccordion products={items} />
            </div>
            <div className="hidden md:block">
              <ProductCarousel products={items} />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
