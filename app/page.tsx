import type { Metadata } from "next"
// "@site" is components/site/com or components/site/vn: see lib/site-variant.ts
import Home from "@site/home"

export const metadata: Metadata = {
  title: { absolute: "VietSolve — Creative, Technology & Growth Agency" },
  description:
    "VietSolve kết hợp branding, marketing, media, website, AI và automation để giúp doanh nghiệp Việt xây dựng thương hiệu và tăng trưởng hiệu quả.",
  alternates: { canonical: "/" },
}

export default Home
