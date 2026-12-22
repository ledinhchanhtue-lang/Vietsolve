import { Be_Vietnam_Pro, Big_Shoulders } from "next/font/google"

// Next has no metrics for this face, so the stand-in while it loads is named here.
const display = Big_Shoulders({
  subsets: ["latin", "vietnamese"],
  variable: "--display",
  adjustFontFallback: false,
  fallback: ["Arial Narrow", "Impact", "sans-serif"],
})
const body = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--body",
})

/** vietsolve.vn: red poster, condensed capitals over a Vietnamese text face. */
export const fonts = `${display.variable} ${body.variable}`
