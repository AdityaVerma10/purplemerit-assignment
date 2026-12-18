/**
 * Canonical site URL. Uses NEXT_PUBLIC_SITE_URL when set, otherwise the
 * production domain Vercel injects at build time, otherwise localhost.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
