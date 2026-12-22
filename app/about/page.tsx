import type { Metadata } from "next"
import { SiteFooter, SiteHeader } from "@/components/site/chrome"
import AboutPage from "@/components/about-page"

export const metadata: Metadata = {
  title: { absolute: "Về VietSolve — Agency Sáng tạo & Công nghệ" },
  description:
    "VietSolve là agency sáng tạo và công nghệ giúp doanh nghiệp Việt xây dựng thương hiệu, sản phẩm số và hệ thống tăng trưởng.",
  alternates: { canonical: "/about" },
}

export default function About() {
  return (
    <div className="page min-h-screen bg-white">
      <SiteHeader />
      <AboutPage />
      <SiteFooter />
    </div>
  )
}
