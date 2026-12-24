import type { Metadata } from "next"
// "@site" is components/site/com or components/site/vn: see lib/site-variant.ts
import Home from "@site/home"
import { canonical } from "@/lib/site-config"
import { SITE } from "@/lib/site-variant"

export const metadata: Metadata = {
  title: {
    absolute:
      SITE === "vn"
        ? "VietSolve: Agency Thương hiệu, Marketing, Website tại TP.HCM"
        : "VietSolve — Creative, Technology & Growth Agency",
  },
  description:
    "VietSolve (Viet Solve) kết hợp branding, marketing, media, website và AI Agent để giúp doanh nghiệp Việt xây dựng thương hiệu và tăng trưởng hiệu quả.",
  alternates: canonical("/"),
}

export default Home
