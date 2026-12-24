import { LOGO_BIRD_PATH, LOGO_DRUM_PATH, LOGO_TEXT_PATH, LOGO_VIEWBOX } from "@/lib/lac-path"
import { LOGO_INK, LOGO_RED } from "./logo"

/** The drum (the O) on its own, so it can turn. */
const DRUM = { cx: 671.53, cy: 105.58, r: 51.99 }
const DRUM_BOX = `${DRUM.cx - DRUM.r} ${DRUM.cy - DRUM.r} ${DRUM.r * 2} ${DRUM.r * 2}`

/**
 * The logo draws itself: a fine outline runs through it from left to right, the colour follows,
 * the drum rolls to a stop, and a red line shows that the page is still being prepared.
 *
 * Styles: `.l-…` in site.css. Only transforms and opacities move, from the first paint on. The
 * browser plays those on a thread of its own, so they stay smooth while the scripts of the page
 * start and the 3D bird is built. Never animate this with framer-motion, stroke-dashoffset or
 * clip-path: those stand still whenever the page is busy.
 */
export function DrawnLogo() {
  return (
    <div className="l-logo" role="img" aria-label="Viet Solve">
      <div className="l-draw">
        <span className="l-win l-line">
          <span>
            <svg viewBox={LOGO_VIEWBOX} fill="none" strokeWidth={2}>
              <path d={LOGO_BIRD_PATH} stroke={LOGO_RED} />
              <circle {...DRUM} stroke={LOGO_RED} />
              <path d={LOGO_TEXT_PATH} stroke={LOGO_INK} />
            </svg>
          </span>
        </span>
        <span className="l-win l-ink">
          <span>
            <svg viewBox={LOGO_VIEWBOX} fillRule="evenodd">
              <path d={LOGO_BIRD_PATH} fill={LOGO_RED} />
              <path d={LOGO_TEXT_PATH} fill={LOGO_INK} />
            </svg>
            <span className="l-drum">
              <svg viewBox={DRUM_BOX} fillRule="evenodd">
                <path d={LOGO_DRUM_PATH} fill={LOGO_RED} />
              </svg>
            </span>
          </span>
        </span>
      </div>
      <span className="l-bar">
        <i />
      </span>
    </div>
  )
}

/** Resolves once the logo inside `host` is complete. The red line does not count. */
export async function drawn(host: Element) {
  const moving = host.getAnimations?.({ subtree: true }) ?? []
  await Promise.allSettled(
    moving.filter((a) => /^l-(win|hold|roll|out)$/.test((a as CSSAnimation).animationName)).map((a) => a.finished),
  )
}

/**
 * Runs the red line to its end. Resolves when it is there: that is the moment to open.
 *
 * `prepare` runs once the line is on its way. Starting the page behind the cover (large type, the
 * bird coming together) takes the computer a moment; here nobody sees it, and the opening itself
 * has nothing left to wait for.
 */
export async function complete(host: Element, prepare: () => void) {
  const bar = host.querySelector(".l-bar > i")
  if (!bar?.animate) return prepare()
  const run = bar.animate([{ transform: getComputedStyle(bar).transform }, { transform: "none" }], {
    duration: 340,
    easing: "cubic-bezier(0.3, 0, 0.3, 1)",
    fill: "forwards",
  })
  await run.ready.catch(() => {})
  prepare()
  await run.finished.catch(() => {})
}
