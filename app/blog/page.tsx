import type { Metadata } from "next"
import { BlogPage } from "@site/pages/simple"
import { hasInsights } from "@/lib/content/insights"
import { share } from "@/lib/share"
import { canonical } from "@/lib/site-config"

/**
 * The route stays live so existing inbound links don't 404, but it is noindexed
 * while there are no real articles. Both this and the nav item flip on
 * automatically once an article is published in lib/content/insights.ts.
 */
const title = "Blog & Insights"
const description =
  "Góc nhìn của VietSolve về thương hiệu, marketing, website và công nghệ dành cho doanh nghiệp Việt."

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/blog"),
  ...share("/blog", title, description),
  robots: hasInsights ? { index: true, follow: true } : { index: false, follow: true },
}

export default function Blog() {
  return <BlogPage />
}
