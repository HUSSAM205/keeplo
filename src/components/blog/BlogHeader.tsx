import { blogPageContent } from "@/content/blog";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { HeroBand } from "@/components/sections/HeroBand";
import { stylisticAlternates } from "@/lib/typography";

/*
 * Blog page header (Figma "01 Header": desktop 221:19068, mobile 221:19471):
 * the shared navy hero band with a centred title and subtitle. In the H1,
 * "مدونة" uses the Arabic display font and "Keeplo" the English one, as drawn.
 * The navbar floats over the top.
 */
export function BlogHeader() {
  const content = blogPageContent;

  return (
    <section aria-labelledby="blog-page-title" className="relative isolate overflow-clip @container">
      <HeroBand watermarkClassName="top-[92px] -left-[120px] w-[300px] opacity-20 md:top-[70px] md:-left-40 md:w-[640px]" />

      <RevealGroup className="layout-container flex flex-col items-center gap-xs pt-[120px] pb-[80px] text-center max-md:px-lg md:gap-md md:pt-[185px] md:pb-[144px]">
        <h1
          id="blog-page-title"
          data-reveal=""
          style={{ ...revealOrder(0), ...stylisticAlternates }}
          className="type-display-2xl-bold text-text-inverse"
        >
          {content.title.arabic}{" "}
          <span dir="ltr" style={{ fontFamily: "var(--font-stack-english)", fontWeight: 600 }}>
            {content.title.brand}
          </span>
        </h1>
        <p data-reveal="" style={revealOrder(1)} className="type-body-xl-regular text-text-inverse-secondary">
          {content.subtitle}
        </p>
      </RevealGroup>
    </section>
  );
}
