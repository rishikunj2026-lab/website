import type { MetadataRoute } from "next";
import { ORG_CONFIG } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/api/admin/"],
      },
    ],
    sitemap: `${ORG_CONFIG.siteUrl}/sitemap.xml`,
  };
}
