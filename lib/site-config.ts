/**
 * ============================================================================
 *  VIET SOLVE — SINGLE SOURCE OF TRUTH FOR BUSINESS INFORMATION
 * ============================================================================
 *
 *  RULE: nothing in this file may be invented.
 *
 *  Every contact detail carries a `verified` flag. The UI renders a field ONLY
 *  when `verified === true`. Anything unverified stays `null` and simply does
 *  not appear on the site — we never ship placeholder phone numbers, fake
 *  addresses, or unearned trust badges to production.
 *
 *  TO THE SITE OWNER: fill in the values marked `TODO — NEEDS VERIFICATION`
 *  and flip `verified` to true. The section will then appear automatically.
 * ============================================================================
 */

import { SITE } from "./site-variant"

export type VerifiableField<T> = {
  value: T | null
  verified: boolean
}

const unverified = <T,>(): VerifiableField<T> => ({ value: null, verified: false })
const verified = <T,>(value: T): VerifiableField<T> => ({ value, verified: true })

export const siteConfig = {
  name: "Viet Solve",
  /** The name is two words (owner, 24/12/2026). This is how the domain and older links spell it. */
  alternateName: "VietSolve",
  /** Registered name, exactly as on the business registration certificate (first issued 21/12/2026). */
  legalName: {
    vi: "Công ty TNHH Truyền thông và Công\u00a0nghệ Viet\u00a0Solve",
    en: "Viet\u00a0Solve Media and Technology Company Limited",
  },
  /** Business registration number, which is also the tax code. Same certificate. Shown in the footer (owner, 29/12/2026). */
  taxCode: verified("0319839248"),
  /** Follows the site being built: see lib/site-variant.ts. Email stays on .vn. */
  domain: `vietsolve.${SITE}`,
  url: `https://vietsolve.${SITE}`,
  /** The main website (owner, 24/12/2026). Both sites name it as the original of every page. */
  mainUrl: "https://vietsolve.vn",
  locale: "vi_VN",

  /**
   * What Viet Solve is (owner, 24/12/2026). Every page title reads it from here.
   * Creativity, innovation and intelligence are the core values, not the positioning.
   */
  positioning: {
    vi: "Agency Truyền thông & Công nghệ",
    en: "Media & Technology Agency",
  },

  statement: {
    vi: "Viet Solve kết hợp chiến lược, sáng tạo và công nghệ AI để giúp doanh nghiệp bán hàng nhanh hơn, vận hành tinh gọn hơn và tăng trưởng có thể đo lường.",
    en: "Viet Solve combines strategy, creative and AI technology to help businesses sell faster, operate leaner and grow measurably.",
  },

  contact: {
    /**
     * Email runs on the company's own verified domain (Lark Suite / vietsolve.vn).
     * TODO — CONFIRM this mailbox is monitored before launch.
     */
    email: verified("contact@vietsolve.vn"),

    /**
     * TODO — NEEDS VERIFICATION.
     * The previous site shipped "+1 (555) 123-4567" and "0909.xxx.xxx" —
     * both fake. Nothing renders until a real number is supplied here.
     */
    phone: unverified<string>(),

    /**
     * Registered head office, exactly as on the business registration
     * certificate (first issued 21/12/2026). Footer, contact page and
     * schema.org all read it from here.
     */
    address: verified<{ line1: string; line2: string; mapUrl?: string }>({
      line1: "655 Đường Điện Biên Phủ, Phường Thạnh Mỹ Tây",
      line2: "Thành phố Hồ Chí Minh, Việt Nam",
    }),

    /** TODO — NEEDS VERIFICATION. Response-time promises must be operationally real. */
    responseTime: unverified<{ vi: string; en: string }>(),
  },

  /**
   * Social profiles. Only verified handles render.
   * The old footer linked four icons to href="#", and /artists linked to a
   * third-party music account (@motionrecordsofficial) — all removed.
   */
  social: {
    linkedin: unverified<string>(),
    facebook: unverified<string>(),
    instagram: unverified<string>(),
    youtube: unverified<string>(),
  },

  /**
   * Third-party certifications.
   * Deliberately EMPTY. The previous site claimed "Google Partner",
   * "BBB Accredited A+" and "Verified Agency" with no supporting documentation —
   * a trademark and false-advertising exposure. Only add an entry here when a
   * verification URL or certificate exists.
   */
  certifications: [] as Array<{
    name: string
    issuer: string
    verificationUrl: string
  }>,
} as const

/**
 * Canonical address of a page, always on vietsolve.vn. The two sites share most of their text,
 * so without this Google has to guess which one to show. Side effect: vietsolve.com will hardly
 * rank by itself. Point it back to its own address once it has its own English text.
 */
export const canonical = (path: string) => ({ canonical: new URL(path, siteConfig.mainUrl).href })

/** Helper: read a verified field, or null when unverified. */
export function readVerified<T>(field: VerifiableField<T>): T | null {
  return field.verified ? field.value : null
}

/** True when at least one direct contact channel can be displayed. */
export const hasDirectContactChannel =
  siteConfig.contact.email.verified ||
  siteConfig.contact.phone.verified ||
  siteConfig.contact.address.verified
