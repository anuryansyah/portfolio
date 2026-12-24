import type { MetadataRoute } from "next";
import { PROFILE_DATA } from "@/data/profile";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = `https://${PROFILE_DATA.domain}`;

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
