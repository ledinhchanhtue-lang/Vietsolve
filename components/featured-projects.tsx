"use client"

import { motion } from "framer-motion"
import { useLanguage } from "@/lib/i18n"
import { TextLink } from "@/components/ui-kit/button"
import { TechLayer } from "@/components/tech/tech-layer"

/**
 * Homepage partner wall — REAL partner logos only.
 *
 * Owner's direction: show the partners' real logo files (from the machine's
 * work folder "Đối tác/"), no project detail. Only partners we actually have a
 * logo asset for appear here — no wordmark placeholders, no invented clients.
 * Logos were optimised to webp under /public/images/partners/.
 *
 * TO THE OWNER: to add a partner, drop its logo in /public/images/partners/
 * and add an entry below (keep width/height = the file's real pixel size so the
 * row doesn't shift while loading).
 */
type Partner = { name: string; logo: string; w: number; h: number }

const partners: Partner[] = [
  { name: "Go Camping", logo: "/images/partners/go-camping.webp", w: 440, h: 320 },
  { name: "XETV", logo: "/images/partners/xetv.webp", w: 440, h: 294 },
  { name: "2Phong", logo: "/images/partners/2phong.webp", w: 440, h: 344 },
  { name: "MJade", logo: "/images/partners/mjade.webp", w: 440, h: 430 },
  { name: "Chan Roast", logo: "/images/partners/chan-roast.webp", w: 440, h: 440 },
]

export default function FeaturedProjects() {
  const { t } = useLanguage()

  if (partners.length === 0) return null

  return (
    <section className="relative py-16 lg:py-24 bg-white">
      <TechLayer>
        <div className="absolute inset-0 vs-grid-1 vs-mask-center" />
      </TechLayer>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-12"
        >
          <div>
            <p className="text-xs sm:text-sm font-semibold text-red-600 uppercase tracking-wider">
              {t.featured.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
              {t.featured.title}
            </h2>
          </div>
          <div className="shrink-0">
            <TextLink href="/case-studies">{t.featured.viewAll}</TextLink>
          </div>
        </motion.div>

        {/* Logo wall — real partner logos in bordered plates, full colour, a
            subtle lift and LED edge on hover. One system, honest assets. */}
        <div className="flex flex-wrap items-stretch justify-center gap-5 sm:gap-6">
          {partners.map((p, index) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group relative flex min-h-[140px] w-full max-w-[300px] items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-white px-8 py-10 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-200 hover:shadow-[0_18px_40px_-24px_rgba(0,0,0,0.3)] sm:w-[300px]"
            >
              {/* LED edge resolves on hover — same language as the cards */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 bottom-0 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-red-500 to-transparent transition-transform duration-300 group-hover:scale-x-100"
              />
              <img
                src={p.logo}
                alt={`${p.name} — đối tác của VietSolve`}
                width={p.w}
                height={p.h}
                loading="lazy"
                decoding="async"
                className="max-h-16 w-auto object-contain opacity-90 transition-opacity duration-300 group-hover:opacity-100 sm:max-h-[72px]"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
