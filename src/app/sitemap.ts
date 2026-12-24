import type { MetadataRoute } from "next";
import { PROFILE_DATA } from "@/data/profile";
import { getProjects } from "@/data/projects.server";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `https://${PROFILE_DATA.domain}`;
  const now = new Date();

  const projectRoutes: MetadataRoute.Sitemap = getProjects().map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projectRoutes,
  ];
}
