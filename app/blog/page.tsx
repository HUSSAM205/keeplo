import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridBackground } from "@/components/layout/GridBackground";
import { BlogHeader } from "@/components/blog/BlogHeader";
import { BlogFeatured } from "@/components/blog/BlogFeatured";
import { BlogList } from "@/components/blog/BlogList";
import { BlogProductPromo } from "@/components/blog/BlogProductPromo";
import { blogMeta, blogPosts } from "@/content/blog";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  path: "/blog",
  title: blogMeta.title,
  description: blogMeta.description,
});

export default function BlogPage() {
  // The newest post is featured; the rest fill the grid.
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <BlogHeader />
        <div className="relative overflow-clip">
          <GridBackground />
          {featured && <BlogFeatured post={featured} />}
          <BlogList posts={rest} />
          <BlogProductPromo />
        </div>
      </main>
      <Footer />
    </>
  );
}
