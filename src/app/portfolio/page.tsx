import type { Metadata } from "next";
import { PortfolioCardGrid } from "@/components/sections/PortfolioGrid";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio & Case Studies",
  description:
    "See Vertexa's recent work across website development, revamp & SEO, scalable builds, and hosting — with real, measurable results.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Portfolio" }]}
        eyebrow="Our work"
        title="Real projects, real results"
        lead="A sample of recent builds, revamps, and hosting migrations — filter by service to see what's most relevant to you."
      />

      <section className="section">
        <div className="container">
          <PortfolioCardGrid columns={3} showFilters />
        </div>
      </section>

      <CtaBand
        title="Want results like these?"
        description="Tell us about your project and we'll point to the case study closest to it."
        actions={[{ label: "Get a Free Quote", href: "/contact", variant: "primary" }]}
        sectionAlt
      />
    </>
  );
}
