import type { Metadata } from "next"
import AboutPage from "@site/pages/about"
import { share } from "@/lib/share"
import { canonical, siteConfig } from "@/lib/site-config"

const title = `Về ${siteConfig.name} — ${siteConfig.positioning.vi}`
const description =
  "Viet Solve là agency truyền thông và công nghệ tại TP.HCM: chiến lược và sáng tạo cho thương hiệu, phần mềm cho doanh nghiệp, xây dựng quy trình làm việc."

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: canonical("/about"),
  ...share("/about", title, description, "about"),
}

export default function About() {
  return <AboutPage />
}
