import LegalPage from "@site/pages/legal"
import { share } from "@/lib/share"
import { canonical } from "@/lib/site-config"

const title = "Chính sách bảo mật"
const description =
  "Cách Viet Solve thu thập, sử dụng và bảo vệ thông tin bạn gửi qua website: dữ liệu từ biểu mẫu liên hệ, lưu trữ ngôn ngữ trong trình duyệt và quyền của bạn."

export const metadata = {
  title,
  description,
  alternates: canonical("/privacy"),
  ...share("/privacy", title, description),
}

export default function Privacy() {
  return <LegalPage kind="privacy" />
}
