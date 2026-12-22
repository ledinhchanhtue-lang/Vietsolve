"use client"

import { useRef, useState } from "react"
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion"
import { PenTool, Route, Search } from "lucide-react"
import { useLanguage } from "@/lib/i18n"
import { IconTile } from "@/components/ui-kit/icon-tile"
import { SectionHeading } from "@/components/ui-kit/section-heading"
import { LacMark } from "@/components/tech/lac-mark"
import { cn } from "@/lib/utils"

/**
 * Process — the reader's scroll draws the line, and the Lạc bird leads it.
 *
 * Desktop: a horizontal line across the three columns. Mobile: a vertical rail
 * beside the stacked steps. A step lights up when the line reaches it and dims
 * again on the way back. No pinning — the page never stops scrolling.
 */
export default function HowWeWork() {
  const { t } = useLanguage()
  const track = useRef<HTMLDivElement>(null)
  const [reached, setReached] = useState(-1)

  const { scrollYProgress } = useScroll({ target: track, offset: ["start 82%", "end 58%"] })
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  const along = useTransform(progress, [0, 1], ["0%", "97%"])

  const steps = [
    { number: "01", title: t.howWeWork.step1Title, description: t.howWeWork.step1Desc, icon: Search },
    { number: "02", title: t.howWeWork.step2Title, description: t.howWeWork.step2Desc, icon: PenTool },
    { number: "03", title: t.howWeWork.step3Title, description: t.howWeWork.step3Desc, icon: Route },
  ]

  // Steps start at 0, 1/3 and 2/3 of the track.
  useMotionValueEvent(progress, "change", (p) => {
    setReached(p < 0.02 ? -1 : Math.min(steps.length - 1, Math.floor(p * steps.length + 0.02)))
  })

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          lines={t.howWeWork.titleLines}
          subtitle={t.howWeWork.subtitle}
          className="mb-20"
        />

        <div ref={track} className="relative">
          {/* Desktop line. The clip keeps the travelling bird from widening the page. */}
          <div className="absolute inset-x-0 -top-10 hidden h-16 [overflow-x:clip] md:block" aria-hidden="true">
            <span className="absolute inset-x-0 bottom-0 h-px bg-gray-200" />
            <motion.span
              className="absolute inset-x-0 bottom-0 h-0.5 origin-left rounded-full bg-red-600"
              style={{ scaleX: useTransform(progress, (p) => p * 0.97) }}
            />
            <motion.span className="absolute inset-0" style={{ x: along }}>
              <LacMark className="absolute bottom-7 left-0 h-9 w-9 -translate-x-1/4 text-red-600" />
            </motion.span>
          </div>

          {/* Mobile rail */}
          <div className="absolute bottom-0 left-6 top-6 w-px bg-gray-200 md:hidden" aria-hidden="true">
            <motion.span
              className="absolute inset-0 -left-px w-0.5 origin-top rounded-full bg-red-600"
              style={{ scaleY: progress }}
            />
          </div>

          <div className="relative grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
            {steps.map((step, index) => {
              const on = index <= reached
              return (
                <div key={step.number} className="group relative pl-20 md:pl-0">
                  <span
                    className={cn(
                      "absolute left-0 top-0 z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 text-lg font-bold transition-all duration-500 md:relative",
                      on
                        ? "border-red-600 bg-red-600 text-white shadow-[0_8px_20px_-8px_rgb(var(--vs-red)_/_0.6)]"
                        : "border-gray-200 bg-white text-gray-500",
                    )}
                  >
                    {step.number}
                  </span>

                  <div className="md:mt-6">
                    <IconTile icon={step.icon} size="md" />
                    <h3 className="mt-5 text-xl font-bold text-gray-900">{step.title}</h3>
                    <p className="mt-3 max-w-[38ch] leading-relaxed text-gray-600">{step.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
