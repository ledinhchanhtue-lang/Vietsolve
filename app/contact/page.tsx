import type { Metadata } from "next"
import ContactPage from "@/components/site/pages/contact"

export const metadata: Metadata = {
  title: { absolute: "Liên hệ VietSolve — Trao đổi dự án" },
  description:
    "Chia sẻ bài toán của doanh nghiệp — VietSolve sẽ liên hệ để cùng xác định hướng triển khai phù hợp về branding, marketing, website, AI và automation.",
  alternates: { canonical: "/contact" },
}

export default function Contact() {
  return <ContactPage />
}
