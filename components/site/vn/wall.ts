"use client"

import { useLanguage } from "@/lib/i18n"

/**
 * The wall-size words that open every page of vietsolve.vn, plus the few lines only this site has.
 * `top` runs behind the bird, `big` stands in front of it with a gap for its body.
 * Keep `big` at two short words: the longer they are, the smaller the poster. The head of the bird
 * hides about 1.2 em in the middle of `top`, so `top` needs 4.5 em or more, and should still make
 * sense without its middle word ("Bạn (đang) có", "Trang (này) đã").
 */
const wall = {
  vi: {
    services: {
      h1: "Dịch vụ VietSolve: sáu năng lực, một đội",
      top: "Sáu năng lực",
      big: ["Một", "đội"],
      say: "CHỌN ĐÚNG PHẦN ĐANG CẦN, HOẶC GHÉP NHIỀU PHẦN THÀNH MỘT DỰ ÁN.",
      pick: ["Bài toán của bạn", "là gì?"],
      joins: "Phần vào cuộc",
      steps: ["Từ bài toán", "đến kết quả"],
    },
    about: {
      h1: "Trí Việt giải bài toán Việt",
      top: "Bài toán Việt",
      big: ["Trí", "Việt"],
      say: "CHIẾN LƯỢC, SÁNG TẠO VÀ CÔNG NGHỆ NGỒI CHUNG MỘT BÀN, CÙNG GIẢI MỘT BÀI TOÁN.",
      bird: ["Chim", "Lạc"],
      film: "Phía sau mỗi sản phẩm",
      roles: ["Một dự án,", "ai tham gia?"],
    },
    work: {
      h1: "Dự án VietSolve đã làm",
      top: "Những dự án",
      big: ["Đã", "làm"],
      index: "Danh sách khách hàng",
    },
    contact: {
      h1: "Liên hệ VietSolve: bạn có bài toán?",
      top: "Bạn đang có",
      big: ["Bài", "toán?"],
      form: ["Viết cho", "chúng tôi"],
      next: ["Gửi xong,", "rồi sao?"],
    },
    missing: { h1: "Trang này bay mất rồi", top: "Trang này đã", big: ["Bay", "mất"] },
    // U+2002, a wide space: the head of the bird stands between the two words.
    blog: { h1: "Trung tâm kiến thức VietSolve", top: "Trung\u2002tâm", big: ["Kiến", "thức"] },
  },
  en: {
    services: {
      h1: "VietSolve services: six skills, one team",
      top: "Six key skills",
      big: ["One", "team"],
      say: "PICK THE PART YOU NEED, OR COMBINE SEVERAL INTO ONE PROJECT.",
      pick: ["What is", "your problem?"],
      joins: "Who joins in",
      steps: ["From the problem", "to the result"],
    },
    about: {
      h1: "Local minds for Vietnamese problems",
      top: "Vietnamese problems",
      big: ["Local", "minds"],
      say: "STRATEGY, CREATIVITY AND TECHNOLOGY AT ONE TABLE, SOLVING ONE PROBLEM TOGETHER.",
      bird: ["Lạc", "bird"],
      film: "Behind every piece of work",
      roles: ["One project,", "who is on it?"],
    },
    work: {
      h1: "Work VietSolve has delivered",
      top: "Selected projects",
      big: ["Real", "work"],
      index: "List of clients",
    },
    contact: {
      h1: "Contact VietSolve: got a problem?",
      top: "Got a problem?",
      big: ["Tell", "us"],
      form: ["Write", "to us"],
      next: ["Sent it.", "Now what?"],
    },
    missing: { h1: "This page has flown away", top: "This page just", big: ["Flew", "off"] },
    blog: { h1: "VietSolve insights", top: "VietSolve", big: ["Our", "view"] },
  },
}

export function useWall() {
  return wall[useLanguage().lang]
}

/** Measured widths in em (Big Shoulders 800, capitals, −0.015em). Used to fill a line exactly. */
const widths: Record<string, number> = {
  "SÁU NĂNG LỰC": 5.34, MỘT: 1.69, ĐỘI: 1.25, "SIX KEY SKILLS": 5.3, ONE: 1.49, TEAM: 2.09,
  "BÀI TOÁN VIỆT": 5.02, TRÍ: 1.11, VIỆT: 1.53, "VIETNAMESE PROBLEMS": 8.87, LOCAL: 2.21, MINDS: 2.56,
  "NHỮNG DỰ ÁN": 5.07, ĐÃ: 1.01, LÀM: 1.65, "SELECTED PROJECTS": 7.34, REAL: 1.75, WORK: 2.26,
  "BẠN ĐANG CÓ": 5, BÀI: 1.17, "TOÁN?": 2.42, "GOT A PROBLEM?": 6.22, TELL: 1.58, US: 0.97,
  "TRANG NÀY ĐÃ": 5.28, BAY: 1.32, MẤT: 1.68, "THIS PAGE JUST": 5.65, FLEW: 2.02, OFF: 1.31,
  "TRUNG\u2002TÂM": 4.56, KIẾN: 1.71, THỨC: 1.88, VIETSOLVE: 3.74, OUR: 1.46, VIEW: 1.94, CHIM: 2, LẠC: 1.34, BIRD: 1.66,
  MJADE: 2.62, "NAM HẢI FURNITURE": 7.42, "CHAN ROAST": 4.56, "2PHONG": 3, VOKAYA: 2.74,
  "BRANDING & STRATEGY": 8.34, "MARKETING & GROWTH": 8.52, "MEDIA & CREATIVE": 6.75,
  "WEBSITE & DIGITAL PRODUCTS": 10.87, "AI AGENT": 3.25, "AI AGENTS": 3.72, "DATA, SEO & ANALYTICS": 8.47,
  "TRÍ TUỆ": 2.61, "SÁNG TẠO": 3.6, "ĐỔI MỚI": 2.97, INTELLIGENCE: 5, CREATIVITY: 4, INNOVATION: 4.47,
  "CONTACT@VIETSOLVE.VN": 9.01,
}
export const em = (text: string) => widths[text.toUpperCase()] ?? text.length * 0.47
