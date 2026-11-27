"use client";

import { useId, useRef, useState } from "react";
import { productLabels, type Product } from "@/content/products";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { ButtonLink } from "@/components/ui/Button";
import { ProductDetails, productAccents, productIndex } from "./ProductDetails";

/*
 * Mobile layout for 2+ products: stacked cards that work as an accordion
 * (Figma "Our Solutions · Option B (stacked)" 238:9710 and the annotation
 * "Product cards: one open at a time").
 * - Card 01 is open on load; opening a card closes the open one.
 * - Height grows/shrinks and the panel fades, 300ms ease-in-out; the chevron
 *   turns 180deg in sync. Tapping the open card closes it.
 * - If the tapped card would slide up out of view, the page scrolls so its
 *   header sits just below the navbar.
 * - Reduced motion: opens and closes instantly.
 * - The open panel ends with an "اكتشف <name>" button to the product page.
 */

const TRANSITION_MS = 300;
/** Mobile navbar: 8px offset + 58px bar, plus a little breathing room. */
const NAVBAR_CLEARANCE = 80;

export function ProductAccordion({ products }: { products: Product[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const toggle = (index: number) => {
    const opening = open !== index;
    setOpen(opening ? index : null);
    if (!opening) return;
    // After the heights settle, bring the opened card's header back into view if needed.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(
      () => {
        const card = cardRefs.current[index];
        if (!card) return;
        const top = card.getBoundingClientRect().top;
        if (top < NAVBAR_CLEARANCE) {
          window.scrollBy({ top: top - NAVBAR_CLEARANCE, behavior: reduce ? "instant" : "smooth" });
        }
      },
      reduce ? 0 : TRANSITION_MS,
    );
  };

  return (
    <RevealGroup className="layout-container max-md:px-lg">
      <ul className="flex flex-col gap-sm">
        {products.map((product, index) => {
          const isOpen = open === index;
          const panelId = `${baseId}-panel-${index}`;
          return (
            <li key={product.slug} data-reveal="" style={revealOrder(index + 2)}>
              <article
                ref={(node) => {
                  cardRefs.current[index] = node;
                }}
                className={`flex flex-col rounded-3xl p-md ${productAccents[product.accent]}`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(index)}
                    className="flex w-full items-center justify-between gap-sm rounded-2xl text-start focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)]"
                  >
                    <span className="flex items-start gap-xs">
                      <span className="type-body-sm-medium text-text-brand">{productIndex(index)}</span>
                      <span className="flex flex-col gap-2xs">
                        <span dir="ltr" className="self-start type-display-xs-bold text-text-primary">
                          {product.name}
                        </span>
                        <span className="type-body-sm-regular text-text-secondary">{product.tagline}</span>
                      </span>
                    </span>
                    <span className="sr-only">{productLabels.toggle(product.name)}</span>
                    <span
                      aria-hidden="true"
                      className={
                        "grid size-2xl shrink-0 place-items-center rounded-full bg-surface-primary text-text-primary transition-[rotate] duration-300 ease-in-out motion-reduce:transition-none " +
                        (isOpen ? "rotate-180" : "")
                      }
                    >
                      <svg viewBox="0 0 12 6" className="h-1.5 w-3" aria-hidden="true">
                        <path d="m1 1 5 4 5-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </button>
                </h3>

                {/* Height animates via grid rows (0fr <-> 1fr); the panel fades with it. */}
                <div
                  id={panelId}
                  inert={!isOpen}
                  className={
                    "grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none " +
                    (isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")
                  }
                >
                  <div className="min-h-0 overflow-hidden">
                    <ProductDetails product={product} layout="stacked" className="mt-sm">
                      {/* Link to the product page (accordion only; client request, added to Figma too). */}
                      <ButtonLink
                        href={product.href}
                        variant="special"
                        size="md"
                        spread
                        className="w-full"
                      >
                        {productLabels.cta(product.name)}
                      </ButtonLink>
                    </ProductDetails>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </RevealGroup>
  );
}
