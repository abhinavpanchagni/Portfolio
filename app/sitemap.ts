import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteUrl } from "@/lib/site-url";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...projects.map((p) => "/projects/" + p.slug + "/")].map(
    (path) => ({ url: new URL(path, siteUrl).href }),
  );
}
