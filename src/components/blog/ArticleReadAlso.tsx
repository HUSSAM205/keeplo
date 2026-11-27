import { blogLabels, type BlogPost } from "@/content/blog";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { ButtonLink } from "@/components/ui/Button";
import { stylisticAlternates } from "@/lib/typography";
import { BlogCard } from "./BlogCard";

/*
 * "اقرأ أيضًا" (Figma "03 Read also": desktop 221:19843, mobile 221:20082):
 * heading with a "عرض الكل" button, then up to three other articles.
 * Desktop: three columns. Mobile and tablet: a horizontal swipe row.
 */
export function ArticleReadAlso({ posts }: { posts: BlogPost[] }) {
  const shown = posts.slice(0, 3);
  if (shown.length === 0) return null;

  return (
    <section aria-labelledby="read-also-title" className="relative overflow-clip">
      <RevealGroup className="flex flex-col gap-lg py-2xl md:pb-4xl lg:gap-2xl lg:pt-0 lg:pb-5xl">
        <div className="layout-container flex items-center justify-between gap-md max-md:px-lg">
          <h2
            id="read-also-title"
            data-reveal=""
            style={{ ...revealOrder(0), ...stylisticAlternates }}
            className="type-display-lg-bold text-text-primary"
          >
            {blogLabels.readAlso}
          </h2>
          <div data-reveal="" style={revealOrder(0)}>
            <ButtonLink href={blogLabels.viewAll.href} variant="special" size="sm-md">
              {blogLabels.viewAll.label}
            </ButtonLink>
          </div>
        </div>

        <ul
          className={
            "flex snap-x snap-mandatory gap-md overflow-x-auto overscroll-x-contain px-lg py-xs [scroll-padding-inline:var(--spacing-lg)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden " +
            "md:px-(--layout-margin) md:[scroll-padding-inline:var(--layout-margin)] " +
            "lg:layout-container lg:grid lg:snap-none lg:grid-cols-3 lg:gap-xl lg:overflow-visible"
          }
        >
          {shown.map((post, index) => (
            <li
              key={post.slug}
              data-reveal=""
              style={revealOrder(index + 1)}
              className="w-[270px] shrink-0 snap-start md:w-[320px] lg:w-auto"
            >
              <BlogCard post={post} variant="list" />
            </li>
          ))}
        </ul>
      </RevealGroup>
    </section>
  );
}
