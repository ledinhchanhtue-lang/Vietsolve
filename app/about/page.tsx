import type { Metadata } from "next"
import AboutPage from "@/components/site/pages/about"

export const metadata: Metadata = {
  title: { absolute: "Về VietSolve — Agency Sáng tạo & Công nghệ" },
  description:
    "VietSolve là agency sáng tạo và công nghệ giúp doanh nghiệp Việt xây dựng thương hiệu, sản phẩm số và hệ thống tăng trưởng.",
  alternates: { canonical: "/about" },
}

export default function About() {
  return <AboutPage />
}
