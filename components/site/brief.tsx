"use client"

import Link from "next/link"
import { ArrowUpRight, ChevronDown, Loader2 } from "lucide-react"
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import { siteConfig, readVerified } from "@/lib/site-config"
import { cn } from "@/lib/utils"
import { useCopy } from "./copy"
import { ArrowButton } from "./fx"
import { useWords } from "./words"

/**
 * The brief form of both websites: one set of rules, two looks.
 *
 * Sending is real: POST to NEXT_PUBLIC_CONTACT_ENDPOINT when it is set, otherwise the visitor's
 * own mail app opens with everything filled in. In that case the page says "ready to send", never
 * "received". Nothing that was typed is lost on failure.
 */
const CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? ""

type Status = "idle" | "sending" | "sent" | "draft" | "error"
type Errors = Partial<Record<"name" | "email" | "phone" | "type" | "message" | "consent", string>>

/** `type`, `budget` and `timeline` hold ids, so a choice survives a change of language. */
const EMPTY = {
  name: "",
  email: "",
  phone: "",
  company: "",
  role: "",
  type: "",
  budget: "",
  timeline: "",
  message: "",
  consent: false,
}

/** Short and older spellings of ?service=. Every real service id works as it is. */
const alias: Record<string, string> = {
  branding: "branding-strategy",
  marketing: "marketing-growth",
  media: "media-creative",
  website: "website-digital",
  ai: "ai-agents",
  "ai-automation": "ai-agents",
  data: "data-seo-analytics",
  "data-analytics": "data-seo-analytics",
  consulting: "undecided",
}


