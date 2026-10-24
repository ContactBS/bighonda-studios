import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/content";

const privatePaths = ["/admin", "/api", "/preview", "/auth"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: privatePaths },
      { userAgent: "OAI-SearchBot", allow: "/", disallow: privatePaths }
    ],
    sitemap: absoluteUrl("/sitemap.xml")
  };
}
