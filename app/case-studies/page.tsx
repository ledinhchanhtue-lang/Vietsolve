import type { Metadata } from "next"
import WorkPage from "@/components/site/pages/work"

export const metadata: Metadata = {
  title: "Dự án Branding, Marketing, Website & AI",
  description:
    "Những dự án VietSolve đã thực hiện — từ xây dựng thương hiệu, phát triển nền tảng số đến triển khai công nghệ phục vụ tăng trưởng.",
  alternates: { canonical: "/case-studies" },
}

export default function CaseStudies() {
  return <WorkPage />
}
