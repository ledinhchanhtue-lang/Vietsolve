import "./globals.css"
import "@/components/site/site.css"
import Shell from "@site/shell"
import { fonts } from "@site/skin"
import type React from "react"
import type { Metadata } from "next"
import { LanguageProvider } from "@/lib/i18n"
import { share } from "@/lib/share"
import { siteConfig } from "@/lib/site-config"
import { SITE } from "@/lib/site-variant"

const title = `${siteConfig.name} — ${siteConfig.positioning.vi}`

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: "%s | Viet Solve",
  },
  description:
    "Viet Solve kết hợp branding, marketing, media, website và AI Agent để giúp doanh nghiệp Việt xây dựng thương hiệu và vận hành hiệu quả hơn.",
  applicationName: siteConfig.name,
  ...share("/", title, "Branding, marketing, media, website và AI Agent cho doanh nghiệp Việt."),
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  /* Favicon dùng file convention của Next: app/icon.png + app/apple-icon.png
     (chim Lạc trắng trên nền đỏ, lấy từ VietSolve-Brandkit/03-Favicon). Bộ icon "V2" của template v0 đã xóa. */
}

/** One company, one official website: both sites describe vietsolve.vn. Only verified facts. */
const organization = {
  "@type": "Organization",
  "@id": `${siteConfig.mainUrl}/#organization`,
  name: siteConfig.name,
  alternateName: siteConfig.alternateName,
  legalName: siteConfig.legalName.vi.replace(/\u00a0/g, " "),
  ...(siteConfig.taxCode.verified ? { taxID: siteConfig.taxCode.value } : {}),
  url: siteConfig.mainUrl,
  logo: `${siteConfig.mainUrl}/images/logo-vietsolve-official.png`,
  ...(siteConfig.contact.address.verified && siteConfig.contact.address.value
    ? {
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.contact.address.value.line1,
          addressLocality: "Thành phố Hồ Chí Minh",
          addressCountry: "VN",
        },
      }
    : {}),
  ...(siteConfig.contact.email.verified && siteConfig.contact.email.value
    ? {
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: siteConfig.contact.email.value,
          availableLanguage: ["Vietnamese", "English"],
        },
      }
    : {}),
}

/** Google reads the site name in search results from WebSite. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    organization,
    {
      "@type": "WebSite",
      "@id": `${siteConfig.mainUrl}/#website`,
      name: siteConfig.name,
      alternateName: siteConfig.alternateName,
      url: `${siteConfig.mainUrl}/`,
      inLanguage: "vi",
      publisher: { "@id": organization["@id"] },
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className={`${fonts} site-${SITE} bg-white text-gray-900 antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <LanguageProvider>
          <Shell>{children}</Shell>
        </LanguageProvider>
      </body>
    </html>
  )
}
