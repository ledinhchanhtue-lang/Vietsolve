"use client"

import { serviceGroups } from "@/lib/content/services"
import { useLanguage, type Language } from "@/lib/i18n"

/** Words and pictures of the two homepages, in both languages. Real content only. */
type Picture = { src: string; at?: string }

/** One picture, one place: `home` is for the homepage, `page` for the Services page.
 *  None of these may appear in the other column, on the About page or in a project.
 *  `home` is real work only: screens with figures and client names covered, no AI pictures. */
const pictures: Record<string, { home: Picture; page: Picture }> = {
  "branding-strategy": {
    home: { src: "/images/work/identity-wall.webp" },
    page: { src: "/images/work/identity-sheet.webp", at: "50% 0%" },
  },
  "marketing-growth": {
    home: { src: "/images/work/ads-report.webp", at: "50% 30%" },
    page: { src: "/images/company/set-cards.webp", at: "20% 60%" },
  },
  "media-creative": {
    home: { src: "/images/work/storyboard-shots.webp" },
    page: { src: "/images/company/set-coffee.webp", at: "28% 50%" },
  },
  "website-digital": {
    home: { src: "/images/work/websites.webp" },
    page: { src: "/images/work/web-phones.webp" },
  },
  "ai-agents": {
    home: { src: "/images/work/erp-content.webp", at: "50% 42%" },
    page: { src: "/images/company/set-phone.webp", at: "60% 50%" },
  },
  "data-seo-analytics": {
    home: { src: "/images/work/operations-dashboard.webp", at: "50% 5%" },
    page: { src: "/images/company/set-desk.webp", at: "60% 60%" },
  },
}

const servicesIn = (lang: Language) =>
  serviceGroups.map((g) => ({
    id: g.id,
    name: g.name[lang],
    line: g.tagline[lang],
    list: g.services[lang],
    photo: pictures[g.id].home,
    pagePhoto: pictures[g.id].page,
  }))
export type Service = ReturnType<typeof servicesIn>[number]
const services = { vi: servicesIn("vi"), en: servicesIn("en") }

export const partners = [
  { name: "Go Camping", logo: "/images/partners/go-camping.webp" },
  { name: "XETV", logo: "/images/partners/xetv.webp" },
  { name: "2Phong", logo: "/images/partners/2phong.webp" },
  { name: "MJade", logo: "/images/partners/mjade.webp" },
  { name: "Chan Roast", logo: "/images/partners/chan-roast.webp" },
  { name: "Vokaya", logo: "/images/partners/vokaya.webp" },
]

const words = {
  vi: {
    intro:
      "Viet\u00a0Solve kết hợp branding, marketing, media, website và AI Agent để giúp doanh nghiệp Việt xây dựng thương hiệu và vận hành hiệu quả hơn.",
    skip: "Bỏ qua",
    toMain: "Chuyển tới nội dung chính",
    home: "Viet\u00a0Solve, về trang chủ",
    pages: "Các trang",
    openMenu: "Mở menu",
    closeMenu: "Đóng menu",
    seeService: "Xem dịch vụ",
    servicesTitle: "Dịch vụ",
    process: "Quy trình",
    step: "Bước",
    partnerOf: "đối tác của Viet\u00a0Solve",
    com: {
      title: ["Sáu năng lực.", "Một cỗ máy", "tăng trưởng."],
      statement: "Mỗi bộ phận làm một việc. Ráp lại đúng cách, | cả doanh nghiệp cất cánh.",
      parts: {
        "branding-strategy": "Mắt: nhìn đúng hướng",
        "marketing-growth": "Cánh: tạo lực nâng",
        "media-creative": "Đuôi: giữ dáng bay",
        "website-digital": "Thân: khung chịu lực",
        "ai-agents": "Lõi: nguồn năng lượng",
        "data-seo-analytics": "Khớp cánh: tinh chỉnh từng nhịp",
      } as Record<string, string>,
      process: ["Từ bài toán", "đến kết quả"],
      contact: "Bạn có một bài toán cần giải?",
    },
    vn: {
      h1: "Đưa doanh nghiệp Việt cất cánh",
      top: ["Doanh nghiệp", "Việt"],
      big: ["Cất", "cánh"],
      statement: "VIET\u00a0SOLVE KẾT HỢP CHIẾN LƯỢC, SÁNG TẠO VÀ CÔNG NGHỆ AI TRONG CÙNG MỘT ĐỘI NGŨ.",
      partners: ["Đối tác", "đồng hành"],
      contact: "Bạn có bài toán?",
    },
  },
  en: {
    intro:
      "Viet\u00a0Solve combines branding, marketing, media, websites and AI agents to help Vietnamese businesses build a stronger brand and operate more effectively.",
    skip: "Skip",
    toMain: "Skip to main content",
    home: "Viet\u00a0Solve, home page",
    pages: "Pages",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    seeService: "View service",
    servicesTitle: "Services",
    process: "Process",
    step: "Step",
    partnerOf: "partner of Viet\u00a0Solve",
    com: {
      title: ["Six capabilities.", "One machine", "for growth."],
      statement: "Every part has one job. Put together right, | the whole business takes off.",
      parts: {
        "branding-strategy": "Eye: sees the right direction",
        "marketing-growth": "Wings: create the lift",
        "media-creative": "Tail: keeps the flight steady",
        "website-digital": "Body: carries the load",
        "ai-agents": "Core: the power source",
        "data-seo-analytics": "Wing joint: tunes every beat",
      } as Record<string, string>,
      process: ["From the problem", "to the result"],
      contact: "Got a problem worth solving?",
    },
    vn: {
      h1: "Helping Vietnamese businesses take off",
      top: ["Vietnamese", "business"],
      big: ["Takes", "off"],
      statement: "VIET\u00a0SOLVE BRINGS STRATEGY, CREATIVITY AND AI TECHNOLOGY TOGETHER IN ONE TEAM.",
      partners: ["Our", "partners"],
      contact: "Got a problem?",
    },
  },
}

export function useCopy() {
  const { lang, t } = useLanguage()
  return {
    ...words[lang],
    lang,
    t,
    cta: t.homeCta,
    services: services[lang],
    serviceById: (id: string) => services[lang].find((s) => s.id === id)!,
    steps: [
      { name: t.howWeWork.step1Title, line: t.howWeWork.step1Desc },
      { name: t.howWeWork.step2Title, line: t.howWeWork.step2Desc },
      { name: t.howWeWork.step3Title, line: t.howWeWork.step3Desc },
    ],
  }
}
