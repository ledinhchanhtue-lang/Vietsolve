import type { MetadataRoute } from "next"
import { hasInsights } from "@/lib/content/insights"
import { siteConfig } from "@/lib/site-config"
import { SITE } from "@/lib/site-variant"

// Required by `output: 'export'` — the sitemap is generated at build time.
export const dynamic = "force-static"

/**
 * Only pages Google should index: /blog joins once an article is published.
 * vietsolve.com lists nothing, its pages point to vietsolve.vn (canonical() in lib/site-config.ts).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  if (SITE === "com") return []

  const base = siteConfig.url
  const now = new Date()

  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/case-studies`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    ...(hasInsights
      ? [{ url: `${base}/blog`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 }]
      : []),
    { url: `${base}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.8 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ]
}
