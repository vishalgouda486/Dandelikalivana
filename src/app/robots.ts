import type { MetadataRoute } from "next";
import { RESORT_INFO } from "@/data/resort";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${RESORT_INFO.siteUrl}/sitemap.xml`,
  };
}
