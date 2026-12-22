import type { Metadata } from "next"
import type { ReactNode } from "react"

/* Design samples for the owner to choose from. Not linked from the site, not indexed. */
export const metadata: Metadata = {
  title: "Mẫu trang chủ",
  robots: { index: false, follow: false },
}

export default function SamplesLayout({ children }: { children: ReactNode }) {
  return children
}
