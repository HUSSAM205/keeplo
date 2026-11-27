import { formatBlogDate, type BlogPost } from "@/content/blog";

/*
 * Category chip and publication date of an article (Figma "Meta"): gold chip
 * on the featured card and the article cover ("strong"), pale gold on the
 * list cards ("soft"). The chip and the date are each left out until the
 * post has them; with neither, nothing renders.
 */
export function BlogMeta({
  post,
  tone = "soft",
  className = "",
}: {
  post: Pick<BlogPost, "category" | "publishedAt">;
  tone?: "soft" | "strong";
  className?: string;
}) {
  if (!post.category && !post.publishedAt) return null;
  return (
    <p className={`flex flex-wrap items-center gap-sm ${className}`}>
      {post.category && (
        <span
          className={`rounded-full px-sm py-2xs type-body-xs-semibold text-text-primary ${tone === "strong" ? "bg-brand-tertiary" : "bg-gold-50"}`}
        >
          {post.category}
        </span>
      )}
      {post.publishedAt && (
        <time dateTime={post.publishedAt} className="type-body-sm-regular text-text-tertiary">
          {formatBlogDate(post.publishedAt)}
        </time>
      )}
    </p>
  );
}
