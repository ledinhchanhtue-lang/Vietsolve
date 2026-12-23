"use client"

import { useMemo } from "react"
import { cn } from "@/lib/utils"
import type { Cue } from "../../bird/stage"
import { BriefForm, useBrief } from "../../brief"
import { DrawLine, Rise, SlideLines } from "../../fx"
import { Blueprint, Follow, HERO, Page, PageBird, Title, still } from "./kit"

/** The bird lies in parts and closes up while the brief is being filled in. */
const flight = (open: number): Cue[] => [
  {
    el: "#top",
    at: 0,
    shot: { ...still, x: 0.5, y: 0.02, size: 1.12, rx: 0.12, ry: -0.82, rz: -0.12, flap: 0.5, explode: open, beat: 0.4 },
    mobile: { x: 0.08, y: 0.46, size: 0.48 },
  },
  // Keeps to the right until the opening text has gone, then crosses behind the form.
  {
    el: "#contact-form",
    at: 0,
    view: 0.32,
    shot: { ...still, x: 0.46, y: 0.42, size: 0.98, rx: 0.1, ry: -0.6, rz: -0.08, flap: 0.5, explode: open, beat: 0.5 },
    mobile: { x: 0.2, y: 1.7, size: 0.5 },
  },
  {
    el: "#contact-form",
    at: 0,
    shot: { ...still, x: -0.56, y: 0.32, size: 0.78, rx: 0.1, ry: 0.86, rz: 0.12, flap: 0.5, explode: open, beat: 0.5 },
    mobile: { x: 0.2, y: 2.4, size: 0.5 },
  },
  {
    el: "#contact-form",
    at: 1,
    view: 1,
    shot: { ...still, x: -0.56, y: 0.32, size: 0.78, rx: 0.1, ry: 0.86, rz: 0.12, flap: 0.5, explode: open, beat: 0.5 },
    mobile: { x: 0.2, y: 2.6, size: 0.5 },
  },
  { el: "#contact-form", at: 1, view: 0.2, shot: { ...still, x: 0.3, y: 2.6, size: 0.9, rx: -0.4, ry: 1, rz: 0.3, flap: 0.8 } },
]

export default function ContactPage() {
  const brief = useBrief()
  const { c, t, w, over, parts, built, email, phone, address } = brief
  const cues = useMemo(() => flight(0.95 * (1 - built / 4)), [built])

  return (
    <Page cta={false}>
      <PageBird cues={cues} />

      {/* ── Opening ── */}
      <section id="top" data-tone={HERO.tone} className={cn("relative overflow-hidden", HERO.className)}>
        <Blueprint x={380} y={-20} />
        <div className="m-wrap relative z-20 flex min-h-[88vh] flex-col justify-end pb-16 pt-[46vh] lg:pb-20 lg:pt-28">
          <Title lines={w.title} className="lg:whitespace-nowrap" />
          <Follow className="mt-7 max-w-[33rem]" i={5}>
            <p className="text-lg leading-relaxed text-[var(--graphite)]">{t.desc}</p>
          </Follow>
        </div>
      </section>

      {/* ── Brief ── */}
      <section
        id="contact-form"
        data-tone={HERO.tone}
        className={cn("relative scroll-mt-0 pb-20 lg:pb-28 lg:pt-24", HERO.className)}
      >
        <div className="m-wrap grid items-start gap-10 lg:grid-cols-[4fr_7fr] lg:gap-16">
          <div className="sticky top-0 z-20 hidden h-screen max-h-[860px] flex-col justify-end pb-14 lg:-mt-24 lg:flex">
            <p className="text-lg font-semibold" role="status">
              {built}/4 {w.built}
            </p>
            <ul className="mt-4">
              {w.parts.map((name, i) => {
                const on = over || parts[i]
                return (
                  <li key={name} className="flex min-h-[40px] items-center gap-4 text-lg">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-3 w-3 shrink-0 border-2 transition-all duration-500",
                        "rounded-full border-[var(--red)]",
                        on ? "bg-[var(--red)]" : "bg-transparent",
                      )}
                    />
                    <span className={cn("transition-opacity duration-500", !on && "opacity-75")}>{name}</span>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="s-r relative z-20 bg-white p-6 text-[var(--ink)] sm:p-10 lg:p-14">
            <BriefForm
              brief={brief}
              soft
              note={
                <p className="text-base text-[var(--graphite)] lg:hidden">
                  {built}/4 {w.built}
                </p>
              }
            />
          </div>
        </div>
      </section>

      {/* ── What happens next, and how to reach us ── */}
      <section
        data-tone="light"
        className="relative z-20 bg-white py-24 text-[var(--ink)] lg:py-36 rounded-t-[36px]"
      >
        <div className="m-wrap">
          <SlideLines className="site-display s-h2" lines={[w.next]} />
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0 lg:mt-16">
            {[t.next1, t.next2, t.next3].map((x, i) => (
              <li key={x}>
                <DrawLine color="#db0004" delay={i * 0.3} />
                <Rise delay={i * 0.18} className="pr-10 pt-7">
                  <p className="text-base text-[var(--graphite)]">
                    {c.step} {i + 1}
                  </p>
                  <p className="mt-2 text-xl font-semibold leading-snug">{x}</p>
                </Rise>
              </li>
            ))}
          </ol>
          <dl className="mt-20 grid gap-10 md:grid-cols-3 lg:mt-28">
            {email && (
              <div>
                <dt className="text-base text-[var(--graphite)]">{t.emailLabel}</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex min-h-[44px] items-center text-xl font-semibold underline decoration-[var(--red)] decoration-2 underline-offset-[6px]"
                  >
                    {email}
                  </a>
                </dd>
              </div>
            )}
            {phone && (
              <div>
                <dt className="text-base text-[var(--graphite)]">{t.fPhone}</dt>
                <dd className="mt-1">
                  <a
                    href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                    className="inline-flex min-h-[44px] items-center text-xl font-semibold underline decoration-[var(--red)] decoration-2 underline-offset-[6px]"
                  >
                    {phone}
                  </a>
                </dd>
              </div>
            )}
            {address && (
              <div>
                <dt className="text-base text-[var(--graphite)]">{w.address}</dt>
                <dd className="mt-2.5 text-xl font-semibold leading-snug">
                  {address.line1}
                  <br />
                  {address.line2}
                </dd>
              </div>
            )}
            <div>
              <dt className="text-base text-[var(--graphite)]">{t.responseLabel}</dt>
              <dd className="mt-2.5 text-xl font-semibold leading-snug">{t.responseValue}</dd>
            </div>
          </dl>
        </div>
      </section>
    </Page>
  )
}
