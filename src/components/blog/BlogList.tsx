import { blogLabels, type BlogPost } from "@/content/blog";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { BlogCard } from "./BlogCard";

/*
 * Article grid (Figma "03 Articles": desktop 221:19135, mobile 221:19491):
 * three columns on desktop, two on tablet, one on mobile.
 * The Figma pagination is not built yet: it is only needed once there are
 * more posts than one page holds.
 */
export function BlogList({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) return null;

  return (
    <section aria-label={blogLabels.allPosts} className="relative">
      <RevealGroup className="layout-container pb-2xl max-md:px-lg md:pb-4xl lg:pb-5xl">
        <ul className="grid gap-2xl md:grid-cols-2 md:gap-x-xl lg:grid-cols-3 lg:gap-y-4xl">
          {posts.map((post, index) => (
            <li key={post.slug} data-reveal="" style={revealOrder(index)}>
              <BlogCard post={post} variant="list" headingLevel="h2" />
            </li>
          ))}
        </ul>
      </RevealGroup>
    </section>
  );
}
