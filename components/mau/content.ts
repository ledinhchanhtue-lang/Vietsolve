import { serviceGroups } from "@/lib/content/services"
import { translations } from "@/lib/i18n"

/** Real copy and real photos, shared by the three samples. Vietnamese only for now. */
const photo: Record<string, { src: string; at?: string }> = {
  "branding-strategy": { src: "/images/work/mjade.webp", at: "53% 50%" },
  "marketing-growth": { src: "/images/company/prod-product-bag.webp" },
  "media-creative": { src: "/images/company/bts-studio.webp", at: "50% 40%" },
  "website-digital": { src: "/images/work/nam-hai.webp" },
  "ai-automation": { src: "/images/company/prod-office-live.webp" },
  "data-seo-analytics": { src: "/images/company/cap-data.webp", at: "40% 30%" },
}

export const services = serviceGroups.map((g) => ({
  id: g.id,
  name: g.name.vi,
  line: g.tagline.vi,
  list: g.services.vi,
  photo: photo[g.id],
}))
export type Service = (typeof services)[number]
export const serviceById = (id: string) => services.find((s) => s.id === id)!

export const partners = [
  { name: "Go Camping", logo: "/images/partners/go-camping.webp" },
  { name: "XETV", logo: "/images/partners/xetv.webp" },
  { name: "2Phong", logo: "/images/partners/2phong.webp" },
  { name: "MJade", logo: "/images/partners/mjade.webp" },
  { name: "Chan Roast", logo: "/images/partners/chan-roast.webp" },
]

const t = translations.vi
export const steps = [
  { name: t.howWeWork.step1Title, line: t.howWeWork.step1Desc },
  { name: t.howWeWork.step2Title, line: t.howWeWork.step2Desc },
  { name: t.howWeWork.step3Title, line: t.howWeWork.step3Desc },
]
export const pillars = [
  { name: t.pillars.p1Title, en: t.pillars.p1En, line: t.pillars.p1Desc },
  { name: t.pillars.p2Title, en: t.pillars.p2En, line: t.pillars.p2Desc },
  { name: t.pillars.p3Title, en: t.pillars.p3En, line: t.pillars.p3Desc },
]
export const cta = t.homeCta
export const intro =
  "VietSolve kết hợp branding, marketing, media, website, AI và automation để giúp doanh nghiệp Việt xây dựng thương hiệu và vận hành hiệu quả hơn."

export const nav = [
  { href: "#gioi-thieu", label: "VietSolve" },
  { href: "#dich-vu", label: "Dịch vụ" },
  { href: "#doi-tac", label: "Đối tác" },
  { href: "#quy-trinh", label: "Quy trình" },
  { href: "#lien-he", label: "Liên hệ" },
]
