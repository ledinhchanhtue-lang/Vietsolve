import type { Metadata } from "next"
import AboutPage from "@site/pages/about"
import { share } from "@/lib/share"
import { canonical } from "@/lib/site-config"

const title = "Về VietSolve — Agency Sáng tạo & Công nghệ"
const description =
  "VietSolve là agency sáng tạo và công nghệ giúp doanh nghiệp Việt xây dựng thương hiệu, sản phẩm số và hệ thống tăng trưởng."

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: canonical("/about"),
  ...share("/about", title, description, "about"),
}

export default function About() {
  return <AboutPage />
}
