import type { Metadata } from "next"
import ServicesPage from "@site/pages/services"
import { share } from "@/lib/share"

const title = "Dịch vụ Branding, Marketing, Website, AI & Automation"
const description =
  "Hệ sinh thái dịch vụ VietSolve: Branding, Marketing & Growth, Media & Creative, Website & Digital Products, AI Agents & Automation, Data & SEO."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  ...share("/services", title, description, "services"),
}

export default function Services() {
  return <ServicesPage />
}
