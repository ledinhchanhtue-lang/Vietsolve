import type { Metadata } from "next"
import { notFound } from "next/navigation"
import ArticlePage from "@/components/site/vn/pages/article"
import { readArticles } from "@/lib/content/articles.mjs"
import { share } from "@/lib/share"
import { canonical, siteConfig } from "@/lib/site-config"

/* Part of the build only when there is an article to show: see pageExtensions in next.config.mjs. */

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => readArticles().map(({ slug }) => ({ slug }))

const find = (slug: string) => readArticles().find((a) => a.slug === slug) ?? notFound()

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = find((await params).slug)
  const path = `/blog/${a.slug}`
  const card = share(path, a.title, a.excerpt)
  return {
    title: a.title,
    description: a.excerpt,
    alternates: canonical(path),
    ...card,
    openGraph: {
      ...card.openGraph,
      type: "article",
      ...(a.publishedAt && { publishedTime: a.publishedAt, modifiedTime: a.updatedAt || a.publishedAt }),
    },
    // A draft is never meant to leave this computer. If one ever does, Google should not keep it.
    ...(!a.publishedAt && { robots: { index: false, follow: false } }),
  }
}

export default async function Article({ params }: Props) {
  const { lead, html, contents, ...meta } = find((await params).slug)
  const { canonical: url } = canonical(`/blog/${meta.slug}`)
  const { canonical: list } = canonical("/blog")
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: meta.heading,
        description: meta.excerpt,
        image: siteConfig.mainUrl + meta.picture,
        inLanguage: "vi",
        articleSection: meta.category,
        ...(meta.publishedAt && {
          datePublished: meta.publishedAt,
          dateModified: meta.updatedAt || meta.publishedAt,
        }),
        author: { "@type": "Organization", name: meta.author, url: `${siteConfig.mainUrl}/about` },
        publisher: { "@id": `${siteConfig.mainUrl}/#organization` },
        mainEntityOfPage: url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Trang chủ", item: `${siteConfig.mainUrl}/` },
          { "@type": "ListItem", position: 2, name: "Trung tâm kiến thức", item: list },
          { "@type": "ListItem", position: 3, name: meta.heading, item: url },
        ],
      },
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ArticlePage meta={meta} body={{ lead, html, contents }} />
    </>
  )
}
