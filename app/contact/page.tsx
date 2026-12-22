import type { Metadata } from "next"
import TechBackdrop from "@/components/tech/tech-backdrop"
import { SiteFooter, SiteHeader } from "@/components/site/chrome"
import ContactPage from "@/components/contact-page"

export const metadata: Metadata = {
  title: { absolute: "Liên hệ VietSolve — Trao đổi dự án" },
  description:
    "Chia sẻ bài toán của doanh nghiệp — VietSolve sẽ liên hệ để cùng xác định hướng triển khai phù hợp về branding, marketing, website, AI và automation.",
  alternates: { canonical: "/contact" },
}

export default function Contact() {
  return (
    <div className="page relative min-h-screen bg-white">
      <TechBackdrop />

      <div className="relative z-10">
        <SiteHeader />
        <ContactPage />
        <SiteFooter />
      </div>
    </div>
  )
}
