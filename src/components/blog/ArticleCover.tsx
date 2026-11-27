import Image from "next/image";
import { blogLabels, type BlogPost } from "@/content/blog";
import { stylisticAlternates } from "@/lib/typography";
import { BlogMeta } from "./BlogMeta";

/*
 * Article cover (Figma "01 Cover": desktop 221:19788, mobile 221:20027): the
 * cover image as a large rounded panel with the category, date and H1 at its
 * bottom. Desktop and tablet: inset from the page edges, fully rounded.
 * Mobile: edge to edge, rounded at the bottom only. The navbar floats over it.
 * Tablet keeps the mobile title size (40/56; client request).
 * Without an approved image the grey panel shows "صورة المقال"; with one, a
 * soft light veil sits between the photo and the text.
 */
export function ArticleCover({ post }: { post: BlogPost }) {
  return (
    <header className="md:px-xl md:pt-md">
      <div className="relative isolate flex min-h-[440px] flex-col justify-end gap-sm overflow-hidden rounded-b-2xl bg-surface-secondary px-lg pt-[120px] pb-2xl md:min-h-[560px] md:gap-md md:rounded-3xl md:px-2xl md:pb-4xl lg:min-h-[640px] lg:px-7xl lg:pb-5xl">
        {post.image ? (
          <>
            <Image src={post.image.src} alt={post.image.alt} fill priority sizes="100vw" className="-z-20 object-cover" />
            {/* Soft light veil (client request), stronger behind the title, so the navy text stays readable on any photo. */}
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-linear-to-t from-surface-primary/90 via-surface-primary/60 to-surface-primary/30"
            />
          </>
        ) : (
          <p className="absolute inset-x-0 top-[170px] -z-10 text-center type-body-md-medium text-text-primary md:top-[230px] lg:top-[260px] lg:type-body-lg-medium">
            {blogLabels.imagePlaceholder}
          </p>
        )}
        <BlogMeta post={post} tone="strong" />
        <h1 style={stylisticAlternates} className="max-w-[700px] type-display-xl-bold text-text-primary md:max-lg:text-[2.5rem] md:max-lg:leading-[3.5rem]">
          {post.title}
        </h1>
      </div>
    </header>
  );
}
