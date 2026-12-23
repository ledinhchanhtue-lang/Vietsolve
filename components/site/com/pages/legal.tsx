"use client"

import { Follow, HERO, Page, Title } from "./kit"
import { LegalBody, useLegal } from "../../legal"

export default function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const { title, intro, blocks, w } = useLegal(kind)
  return (
    <Page cta={false}>
      <section id="top" data-tone={HERO.tone} className={HERO.className}>
        <div className="m-wrap flex min-h-[62vh] flex-col justify-end pb-14 pt-36">
          <Title lines={title} />
          <Follow className="mt-7 max-w-[42rem]">
            {w.note && <p className="mb-3 text-lg font-semibold">{w.note}</p>}
            <p lang="vi" className="text-lg leading-relaxed text-[var(--graphite)]">
              {intro}
            </p>
            <p className="mt-4 text-base">{w.updated}</p>
          </Follow>
        </div>
      </section>
      <section
        id="legal-body"
        lang="vi"
        data-tone="light"
        className="relative z-20 rounded-t-[36px] bg-white py-16 text-[var(--ink)] lg:py-28"
      >
        <LegalBody blocks={blocks} />
      </section>
    </Page>
  )
}
