import type { Metadata } from "next"
import ContactPage from "@site/pages/contact"
import { share } from "@/lib/share"

const title = "Liên hệ VietSolve — Trao đổi dự án"
const description =
  "Chia sẻ bài toán của doanh nghiệp — VietSolve sẽ liên hệ để cùng xác định hướng triển khai phù hợp về branding, marketing, website, AI và automation."

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/contact" },
  ...share("/contact", title, description, "contact"),
}

export default function Contact() {
  return <ContactPage />
}
