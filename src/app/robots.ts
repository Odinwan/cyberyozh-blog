import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/core/config/site";

export const dynamic = "force-static";

// Internal paths stay open: a crawler has to fetch them to see the 308.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
