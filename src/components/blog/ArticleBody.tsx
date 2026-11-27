import type { BlogBlock, BlogPost } from "@/content/blog";
import { stylisticAlternates } from "@/lib/typography";
import { ArticleShare } from "./ArticleShare";

/*
 * Article text (Figma "02 Article body": desktop 221:19796, mobile
 * 221:20035): one 880px column with a lede, paragraphs, numbered headings,
 * numbered lists with coral numbers (or bulleted lists with coral dots) and
 * "solution" lines, then a divider and
 * the share row. Blocks come from the post's typed `body`.
 */
function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "lede":
      return <p className="type-body-xl-medium text-text-primary">{block.text}</p>;
    case "paragraph":
      return <p className="type-body-lg-regular text-text-secondary">{block.text}</p>;
    case "heading":
      return (
        <h2 style={stylisticAlternates} className="type-display-sm-bold text-text-primary">
          {block.text}
        </h2>
      );
    case "subheading":
      return (
        <h3 style={stylisticAlternates} className="type-display-xs-bold text-text-primary">
          {block.text}
        </h3>
      );
    case "list": {
      const bullets = block.style === "bullet";
      const List = bullets ? "ul" : "ol";
      return (
        <List className="flex flex-col gap-xs">
          {block.items.map((item, index) => (
            <li key={index} className="flex gap-sm type-body-lg-regular text-text-secondary">
              {bullets ? (
                // Coral dot, centred on the first line of text.
                <span aria-hidden="true" className="mt-[0.75em] size-1.5 shrink-0 rounded-full bg-brand-secondary" />
              ) : (
                <span aria-hidden="true" className="shrink-0 type-body-lg-semibold text-brand-secondary">
                  {index + 1}.
                </span>
              )}
              {item}
            </li>
          ))}
        </List>
      );
    }
    case "callout":
      return <p className="rounded-lg px-lg py-md type-body-lg-medium text-text-primary">{block.text}</p>;
  }
}

export function ArticleBody({ post, shareUrl }: { post: BlogPost; shareUrl: string }) {
  return (
    <div className="layout-container py-2xl max-md:px-lg md:py-4xl lg:py-5xl">
      <div className="mx-auto flex max-w-[880px] flex-col gap-lg">
        {post.body.map((block, index) => (
          <Block key={index} block={block} />
        ))}
        <hr className="border-border-default" />
        <ArticleShare title={post.title} url={shareUrl} />
      </div>
    </div>
  );
}
