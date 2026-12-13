import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/content";
import { pagePaths, projectPaths, siteUrl, type PageKey } from "@/lib/i18n";

const abs = (path: string) => `${siteUrl}${path === "/" ? "" : path}` || siteUrl;

function entry(paths: { en: string; pt: string }, priority: number): MetadataRoute.Sitemap {
  const languages = { en: abs(paths.en), "pt-BR": abs(paths.pt) };
  return [
    { url: abs(paths.en), lastModified: new Date(), priority, alternates: { languages } },
    { url: abs(paths.pt), lastModified: new Date(), priority, alternates: { languages } },
  ];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: [PageKey, number][] = [
    ["home", 1],
    ["work", 0.9],
    ["about", 0.7],
    ["contact", 0.7],
  ];
  const projects = await getProjects();
  return [
    ...pages.flatMap(([key, priority]) => entry(pagePaths(key), priority)),
    ...projects.flatMap((p) => entry(projectPaths(p.slug), 0.8)),
  ];
}
