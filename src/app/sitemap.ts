import type { MetadataRoute } from "next";
import { siteRoutes } from "@/config/routes";
import { absoluteUrl } from "@/config/site";

/** sitemap.xml, generated from the page list in src/config/routes.ts. */
export default function sitemap(): MetadataRoute.Sitemap {
  return siteRoutes.map(({ path, lastModified, changeFrequency, priority }) => ({
    url: absoluteUrl(path),
    ...(lastModified && { lastModified }),
    ...(changeFrequency && { changeFrequency }),
    ...(priority !== undefined && { priority }),
  }));
}
