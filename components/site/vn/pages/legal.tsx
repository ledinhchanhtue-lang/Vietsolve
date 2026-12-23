"use client"

import { LegalBody, useLegal } from "../../legal"
import { Page, poster } from "../poster"

/** Long text: the wall-size title stays, the rest is there to be read. */
export default function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const { title, intro, blocks, w } = useLegal(kind)
  return (
    <Page cta={false}>
      <section id="top" data-tone="red" className="bg-[var(--red)] pb-20 pt-32 text-white lg:pb-24">
        <div className="v-edge grid gap-8 lg:grid-cols-[8fr_4fr] lg:items-end lg:gap-16">
          <h1 className="text-[clamp(4.2rem,15vw,15.5rem)]" style={{ ...poster, lineHeight: 1.1 }}>
            {title.map((l) => (
              <span key={l} className="block">
                {l}{" "}
              </span>
            ))}
          </h1>
          <div className="s-follow lg:pb-6" style={{ "--i": 3 } as React.CSSProperties}>
            {w.note && <p className="mb-3 text-lg font-semibold">{w.note}</p>}
            <p lang="vi" className="text-lg leading-relaxed">
              {intro}
            </p>
            <p className="mt-4 text-base">{w.updated}</p>
          </div>
        </div>
      </section>
      <div className="bg-[var(--red)]">
        <section
          id="legal-body"
          lang="vi"
          data-tone="light"
          className="relative rounded-t-[28px] bg-white py-16 text-[var(--ink)] lg:py-28"
        >
          <LegalBody blocks={blocks} />
        </section>
      </div>
    </Page>
  )
}
