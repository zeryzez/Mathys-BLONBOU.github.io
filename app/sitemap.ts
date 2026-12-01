import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/profile";
import { projectPages } from "@/data/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    ...projectPages.map((p) => ({ url: `${siteUrl}/projets/${p.slug}/` })),
  ];
}
