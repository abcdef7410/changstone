import type { MetadataRoute } from "next";
import { projects } from "./cases/projects";
import { site } from "./lib/site";
import { serviceLinks } from "./services/data";
import { articles } from "./guides/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/cases",
    "/guides",
    ...serviceLinks.map(({ href }) => href),
    ...articles.map(({ slug }) => `/guides/${slug}`),
    ...projects.map(({ slug }) => `/cases/${slug}`),
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
