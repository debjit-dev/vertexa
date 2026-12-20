import type { Metadata } from "next";
import { FounderCard } from "@/components/sections/FounderCard";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { COMPANY_MILESTONES, CORE_VALUES, FOUNDERS } from "@/data/about";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us — Vertexa Digital Agency",
  description:
    "Vertexa Digital Agency is owned and operated exclusively by founders Debjit Das and Upasana Roy. Websites built, revamped, and hosted with zero handoffs.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="Who we are"
        title="Two founders who ship whole websites, not just designs."
        lead="Vertexa was started to close the gap between a nice mockup and a website that actually loads fast, ranks, and holds up under real traffic — on every device it's opened on."
      />

      <section className="section">
        <div className="container two-col">
          <Reveal>
            <p className="eyebrow">Our story</p>
            <h2>Built by people who were tired of handoffs</h2>
            <p>
              Too many web projects fall apart between the design file, the build, and the
              server it ends up on — three different vendors, three different sets of
              excuses when something breaks. Vertexa exists to own that whole chain:
              design, responsive development, SEO, and hosting, under one roof, so nothing
              gets lost in a handoff.
            </p>
            <p>
              We work with businesses that need a site that performs — not just one that
              looks good in a screenshot.
            </p>
          </Reveal>

          <Reveal className="grid grid-2">
            {CORE_VALUES.map((val) => (
              <div className="card" key={val.title}>
                <div className="card-icon" aria-hidden="true">
                  {val.letter}
                </div>
                <h3>{val.title}</h3>
                <p>{val.description}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal className="header-block center">
            <p className="eyebrow">Ownership &amp; Leadership</p>
            <h2>The Founders &amp; Owners Behind Vertexa</h2>
            <p className="lead">
              Vertexa is owned and operated exclusively by Debjit Das &amp; Upasana Roy.
              Every project receives dedicated, senior-level attention directly from the
              founders — zero junior handoffs, zero middle managers.
            </p>
          </Reveal>

          <div className="pcard-grid">
            {FOUNDERS.map((founder) => (
              <FounderCard key={founder.id} founder={founder} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="header-block center">
            <p className="eyebrow">Our journey</p>
            <h2>How we got here</h2>
            <p className="lead">
              Built deliberately from day one to close the gap between mockup design and
              production performance.
            </p>
          </Reveal>

          <Reveal className="company-timeline">
            {COMPANY_MILESTONES.map((ms) => (
              <div className="timeline-milestone" key={ms.yearLabel}>
                <div className="milestone-dot" aria-hidden="true" />
                <div className="milestone-card">
                  <div className="milestone-year">{ms.yearLabel}</div>
                  <h3>{ms.title}</h3>
                  <p>{ms.description}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Want to see if we're a fit?"
        description="Tell us a bit about your project — no pressure, no obligation."
        actions={[
          { label: "Get in Touch", href: "/contact", variant: "primary" },
          { label: "See Our Work", href: "/portfolio", variant: "outline" },
        ]}
        sectionAlt
      />
    </>
  );
}
