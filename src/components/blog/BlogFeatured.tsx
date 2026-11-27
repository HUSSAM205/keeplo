import Link from "next/link";
import { blogLabels, blogPath, type BlogPost } from "@/content/blog";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { stylisticAlternates } from "@/lib/typography";
import { BlogImageFrame } from "./BlogImageFrame";
import { BlogMeta } from "./BlogMeta";

/*
 * Featured article (Figma "02 Featured article": desktop 221:19088, mobile
 * 221:19480): the newest post in a large grey card. Desktop: text on the
 * right, image on the left. Mobile and tablet: image above the text.
 * The whole card links to the article, with the same hover as the list cards
 * (image zoom, coral title).
 */
export function BlogFeatured({ post }: { post: BlogPost }) {
  return (
    <section aria-label={blogLabels.featured} className="relative">
      <RevealGroup className="layout-container pt-xl pb-2xl max-md:px-lg md:pt-4xl md:pb-4xl lg:py-5xl">
        <Link
          href={blogPath(post)}
          data-reveal=""
          style={revealOrder(0)}
          className="group/post flex flex-col gap-lg rounded-2xl bg-surface-subtle p-md focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)] lg:flex-row lg:items-center lg:gap-2xl lg:rounded-3xl lg:p-xl xl:gap-5xl"
        >
          <div className="flex flex-col gap-sm pb-xs lg:min-w-0 lg:flex-1 lg:gap-md lg:px-xs lg:pb-0 xl:px-xl">
            <BlogMeta post={post} tone="strong" />
            <h2
              style={stylisticAlternates}
              className="type-display-md-bold text-text-primary transition-colors duration-300 ease-out group-hover/post:text-brand-secondary lg:type-display-lg-bold"
            >
              {post.title}
            </h2>
            <p className="type-body-lg-regular text-text-secondary">{post.excerpt}</p>
          </div>
          <BlogImageFrame
            image={post.image}
            priority
            sizes="(min-width: 64rem) 540px, 100vw"
            className="h-[180px] rounded-xl max-lg:order-first md:h-[280px] lg:h-[380px] lg:w-[46%] lg:max-w-[540px] lg:shrink-0 lg:rounded-2xl"
            labelClassName="type-body-md-medium lg:type-body-lg-medium"
          />
        </Link>
      </RevealGroup>
    </section>
  );
}
