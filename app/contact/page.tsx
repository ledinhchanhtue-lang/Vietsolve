import type { Metadata } from "next"
import ContactPage from "@site/pages/contact"
import { share } from "@/lib/share"
import { canonical } from "@/lib/site-config"

const title = "Liên hệ Viet Solve — Trao đổi dự án"
const description =
  "Chia sẻ bài toán của doanh nghiệp — Viet Solve sẽ liên hệ để cùng xác định hướng triển khai phù hợp về branding, marketing, website và AI Agent."

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: canonical("/contact"),
  ...share("/contact", title, description, "contact"),
}

export default function Contact() {
  return <ContactPage />
}
