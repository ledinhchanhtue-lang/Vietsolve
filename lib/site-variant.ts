/**
 * One codebase, two websites. NEXT_PUBLIC_SITE picks which one is built:
 *   com → vietsolve.com, "Tháo lắp" (white workshop, the bird comes apart)
 *   vn  → vietsolve.vn,  "Áp phích đỏ" (red poster, the engraved Lạc bird)
 * Files that differ live in components/site/<id>/ and are imported as "@site/…".
 */
export type SiteId = "com" | "vn"
export const SITE: SiteId = process.env.NEXT_PUBLIC_SITE === "com" ? "com" : "vn"
