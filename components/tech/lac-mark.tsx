import { BIRD_BOX, LOGO_BIRD_PATH } from "@/lib/lac-path"

/** The logo's bird as a small glyph. Takes its colour from `currentColor`. */
export function LacMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`${BIRD_BOX.x} ${BIRD_BOX.y} ${BIRD_BOX.w} ${BIRD_BOX.h}`}
      className={className}
      fill="currentColor"
      fillRule="evenodd"
      aria-hidden="true"
    >
      <path d={LOGO_BIRD_PATH} />
    </svg>
  )
}
