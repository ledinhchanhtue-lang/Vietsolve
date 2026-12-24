import type { MetadataRoute } from "next"
import { siteConfig } from "@/lib/site-config"
import { SITE } from "@/lib/site-variant"

// Required by `output: 'export'` — robots.txt is generated at build time.
export const dynamic = "force-static"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    // vietsolve.com has no pages of its own to list: see app/sitemap.ts.
    ...(SITE === "vn" ? { sitemap: `${siteConfig.url}/sitemap.xml`, host: siteConfig.url } : {}),
  }
}
