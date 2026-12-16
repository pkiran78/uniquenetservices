import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { SERVICES } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.urls.siteUrl.replace(/\/$/, "");
  const staticRoutes = ["", "/about", "/plans", "/services", "/coverage", "/contact"];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/plans" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  for (const service of SERVICES) {
    entries.push({
      url: `${baseUrl}/services/${service.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return entries;
}
