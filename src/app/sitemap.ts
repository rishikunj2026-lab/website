import type { MetadataRoute } from "next";
import { ORG_CONFIG } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = ORG_CONFIG.siteUrl;
  const routes = [
    "",
    "/about",
    "/activities",
    "/gallery",
    "/volunteer",
    "/blood-donation",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/activities" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
