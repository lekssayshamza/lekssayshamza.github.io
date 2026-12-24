import type { MetadataRoute } from "next";
import { site, destinations, route } from "@/content/portfolio";
import { articles } from "@/lib/articles";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return site
    ? [
        ...destinations.map(route),
        ...articles.map((a) => "/writeups/" + a.slug + "/"),
      ].map((p) => ({ url: site + p }))
    : [];
}
