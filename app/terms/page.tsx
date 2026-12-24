import LegalPage from "@site/pages/legal"
import { share } from "@/lib/share"
import { canonical } from "@/lib/site-config"

const title = "Điều khoản sử dụng"
const description =
  "Điều khoản sử dụng website Viet Solve: quyền sở hữu trí tuệ với nội dung và hình ảnh, phạm vi thông tin giới thiệu năng lực, liên kết bên ngoài và cách liên hệ."

export const metadata = {
  title,
  description,
  alternates: canonical("/terms"),
  ...share("/terms", title, description),
}

export default function Terms() {
  return <LegalPage kind="terms" />
}
