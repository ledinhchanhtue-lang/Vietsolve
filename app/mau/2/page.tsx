import { Archivo } from "next/font/google"
import SampleTwo from "@/components/mau/sample-2"

const face = Archivo({ subsets: ["latin", "vietnamese"], axes: ["wdth"], variable: "--display" })

export default function Page() {
  return (
    <div className={face.variable}>
      <SampleTwo />
    </div>
  )
}
