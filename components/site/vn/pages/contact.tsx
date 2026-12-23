"use client"

import type { Shot } from "../../bird/stage"
import { BriefForm, useBrief } from "../../brief"
import { Rise } from "../../fx"
import { Page, Poster, Wall, fill, poster } from "../poster"
import { useWall } from "../wall"

const pose: Partial<Shot> = { rx: -0.46, ry: 0.86, rz: 0.2, flap: 0.4 }

/* A question on the wall, and a white sheet to answer it on. */
export default function ContactPage() {
  const brief = useBrief()
  const { c, t, w, email, phone, address } = brief
  const wall = useWall().contact
  const link = "inline-flex min-h-[44px] items-center text-xl font-semibold underline decoration-[var(--red)] decoration-2 underline-offset-[6px]"
  return (
    <Page cta={false}>
      <Poster h1={wall.h1} top={wall.top} big={wall.big} pose={pose} />

      <div className="relative z-20 bg-[var(--red)]">
        <section
          id="contact-form"
          data-tone="light"
          className="rounded-t-[28px] bg-white pb-20 pt-24 text-[var(--ink)] lg:pb-32"
        >
          <div className="v-edge grid items-start gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
            <div className="lg:sticky lg:top-24">
              <Wall lines={wall.form} className="!text-[clamp(3.2rem,7.4vw,7.6rem)]" />
              <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-[var(--graphite)]">{t.desc}</p>
              <dl className="mt-8 border-b-2 border-[var(--ink)]">
                {phone && (
                  <Fact label={t.fPhone}>
                    <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className={link}>
                      {phone}
                    </a>
                  </Fact>
                )}
                {address && (
                  <Fact label={w.address}>
                    {address.line1}
                    <br />
                    {address.line2}
                  </Fact>
                )}
                <Fact label={t.responseLabel}>{t.responseValue}</Fact>
              </dl>
            </div>
            <div className="lg:border-l-2 lg:border-[var(--ink)] lg:pl-14 xl:pl-20">
              <BriefForm brief={brief} />
            </div>
          </div>
        </section>
      </div>

      {/* ── What happens next: the numbers are the real order ── */}
      <section data-tone="dark" className="relative z-20 bg-[var(--ink)] py-24 text-white lg:py-32">
        <Wall lines={wall.next} accent={false} className="v-edge" />
        <ol className="v-edge mt-12 grid gap-10 md:grid-cols-3 md:gap-8 lg:mt-16">
          {[t.next1, t.next2, t.next3].map((x, i) => (
            <li key={x} className="border-t-2 border-white pt-2">
              <Rise delay={i * 0.12} className="flex items-start gap-5 md:block">
                <p className="text-[clamp(6rem,17vw,17rem)] text-[#ff3b33]" style={{ ...poster, lineHeight: 1.05 }}>
                  <span className="sr-only">{c.step} </span>
                  {i + 1}
                </p>
                <p className="max-w-[24rem] text-xl font-semibold leading-snug max-md:pt-6">{x}</p>
              </Rise>
            </li>
          ))}
        </ol>
      </section>

      {/* ── The address, as wide as the wall ── */}
      {email && (
        <section data-tone="red" className="relative z-20 overflow-hidden bg-[var(--red)] py-20 text-white lg:py-24">
          <p className="v-edge text-lg font-semibold">{t.emailLabel}</p>
          <a
            href={`mailto:${email}`}
            className="v-edge block whitespace-nowrap underline decoration-transparent decoration-[0.05em] underline-offset-[0.08em] transition-colors duration-300 hover:decoration-white"
            style={{ ...poster, lineHeight: 1.24, fontSize: fill(email, 40) }}
          >
            {email}
          </a>
        </section>
      )}
    </Page>
  )
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-6 border-t-2 border-[var(--ink)] py-3 sm:grid-cols-[9rem_1fr] sm:items-baseline">
      <dt className="text-base text-[var(--graphite)]">{label}</dt>
      <dd className="text-lg font-semibold leading-snug">{children}</dd>
    </div>
  )
}
