/**
 * Canonical site URL used for metadata, sitemap and structured data.
 * Order: explicit env var → Vercel production domain → production fallback.
 */
function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");

  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProduction) return `https://${vercelProduction}`;

  return "https://mohamedshawky.vercel.app";
}

export const siteUrl = resolveSiteUrl();