/** Everything the form knows and does. */
export function useBrief() {
  const c = useCopy()
  const t = c.t.contact
  const w = useWords().contact
  const [form, setForm] = useState({ ...EMPTY })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>("idle")
  const done = useRef<HTMLDivElement>(null)

  const email = readVerified(siteConfig.contact.email)
  const phone = readVerified(siteConfig.contact.phone)
  const address = readVerified(siteConfig.contact.address)

  const types = [...c.services.map((s) => ({ id: s.id, label: s.name })), { id: "undecided", label: t.typeUndecided }]
  const budgets = [t.budget1, t.budget2, t.budget3, t.budget4, t.budget5]
  const times = [t.time1, t.time2, t.time3, t.time4]

  const parts = [
    Boolean(form.name.trim() && form.email.trim() && form.phone.trim()),
    Boolean(form.type),
    Boolean(form.message.trim()),
    form.consent,
  ]
  const over = status === "sent" || status === "draft"
  const built = over ? 4 : parts.filter(Boolean).length

  /* Arriving from /services: carry the choice over and bring the form into view.
     Read once on mount; a static export has no server-side search params. */
  useEffect(() => {
    const param = new URLSearchParams(location.search).get("service")?.toLowerCase()
    if (!param) return
    const id = alias[param] ?? param
    if (id !== "undecided" && !c.services.some((s) => s.id === id)) return
    setForm((f) => (f.type ? f : { ...f, type: id }))
    const wait = setTimeout(() => {
      document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth", block: "start" })
    }, 60)
    return () => clearTimeout(wait)
    // Mount only: running again would overwrite a choice the visitor has already made.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // The form is replaced by a message: take keyboard and screen reader there.
  useEffect(() => {
    if (!over) return
    // The page is much shorter now: bring the message clear of the menu bar.
    done.current?.focus({ preventScroll: true })
    done.current?.scrollIntoView({ block: "start" })
  }, [over])

  const set = (key: keyof typeof EMPTY, value: string | boolean) => {
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key as keyof Errors]) setErrors((e) => ({ ...e, [key]: "" }))
  }

  const validate = () => {
    const next: Errors = {}
    if (!form.name.trim()) next.name = t.errName
    if (!form.email.trim()) next.email = t.errEmail
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = t.errEmailFormat
    if (!form.phone.trim()) next.phone = t.errPhone
    if (!form.type) next.type = t.errType
    if (!form.message.trim()) next.message = t.errMessage
    if (!form.consent) next.consent = t.errConsent
    setErrors(next)
    return next
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const [first] = Object.keys(validate())
    if (first) {
      // A timeout, not a frame: frames are skipped in background tabs.
      setTimeout(() => {
        const el = document.getElementById(`f-${first}`)
        el?.focus({ preventScroll: true })
        el?.scrollIntoView({ block: "center", behavior: "smooth" })
      }, 0)
      return
    }
    const out = {
      ...form,
      type: types.find((x) => x.id === form.type)?.label ?? "",
      budget: budgets[Number(form.budget) - 1] ?? "",
      timeline: times[Number(form.timeline) - 1] ?? "",
    }
    setStatus("sending")
    try {
      if (CONTACT_ENDPOINT) {
        const res = await fetch(CONTACT_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(out),
        })
        if (!res.ok) throw new Error(String(res.status))
        setStatus("sent")
        setForm({ ...EMPTY })
        return
      }
      if (!email) throw new Error("no-channel")
      const rows = [
        [t.fName, out.name],
        [t.fEmail, out.email],
        [t.fPhone, out.phone],
        [t.fCompany, out.company],
        [t.fRole, out.role],
        [t.fType, out.type],
        [t.fBudget, out.budget],
        [t.fTimeline, out.timeline],
      ].filter(([, v]) => v)
      const body = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${out.message}`
      location.href = `mailto:${email}?subject=${encodeURIComponent(
        `[Viet Solve] ${out.company || out.name}`,
      )}&body=${encodeURIComponent(body)}`
      setStatus("draft")
    } catch {
      setStatus("error")
    }
  }

  const field = (name: "name" | "email" | "phone" | "company" | "role", label: string, auto: string, type = "text") => {
    const must = name === "name" || name === "email" || name === "phone"
    const error = must ? errors[name] : undefined
    return (
      <Field id={name} label={label} must={must} note={must ? undefined : t.optional} error={error}>
        <input
          id={`f-${name}`}
          name={name}
          type={type}
          autoComplete={auto}
          value={form[name]}
          onChange={(e) => set(name, e.target.value)}
          aria-required={must}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `err-${name}` : undefined}
          className="s-input"
        />
      </Field>
    )
  }

  const select = (name: "budget" | "timeline", label: string, empty: string, options: string[]) => (
    <Field id={name} label={label} note={t.optional}>
      <span className="relative block">
        <select
          id={`f-${name}`}
          name={name}
          value={form[name]}
          onChange={(e) => set(name, e.target.value)}
          className="s-input cursor-pointer appearance-none pr-9"
        >
          <option value="">{empty}</option>
          {options.map((o, i) => (
            <option key={o} value={i + 1}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" size={20} className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2" />
      </span>
    </Field>
  )

  return { c, t, w, form, set, errors, status, setStatus, done, over, parts, built, submit, field, select, types, budgets, times, email, phone, address }
}

/** The fields, or the message that replaces them. `soft` = round corners (.com). */
export function BriefForm({
  brief,
  soft = false,
  note,
}: {
  brief: ReturnType<typeof useBrief>
  soft?: boolean
  /** Shown beside the send button. */
  note?: ReactNode
}) {
  const { t, w, form, set, errors, status, setStatus, done, over, submit, field, select, types, budgets, times, email } = brief
  return over ? (
        <div ref={done} tabIndex={-1} role="status" className="scroll-mt-28 outline-none lg:min-h-[50vh]">
          <h2 className="site-display s-word">{status === "sent" ? t.successTitle : w.draftTitle}</h2>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-[var(--graphite)]">
            {status === "sent" ? (
              t.successBody
            ) : (
              <>
                {w.draftBody}{" "}
                <a href={`mailto:${email}`} className="font-semibold text-[var(--red)] underline underline-offset-4">
                  {email}
                </a>
                .
              </>
            )}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <ArrowButton href="/case-studies" look="red">
              {t.successCta}
            </ArrowButton>
            {status === "draft" && (
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="min-h-[44px] text-base font-semibold underline decoration-[var(--red)] decoration-2 underline-offset-[6px]"
              >
                {w.draftBack}
              </button>
            )}
          </div>
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          <h2 className="site-display s-h3">{t.formTitle}</h2>
          <p className="mt-2 text-base text-[var(--graphite)]">{t.formHint}</p>

          <div className="mt-9 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {field("name", t.fName, "name")}
            {field("email", t.fEmail, "email", "email")}
            {field("phone", t.fPhone, "tel", "tel")}
            {field("company", t.fCompany, "organization")}
            <div className="sm:col-span-2">{field("role", t.fRole, "organization-title")}</div>
          </div>

          <fieldset className="mt-10" aria-describedby={errors.type ? "err-type" : undefined}>
            <legend className="text-base font-semibold">
              {t.fType} <Must />
            </legend>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {types.map((x, i) => (
                <label key={x.id} className="relative cursor-pointer">
                  <input
                    // First option carries the id that errors jump to.
                    id={i === 0 ? "f-type" : undefined}
                    type="radio"
                    name="type"
                    value={x.id}
                    checked={form.type === x.id}
                    onChange={() => set("type", x.id)}
                    aria-invalid={Boolean(errors.type)}
                    className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  />
                  <span
                    className={cn(
                      "flex min-h-[48px] items-center border-2 px-5 text-base font-semibold transition-colors duration-200",
                      "border-[#d3d6da] peer-hover:border-[var(--ink)]",
                      "peer-checked:border-[var(--red)] peer-checked:bg-[var(--red)] peer-checked:text-white",
                      "peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--ink)]",
                      soft && "rounded-full",
                    )}
                  >
                    {x.label}
                  </span>
                </label>
              ))}
            </div>
            <Problem id="type" text={errors.type} />
          </fieldset>

          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {select("budget", t.fBudget, t.budgetSelect, budgets)}
            {select("timeline", t.fTimeline, t.timeSelect, times)}
          </div>

          <div className="mt-10">
            <Field id="message" label={t.fMessage} must error={errors.message} help={t.messageHelper}>
              <textarea
                id="f-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={(e) => set("message", e.target.value)}
                aria-required="true"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={cn("help-message", errors.message && "err-message")}
                className="s-input resize-y py-3 leading-relaxed"
              />
            </Field>
          </div>

          <div className="mt-8">
            <label className="flex min-h-[44px] cursor-pointer items-start gap-4">
              <input
                id="f-consent"
                type="checkbox"
                checked={form.consent}
                onChange={(e) => set("consent", e.target.checked)}
                aria-required="true"
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={errors.consent ? "err-consent" : undefined}
                className="mt-0.5 h-6 w-6 shrink-0 cursor-pointer accent-[var(--red)]"
              />
              <span className="text-base leading-relaxed text-[var(--graphite)]">
                {t.consent}{" "}
                <Link href="/privacy" className="font-semibold text-[var(--ink)] underline underline-offset-4">
                  {t.consentLink}
                </Link>
                .
              </span>
            </label>
            <Problem id="consent" text={errors.consent} />
          </div>

          {status === "error" && (
            <div role="alert" className="mt-8 border-l-4 border-[var(--red)] pl-5 text-base leading-relaxed">
              <p className="font-semibold">{t.errorTitle}</p>
              {email && (
                <p>
                  {t.errorFallback}{" "}
                  <a href={`mailto:${email}`} className="font-semibold text-[var(--red)] underline underline-offset-4">
                    {email}
                  </a>
                </p>
              )}
            </div>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <button type="submit" disabled={status === "sending"} className="m-btn disabled:opacity-60" data-look="red">
              <span className="m-btn-label">
                <span>{status === "sending" ? t.submitting : status === "error" ? t.errorRetry : t.submit}</span>
                <span aria-hidden="true">
                  {status === "sending" ? t.submitting : status === "error" ? t.errorRetry : t.submit}
                </span>
              </span>
              <span className="m-btn-dot" aria-hidden="true">
                {status === "sending" ? (
                  <Loader2 size={20} className="animate-spin" />
                ) : (
                  <>
                    <ArrowUpRight size={20} />
                    <ArrowUpRight size={20} />
                  </>
                )}
              </span>
            </button>
            {note}
          </div>
        </form>
  )
}

function Must() {
  return (
    <span aria-hidden="true" className="text-[var(--red)]">
      *
    </span>
  )
}

function Problem({ id, text }: { id: string; text?: string }) {
  if (!text) return null
  return (
    <p id={`err-${id}`} role="alert" className="mt-2.5 text-base font-semibold text-[var(--red)]">
      {text}
    </p>
  )
}

function Field({
  id,
  label,
  must,
  note,
  help,
  error,
  children,
}: {
  id: string
  label: string
  must?: boolean
  note?: string
  help?: string
  error?: string
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={`f-${id}`} className="flex items-baseline justify-between gap-4 text-base font-semibold">
        <span>
          {label} {must && <Must />}
        </span>
        {note && <span className="text-sm font-normal text-[#6d727a]">{note}</span>}
      </label>
      {help && (
        <p id={`help-${id}`} className="mt-1 text-base text-[var(--graphite)]">
          {help}
        </p>
      )}
      {children}
      <Problem id={id} text={error} />
    </div>
  )
}
