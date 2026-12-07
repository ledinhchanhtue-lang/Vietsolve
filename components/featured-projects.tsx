"use client"

import { motion } from "framer-motion"
import { useLanguage } from "@/lib/i18n"
import { projects } from "@/lib/content/projects"
import { TextLink } from "@/components/ui-kit/button"
import { TechLayer } from "@/components/tech/tech-layer"

/**
 * Homepage "projects delivered" — a PARTNER LOGO WALL, not detail cards.
 *
 * Owner's direction: this section shows only the partners/clients, no project
 * detail (industry, summary, deliverables). We have no real logo image files
 * yet, so each partner is rendered as a clean text WORDMARK (honest — no
 * fabricated logo graphics). The brand portion of the name is used (the part
 * before "—"), so "ABA — VIAS 2025" reads as "ABA".
 *
 * TO THE OWNER: drop real partner logo files into /public/images/partners/ and
 * add a `logo` path per project; swap the wordmark for <Image> when present.
 *
 * Real partners only, from lib/content/projects.ts. No invented clients.
 */
export default function FeaturedProjects() {
  const { t } = useLanguage()
  const shown = projects.slice(0, 8)

  if (shown.length === 0) return null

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

        {/* Logo wall — bordered plates, monochrome wordmarks that resolve to the
            brand accent on hover. One system, four marks. */}
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 sm:grid-cols-4">
          {shown.map((project, index) => {
            const brand = project.name.split("—")[0].trim()
            return (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (index % 4) * 0.08 }}
                className="group relative flex min-h-[132px] items-center justify-center bg-white px-5 py-8 transition-colors duration-300 sm:min-h-[150px]"
              >
                {/* LED edge resolves on hover — same language as the cards */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-5 bottom-0 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-red-500 to-transparent transition-transform duration-300 group-hover:scale-x-100"
                />
                <span className="select-none text-center text-lg font-bold uppercase tracking-[0.12em] text-gray-400 transition-colors duration-300 group-hover:text-red-600 sm:text-xl">
                  {brand}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
