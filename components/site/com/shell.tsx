import type { ReactNode } from "react"

/**
 * vietsolve.com changes pages directly. The doors belong to vietsolve.vn.
 *
 * The script runs before the first paint: on a visit that has already seen the logo draw itself,
 * the homepage shows it complete (`html[data-seen]` in site.css).
 */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `try{sessionStorage.getItem("vs-intro")&&(document.documentElement.dataset.seen="")}catch(e){}`,
        }}
      />
      {children}
    </>
  )
}
