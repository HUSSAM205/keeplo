import { blogSectionContent } from "@/content/home";
import { blogPosts, type BlogPost } from "@/content/blog";
import { BlogCard } from "@/components/blog/BlogCard";
import { GridBackground } from "@/components/layout/GridBackground";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

/*
 * "مقالات" blog teaser (Figma "Reveal / Blog" desktop, mobile 202:16112).
 * Desktop: three articles side by side, button below on the right.
 * Mobile/tablet: articles in a horizontal swipe row, full-width button.
 * Reveal order follows the Figma "Reveal / Blog" steps: heading, the three
 * articles one by one, then the button.
 */
export function BlogTeaser({ posts = blogPosts }: { posts?: BlogPost[] }) {
  const content = blogSectionContent;
  const shown = posts.slice(0, content.count);
  if (shown.length === 0) return null;

  return (
    <section aria-labelledby="blog-title" className="relative overflow-clip bg-surface-primary">
      <GridBackground />

      <RevealGroup className="relative flex flex-col gap-2xl py-2xl lg:gap-4xl lg:py-4xl">
        <div className="layout-container max-md:px-lg lg:max-w-[calc(1200px+2*var(--layout-margin))]">
          <SectionHeading id="blog-title" size="xl" eyebrow={content.eyebrow} heading={content.heading} description={content.description} />
        </div>

        {/* Mobile/tablet: swipe row from the right edge; desktop: 3-column grid. */}
        <ul
          className={
            "flex snap-x snap-mandatory gap-md overflow-x-auto overscroll-x-contain px-lg [scroll-padding-inline:var(--spacing-lg)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden " +
            "md:px-(--layout-margin) md:[scroll-padding-inline:var(--layout-margin)] " +
            "lg:layout-container lg:grid lg:max-w-[calc(1200px+2*var(--layout-margin))] lg:snap-none lg:grid-cols-3 lg:gap-xl lg:overflow-visible"
          }
        >
          {shown.map((post, index) => (
            <li
              key={post.slug}
              data-reveal=""
              style={revealOrder(index + 2)}
              className="w-[260px] shrink-0 snap-start md:w-[300px] lg:w-auto"
            >
              <BlogCard post={post} />
            </li>
          ))}
        </ul>

        <div
          data-reveal=""
          style={revealOrder(shown.length + 2)}
          className="layout-container flex max-md:px-lg lg:max-w-[calc(1200px+2*var(--layout-margin))]"
        >
          <ButtonLink href={content.action.href} variant="secondary" size="md-lg" className="max-md:w-full">
            {content.action.label}
          </ButtonLink>
        </div>
      </RevealGroup>
    </section>
  );
}
