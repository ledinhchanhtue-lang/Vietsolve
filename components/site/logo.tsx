import { LOGO_BIRD_PATH, LOGO_DRUM_PATH, LOGO_TEXT_PATH, LOGO_VIEWBOX } from "@/lib/lac-path"

/** The red part of the logo: the bird (V) and the bronze drum (O). Fill with evenodd. */
export const LOGO_MARK = LOGO_BIRD_PATH + LOGO_DRUM_PATH
export const LOGO_RED = "#db0004"
export const LOGO_INK = "#15161a"

/** The logo in its real colours. mono = all white, for dark and red backgrounds. */
export function Logo({ mono = false, className }: { mono?: boolean; className?: string }) {
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} role="img" aria-label="Viet Solve" fillRule="evenodd">
      <path d={LOGO_MARK} fill={mono ? "#fff" : LOGO_RED} />
      <path d={LOGO_TEXT_PATH} fill={mono ? "#fff" : LOGO_INK} />
    </svg>
  )
}
