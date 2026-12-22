"use client"

import type { ReactNode } from "react"
import { Pacifico } from "next/font/google"
import { PrimaryButton, SecondaryButton } from "@/components/ui-kit/button"
import { HeroTech } from "@/components/tech/hero-tech"
import { LacFlight } from "@/components/tech/lac-flight"
import { cn } from "@/lib/utils"
import { useLanguage } from "@/lib/i18n"

const pacifico = Pacifico({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-pacifico",
})

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative flex items-center overflow-hidden pt-24 pb-14 lg:pt-28 lg:pb-16 lg:min-h-[88vh]">
      <HeroTech />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-4 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-8 lg:px-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,29rem)]">
        <div className="order-2 space-y-6 text-center lg:order-1 lg:text-left">
          <div className="space-y-5">
            <div className="inline-flex items-center rounded-full border border-red-200 bg-white/80 px-5 py-2.5 text-xs font-semibold tracking-wide text-gray-900 sm:text-sm">
              <span className="mr-3 h-2 w-2 rounded-full bg-red-600" />
              <span>{t.hero.badge}</span>
            </div>

            {/* Each line rises out of its own mask. Pure CSS, so the headline
                never waits for JavaScript. */}
            <h1 className="text-3xl font-bold leading-[1.12] tracking-tight text-gray-900 sm:text-4xl md:text-5xl xl:text-[3.5rem]">
              <HeadlineLine index={0}>{t.hero.title1}</HeadlineLine>
              <HeadlineLine index={1}>{t.hero.title2}</HeadlineLine>
              <HeadlineLine index={2}>
                <span className="relative inline-block">
                  <span className={cn("text-red-600", pacifico.className)}>{t.hero.titleAccent}</span>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-0 right-0 h-[3px] rounded-full bg-gradient-to-r from-red-600 via-red-500 to-transparent"
                  />
                </span>
                {t.hero.title3 && <> {t.hero.title3}</>}
              </HeadlineLine>
            </h1>

            <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-700 sm:text-lg lg:mx-0">
              {t.hero.descP1}
              <span className="font-semibold text-red-600">{t.hero.descH1}</span>
              {t.hero.descP2}
              <span className="font-semibold text-red-600">{t.hero.descH2}</span>
              {t.hero.descP3}
              <span className="font-semibold text-red-600">{t.hero.descH3}</span>
              {t.hero.descP4}
            </p>
          </div>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <PrimaryButton href="/contact">{t.hero.ctaStart}</PrimaryButton>
            <SecondaryButton href="/case-studies" className="border-gray-300 bg-white/80">
              {t.hero.ctaSecondary}
            </SecondaryButton>
          </div>
        </div>

        {/* The drum is wider than its column on purpose — it bleeds toward the
            page edge so the bird reads as large without squeezing the copy. */}
        <div className="order-1 flex justify-center lg:order-2 lg:justify-start">
          <LacFlight className="relative aspect-square w-[15.5rem] sm:w-[20rem] lg:w-[29rem] lg:shrink-0 xl:w-[36rem]" />
        </div>
      </div>
    </section>
  )
}

function HeadlineLine({ index, children }: { index: number; children: ReactNode }) {
  return (
    <span className="vs-line">
      <span className="vs-line-in" style={{ animationDelay: `${0.1 + index * 0.1}s` }}>
        {children}{" "}
      </span>
    </span>
  )
}
