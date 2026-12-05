import { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = SITE.siteUrl;
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/cv/", "/artifacts/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}