import Link from "next/link";
import { blogPath, type BlogPost } from "@/content/blog";
import { stylisticAlternates } from "@/lib/typography";
import { BlogImageFrame } from "./BlogImageFrame";
import { BlogMeta } from "./BlogMeta";

/*
 * Article card. The whole card links to the article.
 * - "teaser" (Figma homepage "مقالات" section): image, category as plain
 *   text, title and excerpt. Image 240px tall on desktop, 146px on mobile.
 * - "list" (Figma "Article card" on the Blog and Blog Details pages): image,
 *   category chip with the date, title and excerpt. Image 252px tall on
 *   desktop, 197px on mobile.
 * Hover (client request, not in Figma): the card lifts 4px, the image zooms
 * in slightly inside its rounded frame and the title turns the main coral
 * (brand-secondary); 300ms ease-out. Reduced motion keeps only the colour
 * change.
 */
export function BlogCard({
  post,
  variant = "teaser",
  headingLevel = "h3",
}: {
  post: BlogPost;
  variant?: "teaser" | "list";
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const list = variant === "list";
  const titleHover = "transition-colors duration-300 ease-out group-hover/post:text-brand-secondary";

  return (
    <Link
      href={blogPath(post)}
      className={
        "group/post flex h-full flex-col rounded-xl transition-[translate] duration-300 ease-out hover:-translate-y-1 focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 " +
        (list ? "gap-xs lg:gap-sm" : "gap-sm lg:gap-lg")
      }
    >
      <BlogImageFrame
        image={post.image}
        sizes={list ? "(min-width: 64rem) 400px, (min-width: 48rem) 50vw, 100vw" : "(min-width: 64rem) 384px, 260px"}
        className={`rounded-xl ${list ? "h-[197px] lg:h-[252px]" : "h-[146px] lg:h-[240px]"}`}
        labelClassName={list ? "type-body-md-medium lg:type-body-lg-medium" : "type-body-md-medium"}
      />
      {list ? (
        <div className="flex flex-col gap-xs lg:gap-sm">
          <BlogMeta post={post} />
          <Heading style={stylisticAlternates} className={`type-display-xs-bold text-text-primary ${titleHover}`}>
            {post.title}
          </Heading>
          <p className="type-body-md-regular text-text-secondary lg:type-body-lg-regular">{post.excerpt}</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2xs lg:gap-xs">
          {post.category && <p className="type-body-sm-semibold text-text-tertiary">{post.category}</p>}
          <Heading className={`type-display-xs-bold text-text-primary ${titleHover}`}>{post.title}</Heading>
          <p className="type-body-sm-regular text-text-secondary lg:type-body-md-regular">{post.excerpt}</p>
        </div>
      )}
    </Link>
  );
}
