import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/site";
import { getSiteContent } from "@/lib/site-content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { projects } = await getSiteContent();
  return [
    { url: siteUrl, priority: 1 },
    ...projects.map(({ slug }) => ({ url: `${siteUrl}/work/${slug}` })),
  ];
}
