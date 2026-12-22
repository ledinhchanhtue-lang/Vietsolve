"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { LOGO_BIRD_PATH, LOGO_TEXT_PATH, LOGO_VIEWBOX } from "@/lib/lac-path"
import { readVerified, siteConfig } from "@/lib/site-config"

const links = [
  { href: "/about", label: "Về chúng tôi" },
  { href: "/services", label: "Dịch vụ" },
  { href: "/case-studies", label: "Case Study" },
  { href: "/contact", label: "Liên hệ" },
  { href: "/privacy", label: "Chính sách bảo mật" },
  { href: "/terms", label: "Điều khoản" },
]

/** Closing strip: real address and email, and the whole logo, large. */
export function SampleFooter({ tone = "light" }: { tone?: "light" | "dark" | "red" }) {
  const email = readVerified(siteConfig.contact.email)
  const address = readVerified(siteConfig.contact.address)
  const light = tone === "light"
  const colors = {
    light: { background: "#fff", color: "#15161a" },
    dark: { background: "#15161a", color: "#fff" },
    red: { background: "#db0004", color: "#fff" },
  }[tone]
  return (
    <footer data-tone={tone} className="relative overflow-hidden" style={colors}>
      <div className="m-wrap relative z-20 grid gap-12 pb-28 pt-20 md:grid-cols-2 lg:grid-cols-[6fr_3fr_3fr] lg:items-end lg:pt-28">
        {/* The wrapper is what gets observed: a fully clipped element never counts as in view. */}
        <motion.div
          className="max-w-[620px] md:col-span-2 lg:col-span-1"
          initial="off"
          whileInView="on"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.svg
            viewBox={LOGO_VIEWBOX}
            className="w-full"
            role="img"
            aria-label="VietSolve"
            variants={{ off: { clipPath: "inset(0 100% 0 0)" }, on: { clipPath: "inset(0 0% 0 0)" } }}
            transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
          >
            <path d={LOGO_TEXT_PATH} fillRule="evenodd" fill="currentColor" />
            <path d={LOGO_BIRD_PATH} fillRule="evenodd" fill={light ? "#db0004" : "#fff"} />
          </motion.svg>
        </motion.div>
        <div className="space-y-3 text-base leading-relaxed">
          {address && (
            <p>
              {address.line1}
              <br />
              {address.line2}
            </p>
          )}
          {email && (
            <a
              href={`mailto:${email}`}
              className="inline-flex min-h-[44px] items-center font-semibold underline underline-offset-4"
            >
              {email}
            </a>
          )}
        </div>
        <ul className="grid grid-cols-2 gap-x-6 text-base lg:grid-cols-1">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="inline-flex min-h-[44px] items-center opacity-80 hover:opacity-100"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <p className="sr-only">© {new Date().getFullYear()} VietSolve</p>
    </footer>
  )
}
