import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridBackground } from "@/components/layout/GridBackground";
import { ArticleCover } from "@/components/blog/ArticleCover";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { ArticleReadAlso } from "@/components/blog/ArticleReadAlso";
import { BlogProductPromo } from "@/components/blog/BlogProductPromo";
import { absoluteUrl } from "@/config/site";
import { blogPath, blogPosts } from "@/content/blog";
import { createPageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogBreadcrumbs } from "@/lib/breadcrumbs";
import { blogPostingSchema, breadcrumbSchema } from "@/lib/structured-data";

type Props = { params: Promise<{ slug: string }> };

const findPost = (slug: string) => blogPosts.find((post) => post.slug === slug);

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) return {};
  return createPageMetadata({
    path: blogPath(post),
    title: post.title,
    description: post.excerpt,
    noIndex: post.placeholder,
    article: { publishedTime: post.placeholder ? undefined : post.publishedAt },
  });
}

/** Reads the slug (request data under `cacheComponents`), so it renders inside <Suspense>. */
async function Article({ params }: Props) {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) notFound();

  const others = blogPosts.filter((other) => other.slug !== post.slug);
  const path = blogPath(post);

  return (
    <main id="main-content" className="relative flex-1 overflow-clip">
      {/* Placeholder posts get no structured data (they are also noindex). */}
      {!post.placeholder && (
        <JsonLd
          data={[blogPostingSchema(post, path), breadcrumbSchema([...blogBreadcrumbs, { name: post.title, path }])]}
        />
      )}
      <GridBackground />
      <article className="relative">
        <ArticleCover post={post} />
        <ArticleBody post={post} shareUrl={absoluteUrl(path)} />
      </article>
      <ArticleReadAlso posts={others} />
      <BlogProductPromo />
    </main>
  );
}

export default function BlogArticlePage({ params }: Props) {
  return (
    <>
      <Navbar />
      <Suspense fallback={<main id="main-content" className="flex-1" />}>
        <Article params={params} />
      </Suspense>
      <Footer />
    </>
  );
}
