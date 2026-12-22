import { Be_Vietnam_Pro } from "next/font/google"
import Image from "next/image"
import Link from "next/link"

const body = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "600"] })

const samples = [
  { n: 1, name: "Đêm thép", line: "Nền đen đỏ, chim lao tới, logo mở thành cổng vào trang trắng." },
  { n: 2, name: "Tháo lắp", line: "Nền trắng. Chim tự ráp, rồi tháo từng bộ phận để giới thiệu 6 dịch vụ." },
  { n: 3, name: "Áp phích đỏ", line: "Nền đỏ VietSolve, chim thép sải cánh, chữ cỡ lớn, dịch vụ xếp chồng." },
]

export default function Page() {
  return (
    <main id="main" className={`${body.className} min-h-screen bg-white px-5 py-14 text-[#15161a] lg:px-10`}>
      <h1 className="text-4xl font-semibold tracking-tight">Chọn mẫu trang chủ</h1>
      <ul className="mt-10 grid gap-8 lg:grid-cols-3">
        {samples.map((s) => (
          <li key={s.n}>
            <Link href={`/mau/${s.n}`} className="group block">
              <Image
                src={`/images/mau/mau-${s.n}.webp`}
                alt=""
                width={1200}
                height={750}
                unoptimized
                className="w-full rounded-2xl transition-transform duration-500 group-hover:-translate-y-1.5"
              />
              <span className="mt-5 block text-2xl font-semibold tracking-tight group-hover:text-[#db0004]">
                Mẫu {s.n}: {s.name}
              </span>
              <span className="mt-1.5 block text-base leading-relaxed text-[#4b4f57]">{s.line}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
