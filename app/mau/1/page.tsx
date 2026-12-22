import { Be_Vietnam_Pro, Saira } from "next/font/google"
import SampleOne from "@/components/mau/sample-1"

/* Saira shares the squared build of the VietSolve wordmark. */
const display = Saira({ subsets: ["latin", "vietnamese"], axes: ["wdth"], variable: "--display" })
const body = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  variable: "--body",
})

export default function Page() {
  return (
    <div className={`${display.variable} ${body.variable}`}>
      <SampleOne />
    </div>
  )
}
