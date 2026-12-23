import type { Metadata } from "next"
import ServicesPage from "@/components/site/pages/services"

export const metadata: Metadata = {
  title: "Dịch vụ Branding, Marketing, Website, AI & Automation",
  description:
    "Hệ sinh thái dịch vụ VietSolve: Branding, Marketing & Growth, Media & Creative, Website & Digital Products, AI Agents & Automation, Data & SEO.",
  alternates: { canonical: "/services" },
}

export default function Services() {
  return <ServicesPage />
}
