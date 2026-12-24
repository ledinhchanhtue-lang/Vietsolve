import type { Metadata } from "next"
import { BlogPage } from "@site/pages/simple"
import { hasInsights } from "@/lib/content/insights"
import { share } from "@/lib/share"
import { canonical } from "@/lib/site-config"

/**
 * The knowledge centre of vietsolve.vn. The page is always there, so old links work, but Google and the
 * menu only learn about it once there is an article: see lib/content/articles.mjs.
 */
const title = "Trung tâm kiến thức"
const description =
  "Cập nhật công nghệ và AI mới trên thế giới, giải thích dễ hiểu: có gì mới, doanh nghiệp ứng dụng được vào việc nào, cần lưu ý gì trước khi dùng."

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
