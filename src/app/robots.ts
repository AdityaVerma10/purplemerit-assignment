import type { MetadataRoute } from "next";
import { SITE_URL as base } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // Only the public landing + auth entry points are indexable; the dashboard is private.
    rules: { userAgent: "*", allow: ["/", "/login"], disallow: ["/bookings", "/home", "/onboarding", "/api", "/demo"] },
    sitemap: `${base}/sitemap.xml`,
  };
}
