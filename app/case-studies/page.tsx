import type { Metadata } from "next"
import WorkPage from "@site/pages/work"
import { share } from "@/lib/share"
import { canonical } from "@/lib/site-config"

const title = "Dự án Branding, Marketing, Website & AI"
const description =
  "Những dự án Viet Solve đã thực hiện — từ xây dựng thương hiệu, phát triển nền tảng số đến triển khai công nghệ phục vụ tăng trưởng."

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/case-studies"),
  ...share("/case-studies", title, description, "case-studies"),
}

export default function CaseStudies() {
  return <WorkPage />
}
