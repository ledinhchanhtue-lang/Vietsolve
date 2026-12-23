import "./globals.css"
import "@/components/site/site.css"
import Shell from "@site/shell"
import { fonts } from "@site/skin"
import type React from "react"
import type { Metadata } from "next"
import { LanguageProvider } from "@/lib/i18n"
import { siteConfig } from "@/lib/site-config"
import { SITE } from "@/lib/site-variant"

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "VietSolve — Agency Sáng tạo & Công nghệ",
    template: "%s | VietSolve",
  },
  description:
    "VietSolve kết hợp branding, marketing, media, website, AI và automation để giúp doanh nghiệp Việt xây dựng thương hiệu và vận hành hiệu quả hơn.",
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "VietSolve — Agency Sáng tạo & Công nghệ",
    description:
      "Branding, marketing, media, website, AI và automation cho doanh nghiệp Việt.",
    /* Without this, `summary_large_image` renders an empty card on every share. */
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "VietSolve — Agency Sáng tạo & Công nghệ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VietSolve — Agency Sáng tạo & Công nghệ",
    description:
      "Branding, marketing, media, website, AI và automation cho doanh nghiệp Việt.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  /* Favicon dùng file convention của Next: app/icon.png + app/apple-icon.png
     (chim Lạc trắng trên nền đỏ, lấy từ VietSolve-Brandkit/03-Favicon). Bộ icon "V2" của template v0 đã xóa. */
}

/** Organization schema — only verified facts. */
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/images/logo-vietsolve-official.png`,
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <body className={`${fonts} site-${SITE} bg-white text-gray-900 antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <LanguageProvider>
          <Shell>{children}</Shell>
        </LanguageProvider>
      </body>
    </html>
  )
}
