import type { Metadata } from "next"
import TechBackdrop from "@/components/tech/tech-backdrop"
import { TechDivider } from "@/components/tech/tech-divider"
import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import ThreePillars from "@/components/three-pillars"
import InnovativeServices from "@/components/innovative-services"
import FeaturedProjects from "@/components/featured-projects"
import HowWeWork from "@/components/how-we-work"
import AnimatedFooter from "@/components/animated-footer"

export const metadata: Metadata = {
  title: "VietSolve — Creative, Technology & Growth Agency",
  description:
    "VietSolve kết hợp branding, marketing, media, website, AI và automation để giúp doanh nghiệp Việt xây dựng thương hiệu và tăng trưởng hiệu quả.",
  alternates: { canonical: "/" },
}

/**
 * Homepage — white theme.
 *
 * Journey: Hero → three pillars → service ecosystem (AI/automation is one of the
 * six groups) → featured projects → process → footer (the footer carries the one
 * site-wide final CTA).
 * The ROI calculator was removed; featured projects took its place.
 */
export default function Home() {
  return (
    <div className="relative min-h-screen bg-white">
      {/* One static backdrop replaces the three stacked background components */}
      <TechBackdrop />

      <div className="relative z-40">
        <Navbar />
        <main id="main">
          <Hero />
          <ThreePillars />
          {/* Dividers mark the joins the journey actually turns on: capability →
              offer, and offer → proof. Not between every section. */}
          <TechDivider className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" />
          <InnovativeServices />
          <TechDivider className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" />
          <FeaturedProjects />
          <HowWeWork />
          {/* Final CTA now lives once in the footer (site-wide), not as a
              per-page section stacked on top of it. */}
        </main>
        <AnimatedFooter />
      </div>
    </div>
  )
}
