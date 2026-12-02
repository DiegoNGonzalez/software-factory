import type { MetadataRoute } from "next";
import { caseStudies, getSiteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();

  const projectRoutes = caseStudies.map((project) => ({
    url: `${baseUrl}/proyectos/${project.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projectRoutes,
  ];
}
