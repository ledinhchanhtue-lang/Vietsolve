"use client"

import { useEffect, useState } from "react"
import { siteConfig, readVerified } from "@/lib/site-config"
import { useLanguage } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { Follow, HERO, Page, Title, com } from "./kit"
import { useWords } from "./words"

/* Section heading → stable anchor id */
const slug = (h: string) =>
  h
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")

/**
 * Privacy and terms. The text describes what this site really does (form fields, language kept in
 * localStorage, no tracking cookies). To the owner: have it reviewed by legal counsel, and update it
 * whenever analytics, a CRM or any third-party script is added. The binding text is Vietnamese only.
 */
export default function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const { lang } = useLanguage()
  const w = useWords().legal
  const email = readVerified(siteConfig.contact.email)
  const contactLine = email
    ? `Mọi câu hỏi liên quan đến nội dung này, vui lòng liên hệ ${email}.`
    : "Mọi câu hỏi liên quan đến nội dung này, vui lòng dùng biểu mẫu ở trang Liên hệ."

  const content = {
    privacy: {
      title: { vi: ["Chính sách", "bảo mật"], en: ["Privacy", "policy"] },
      intro:
        "VietSolve tôn trọng quyền riêng tư của bạn. Trang này mô tả những thông tin chúng tôi nhận được qua website và cách chúng tôi sử dụng.",
      blocks: [
        {
          heading: "Thông tin chúng tôi thu thập",
          body: [
            "Khi bạn gửi yêu cầu qua biểu mẫu liên hệ, chúng tôi nhận được những thông tin bạn chủ động cung cấp: họ tên, email, số điện thoại, tên doanh nghiệp, lĩnh vực quan tâm và nội dung tin nhắn.",
            "Website không yêu cầu tạo tài khoản và không thu thập thông tin thanh toán.",
          ],
        },
        {
          heading: "Cách chúng tôi sử dụng thông tin",
          body: [
            "Thông tin bạn gửi chỉ được dùng để phản hồi yêu cầu và trao đổi về khả năng hợp tác. Chúng tôi không bán, không cho thuê và không chia sẻ thông tin của bạn cho bên thứ ba vì mục đích tiếp thị.",
          ],
        },
        {
          heading: "Cookie và lưu trữ cục bộ",
          body: [
            "Website lưu lựa chọn ngôn ngữ (Tiếng Việt hoặc English) trong localStorage của trình duyệt để ghi nhớ tùy chọn giữa các lần truy cập. Đây là dữ liệu kỹ thuật, không chứa thông tin định danh cá nhân.",
            "Website hiện không sử dụng cookie quảng cáo hoặc cookie theo dõi hành vi của bên thứ ba.",
          ],
        },
        {
          heading: "Lưu trữ và bảo mật",
          body: [
            "Yêu cầu liên hệ được lưu trong hệ thống email doanh nghiệp của VietSolve và chỉ được giữ trong thời gian cần thiết để xử lý.",
          ],
        },
        {
          heading: "Quyền của bạn",
          body: [
            "Bạn có quyền yêu cầu xem, chỉnh sửa hoặc xóa thông tin đã gửi cho chúng tôi.",
            contactLine,
          ],
        },
      ],
    },
    terms: {
      title: { vi: ["Điều khoản", "sử dụng"], en: ["Terms", "of use"] },
      intro:
        "Nội dung trên website này được cung cấp nhằm giới thiệu năng lực và dịch vụ của VietSolve. Việc sử dụng website đồng nghĩa với việc bạn đồng ý với các điều khoản dưới đây.",
      blocks: [
        {
          heading: "Quyền sở hữu trí tuệ",
          body: [
            "Toàn bộ nội dung, hình ảnh, thiết kế giao diện và biểu tượng thương hiệu trên website thuộc quyền sở hữu của VietSolve, trừ khi được ghi chú khác. Vui lòng không sao chép hoặc sử dụng lại cho mục đích thương mại khi chưa có sự đồng ý bằng văn bản.",
          ],
        },
        {
          heading: "Tính chính xác của thông tin",
          body: [
            "Chúng tôi cố gắng giữ thông tin trên website chính xác và cập nhật. Các mô tả về năng lực và quy trình mang tính giới thiệu; phạm vi công việc, thời gian và chi phí cụ thể của từng dự án được xác định trong hợp đồng riêng.",
            "Hình ảnh minh họa và giao diện demo trên website nhằm mục đích trình bày, không phải kết quả của một khách hàng cụ thể.",
          ],
        },
        {
          heading: "Liên kết bên ngoài",
          body: [
            "Website có thể chứa liên kết đến các trang bên ngoài. VietSolve không chịu trách nhiệm về nội dung hoặc chính sách của những trang đó.",
          ],
        },
        {
          heading: "Liên hệ",
          body: [contactLine],
        },
      ],
    },
  }[kind]

  /* The section being read is the last heading above the 35% line of the screen. */
  const [now, setNow] = useState("")
  useEffect(() => {
    const heads = [...document.querySelectorAll<HTMLElement>("#legal-body h2[id]")]
    const read = () => {
      let id = heads[0]?.id ?? ""
      for (const h of heads) if (h.getBoundingClientRect().top <= innerHeight * 0.35) id = h.id
      setNow(id)
    }
    read()
    addEventListener("scroll", read, { passive: true })
    return () => removeEventListener("scroll", read)
  }, [kind])

  const list = (
    <ul>
      {content.blocks.map((b) => {
        const id = slug(b.heading)
        return (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={now === id ? "true" : undefined}
              className={cn(
                "flex min-h-[44px] items-center text-base transition-colors hover:text-[var(--red)]",
                now === id ? "font-semibold text-[var(--red)]" : "text-[var(--graphite)]",
              )}
            >
              {b.heading}
            </a>
          </li>
        )
      })}
    </ul>
  )

  return (
    <Page cta={false}>
      <section id="top" data-tone={HERO.tone} className={HERO.className}>
        <div className="m-wrap flex min-h-[62vh] flex-col justify-end pb-14 pt-36">
          <Title lines={content.title[lang]} />
          <Follow className="mt-7 max-w-[42rem]">
            {w.note && <p className="mb-3 text-lg font-semibold">{w.note}</p>}
            <p lang="vi" className={cn("text-lg leading-relaxed", com && "text-[var(--graphite)]")}>
              {content.intro}
            </p>
            <p className="mt-4 text-base">{w.updated}</p>
          </Follow>
        </div>
      </section>

      <section
        id="legal-body"
        lang="vi"
        data-tone="light"
        className={cn("relative z-20 bg-white py-16 text-[var(--ink)] lg:py-28", com && "rounded-t-[36px]")}
      >
        <div className="m-wrap grid gap-12 lg:grid-cols-[4fr_7fr] lg:gap-20">
          <nav aria-label={w.contents} className="hidden lg:block">
            <div className="sticky top-28">{list}</div>
          </nav>
          <div className="max-w-[46rem]">
            <details className="mb-12 border-y border-black/15 py-2 lg:hidden">
              <summary className="flex min-h-[44px] cursor-pointer items-center text-lg font-semibold">{w.contents}</summary>
              {list}
            </details>
            <div className="grid gap-14">
              {content.blocks.map((b) => (
                <div key={b.heading}>
                  <h2 id={slug(b.heading)} className="site-display s-h3 scroll-mt-28">
                    {b.heading}
                  </h2>
                  {b.body.map((p) => (
                    <p key={p} className="mt-4 text-lg leading-relaxed text-[var(--graphite)]">
                      {p}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Page>
  )
}
