import LegalPage from "@/components/site/pages/legal"

export const metadata = {
  title: "Chính sách bảo mật",
  description:
    "Cách VietSolve thu thập, sử dụng và bảo vệ thông tin bạn gửi qua website: dữ liệu từ biểu mẫu liên hệ, lưu trữ ngôn ngữ trong trình duyệt và quyền của bạn.",
  alternates: { canonical: "/privacy" },
}

export default function Privacy() {
  return <LegalPage kind="privacy" />
}
