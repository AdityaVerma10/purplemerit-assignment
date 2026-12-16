import type { MetadataRoute } from "next";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function robots(): MetadataRoute.Robots {
  return {
    // Only the public landing + auth entry points are indexable; the dashboard is private.
    rules: { userAgent: "*", allow: ["/", "/login"], disallow: ["/bookings", "/home", "/onboarding", "/api", "/demo"] },
    sitemap: `${base}/sitemap.xml`,
  };
}
