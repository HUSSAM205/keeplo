import type { PolicyBlock, PolicyPageContent } from "@/content/policies";
import { GridBackground } from "@/components/layout/GridBackground";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { HeroBand } from "@/components/sections/HeroBand";
import { stylisticAlternates } from "@/lib/typography";

/*
 * Shared layout of the three policy pages. No Figma frame exists; the layout
 * was approved by the client (2026-11-20): the inner-page navy hero band with
 * the centred H1 (as on the Blog page), then one 880px text column on the
 * page grid using the blog article typography (Figma "02 Article body").
 *
 * The body is split into sections at each H2; each section reveals on its
 * own (heading first, then its text), so long pages don't wait on one
 * stagger.
 */

function Block({ block, order }: { block: PolicyBlock; order: number }) {
  const reveal = { "data-reveal": "", style: revealOrder(order) };
  switch (block.type) {
    case "heading":
      return (
        <h2 {...reveal} style={{ ...reveal.style, ...stylisticAlternates }} className="type-display-sm-bold text-text-primary">
          {block.text}
        </h2>
      );
    case "subheading":
      return (
        <h3 {...reveal} className="type-body-xl-semibold text-text-primary">
          {block.text}
        </h3>
      );
    case "paragraph":
      return (
        <p {...reveal} className="type-body-lg-regular text-text-secondary">
          {block.text}
        </p>
      );
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List {...reveal} className="flex flex-col gap-xs">
          {block.items.map((item, index) => (
            <li key={index} className="flex gap-sm type-body-lg-regular text-text-secondary">
              <span aria-hidden="true" className="shrink-0 type-body-lg-semibold text-brand-secondary">
                {block.ordered ? `${index + 1}.` : "•"}
              </span>
              {item}
            </li>
          ))}
        </List>
      );
    }
    case "placeholder":
      return (
        <p
          {...reveal}
          className="rounded-lg border-2 border-dashed border-border-default px-lg py-xl text-center type-body-lg-medium text-text-tertiary"
        >
          {block.text}
        </p>
      );
  }
}

/** Groups blocks into sections that each start at an H2. */
function toSections(body: PolicyBlock[]) {
  const sections: PolicyBlock[][] = [];
  for (const block of body) {
    if (block.type === "heading" || sections.length === 0) sections.push([]);
    sections[sections.length - 1].push(block);
  }
  return sections;
}

export function PolicyPage({ content }: { content: PolicyPageContent }) {
  return (
    <main id="main-content" className="flex-1">
      <section aria-labelledby="policy-title" className="relative isolate overflow-clip @container">
        <HeroBand watermarkClassName="top-[92px] -left-[120px] w-[300px] opacity-20 md:top-[70px] md:-left-40 md:w-[640px]" />
        <RevealGroup className="layout-container flex flex-col items-center pt-[120px] pb-[80px] text-center max-md:px-lg md:pt-[185px] md:pb-[144px]">
          <h1
            id="policy-title"
            data-reveal=""
            style={{ ...revealOrder(0), ...stylisticAlternates }}
            className="max-w-[880px] type-display-2xl-bold text-balance text-text-inverse"
          >
            {content.title}
          </h1>
        </RevealGroup>
      </section>

      <div className="relative overflow-clip">
        <GridBackground />
        <div className="layout-container relative py-2xl max-md:px-lg md:py-4xl lg:py-5xl">
          <div className="mx-auto flex max-w-[880px] flex-col gap-2xl">
            {toSections(content.body).map((section, index) => (
              <RevealGroup key={index} className="flex flex-col gap-lg">
                {section.map((block, blockIndex) => (
                  <Block key={blockIndex} block={block} order={Math.min(blockIndex, 1)} />
                ))}
              </RevealGroup>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
