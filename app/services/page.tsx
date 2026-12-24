import type { Metadata } from "next"
import ServicesPage from "@site/pages/services"
import { share } from "@/lib/share"
import { canonical } from "@/lib/site-config"

const title = "Dịch vụ Branding, Marketing, Website & AI Agent"
const description =
  "Hệ sinh thái dịch vụ Viet Solve: Branding, Marketing & Growth, Media & Creative, Website & Digital Products, AI Agent, Data & SEO."

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/services"),
  ...share("/services", title, description, "services"),
}

export default function Services() {
  return <ServicesPage />
}
