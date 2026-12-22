import { SiteFooter, SiteHeader } from "@/components/site/chrome"
import LegalPage from "@/components/legal-page"

export const metadata = {
  title: "Chính sách bảo mật",
  description:
    "Cách VietSolve thu thập, sử dụng và bảo vệ thông tin bạn gửi qua website: dữ liệu từ biểu mẫu liên hệ, lưu trữ ngôn ngữ trong trình duyệt và quyền của bạn.",
  alternates: { canonical: "/privacy" },
}

export default function Privacy() {
  return (
    <div className="page min-h-screen bg-white">
      <SiteHeader />
      <LegalPage kind="privacy" />
      <SiteFooter />
    </div>
  )
}
