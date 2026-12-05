import type { MetadataRoute } from "next";
import { projects } from "./cases/projects";
import { site } from "./lib/site";
import { services } from "./services/data";
import { articles } from "./guides/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/cases", "/detention-basin", "/gypsum", "/guides", ...services.map(({slug})=>`/services/${slug}`), ...articles.map(({slug})=>`/guides/${slug}`), ...projects.map(({ slug }) => `/cases/${slug}`)].map((path) => ({ url: `${site.url}${path}` }));
}
