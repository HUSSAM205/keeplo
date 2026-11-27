import { solutionsProducts } from "@/content/products";
import { solutionsProductsContent, solutionsSectionIds } from "@/content/solutions";
import { GridBackground } from "@/components/layout/GridBackground";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { ProductAccordion } from "@/components/home/products/ProductAccordion";
import { ProductCarousel } from "@/components/home/products/ProductCarousel";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { stylisticAlternates } from "@/lib/typography";

/*
 * "منتجاتنا" products section (Figma "02 Our products": desktop 238:3440,
 * mobile 238:9710). Reuses the homepage product cards:
 *   - mobile: ProductAccordion, stacked cards with one open at a time
 *     (Figma annotation "Product cards: one open at a time" 376:19612);
 *   - tablet/desktop: ProductCarousel (Figma "Product carousel").
 * Both render; CSS shows the one for the width. The hero's scroll cue lands here.
 */
export function SolutionsProducts() {
  const content = solutionsProductsContent;

  return (
    <section
      id={solutionsSectionIds.products}
      aria-labelledby="solutions-products-title"
      className="relative scroll-mt-[72px] overflow-clip md:scroll-mt-[96px]"
    >
      <GridBackground />

      <div className="relative flex flex-col gap-xl pt-md pb-2xl md:gap-2xl md:pt-xl md:pb-4xl lg:pt-2xl lg:pb-5xl">
        <RevealGroup className="layout-container flex flex-col gap-md max-md:px-lg">
          <Eyebrow style={revealOrder(0)}>{content.eyebrow}</Eyebrow>
          <h2
            id="solutions-products-title"
            data-reveal=""
            style={{ ...revealOrder(0), ...stylisticAlternates }}
            className="type-display-xl-bold text-text-primary"
          >
            {content.heading}
          </h2>
        </RevealGroup>

        <div className="md:hidden">
          <ProductAccordion products={solutionsProducts} />
        </div>
        <div className="hidden md:block">
          <ProductCarousel products={solutionsProducts} />
        </div>
      </div>
    </section>
  );
}
