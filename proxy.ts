import { NextResponse, type NextRequest } from "next/server";
import { blogPosts } from "@/content/blog";
import { getPortalRenewal, getPortalSubscription } from "@/lib/portal/data";

/*
 * Real 404 status for dynamic pages whose id or slug doesn't exist.
 *
 * With cacheComponents, Next.js sends the prerendered shell (status 200)
 * before a page reads its params, so a `notFound()` inside the page can
 * only show the 404 UI with a `noindex` tag: the status stays 200 (Next.js
 * docs, "Streaming > The HTTP contract"). Proxy runs before rendering, so
 * it checks the id here and rewrites unknown ones to a path no route
 * matches, which renders src/app/not-found.tsx with a 404 status. The
 * pages keep their own `notFound()` as a fallback.
 *
 * Keep these checks fast (an existence check, not the full content). With a
 * backend, the portal check reads the session cookie: see
 * docs/portal-backend.md.
 */

export const config = {
  matcher: ["/portal/subscriptions/:id", "/portal/subscriptions/:id/renew", "/blog/:slug"],
};

/** No route matches this path, so Next.js renders the 404 page with a 404 status. */
const notFoundPath = "/_not-found-rewrite";

function segment(value: string | undefined) {
  if (!value) return null;
  try {
    return decodeURIComponent(value);
  } catch {
    return null; // Malformed escape, e.g. "%E0%A4%A"
  }
}

async function exists(pathname: string): Promise<boolean> {
  const parts = pathname.split("/").filter(Boolean);

  if (parts[0] === "blog") {
    const slug = segment(parts[1]);
    return slug !== null && blogPosts.some((post) => post.slug === slug);
  }

  // /portal/subscriptions/[id] and /portal/subscriptions/[id]/renew
  const id = segment(parts[2]);
  if (id === null) return false;
  return parts[3] === "renew" ? (await getPortalRenewal(id)) !== null : (await getPortalSubscription(id)) !== null;
}

export async function proxy(request: NextRequest) {
  if (await exists(request.nextUrl.pathname)) return NextResponse.next();
  return NextResponse.rewrite(new URL(notFoundPath, request.url));
}
