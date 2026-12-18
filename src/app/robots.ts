import type { MetadataRoute } from "next";
import { site } from "@/core/config/site";

// Internal paths stay open: a crawler has to fetch them to see the 308.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
