import type { Metadata } from "next"
import { SiteFooter, SiteHeader } from "@/components/site/chrome"
import SolutionsPage from "@/components/solutions-page"

export const metadata: Metadata = {
  title: "Dịch vụ Branding, Marketing, Website, AI & Automation",
  description:
    "Hệ sinh thái dịch vụ VietSolve: Branding, Marketing & Growth, Media & Creative, Website & Digital Products, AI Agents & Automation, Data & SEO.",
  alternates: { canonical: "/services" },
}

export default function Services() {
  return (
    <div className="page min-h-screen bg-white">
      <SiteHeader />
      <SolutionsPage />
      <SiteFooter />
    </div>
  )
}
