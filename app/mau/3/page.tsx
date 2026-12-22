import { Be_Vietnam_Pro, Big_Shoulders } from "next/font/google"
import SampleThree from "@/components/mau/sample-3"

const display = Big_Shoulders({ subsets: ["latin", "vietnamese"], variable: "--display" })
const body = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  variable: "--body",
})

export default function Page() {
  return (
    <div className={`${display.variable} ${body.variable}`}>
      <SampleThree />
    </div>
  )
}
