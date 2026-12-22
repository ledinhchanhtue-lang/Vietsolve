import { LOGO_BIRD_PATH, LOGO_TEXT_PATH, LOGO_VIEWBOX } from "@/lib/lac-path"

/*
 * The logo in its real colours: bird and VIET red, SOLVE black, three open
 * slots in the tail. The tracing filed those slots under the wordmark, so they
 * are moved back here. T and L share one stem; its colour changes at SPLIT.
 */
const pieces = LOGO_TEXT_PATH.split(/(?=M)/)
const isSlot = (i: number) => i >= 4 && i <= 6
export const BIRD_FULL = LOGO_BIRD_PATH + pieces.filter((_, i) => isSlot(i)).join("")
export const WORDMARK = pieces.filter((_, i) => !isSlot(i)).join("")
const SPLIT = (579.6 - 257) / 556

/** Fill for WORDMARK. `id` must be unique on the page. */
export function WordmarkFill({ id }: { id: string }) {
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="257" x2="0" y2="813">
      <stop offset={SPLIT} stopColor="#db0004" />
      <stop offset={SPLIT} stopColor="#000" />
    </linearGradient>
  )
}

/** mono = all white, for dark and red backgrounds. */
export function Logo({ id, mono = false, className }: { id: string; mono?: boolean; className?: string }) {
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} role="img" aria-label="VietSolve" fillRule="evenodd">
      <defs>
        <WordmarkFill id={id} />
      </defs>
      <path d={BIRD_FULL} fill={mono ? "#fff" : "#db0004"} />
      <path d={WORDMARK} fill={mono ? "#fff" : `url(#${id})`} />
    </svg>
  )
}
