"use client"

import { useEffect, useRef, useState } from "react"
import { aiNote, madeWithAi } from "@/lib/content/company-media"
import { useLanguage } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/** Says, on the picture itself, that it was made with AI. Shows nothing on pictures of real work.
 *  Place it right after its <img>. In stacked sheets, keep it near the top: the next sheet covers the bottom first. */
export function AiNote({ src, className }: { src: string; className?: string }) {
  const { lang } = useLanguage()
  const ref = useRef<HTMLSpanElement>(null)
  // Until its picture has loaded, the one underneath still shows, and the note would be wrong there.
  const [early, setEarly] = useState(false)
  useEffect(() => {
    const img = ref.current?.parentElement?.querySelector("img")
    if (!img || (img.complete && img.naturalWidth > 0)) return
    const show = () => setEarly(false)
    setEarly(true)
    img.addEventListener("load", show, { once: true })
    return () => img.removeEventListener("load", show)
  }, [src])
  if (!madeWithAi(src)) return null
  return (
    <span
      ref={ref}
      className={cn(
        "pointer-events-none absolute bottom-3 right-3 z-10 rounded-[6px] bg-[#14161a]/90 px-2.5 py-1 text-[13px] leading-snug text-white",
        className,
        early && "invisible",
      )}
    >
      {aiNote.one[lang]}
    </span>
  )
}
