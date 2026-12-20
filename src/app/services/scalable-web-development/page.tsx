import type { Metadata } from "next";
import { PortfolioCardGrid } from "@/components/sections/PortfolioGrid";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import {
  SCALABLE_AUDIENCE,
  SCALABLE_FEATURES,
  SCALABLE_HIGHLIGHTS,
} from "@/data/services";
import { buildMetadata, getServiceSchema } from "@/lib/seo";

const PATH = "/services/scalable-web-development";

export const metadata: Metadata = buildMetadata({
  title: "Scalable Web Development — Built to Grow",
  description:
    "Modern, scalable website development with a modular TypeScript, React, and Next.js codebase that's easy to extend as your business and your site grow.",
  path: PATH,
});

export default function ScalableWebDevelopmentPage() {
  return (
    <>
      <JsonLd
        data={getServiceSchema({
          name: "Scalable Web Development",
          description:
            "Modular, static-first web architecture built to scale traffic and page count without ground-up rebuilds.",
          path: PATH,
        })}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Scalable Web Development" },
        ]}
        eyebrow="Service 03"
        title="Built for today. Ready for 10x growth."
        lead="We build with clean, modular code from the start — so adding a new page, a new section, or a new feature next year doesn't mean redoing the site next year."
        cta={{ label: "Talk to Us About Your Roadmap", href: "/contact" }}
      />

      <section className="section">
        <div className="container">
          <Reveal className="header-block left">
            <p className="eyebrow">What&apos;s included</p>
            <h2>A codebase that scales with you</h2>
          </Reveal>

          <div className="grid grid-3">
            {SCALABLE_FEATURES.map((feat) => (
              <Reveal className="card" key={feat.num}>
                <div className="card-icon" aria-hidden="true">
                  {feat.num}
                </div>
                <h3>{feat.title}</h3>
                <p>{feat.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container two-col">
          <Reveal>
            <p className="eyebrow">Architecture highlights</p>
            <h2>Static-first, deploy-friendly</h2>
            <p>
              The site ships as pre-rendered static pages with no application server to
              patch or scale. New pages are added the same way as the first ten. Automated
              CI checks validate types, linting, and asset optimization on every push, so
              deploys stay fast and repeatable as the site grows.
            </p>
          </Reveal>

          <Reveal className="grid grid-2">
            {SCALABLE_HIGHLIGHTS.map((item) => (
              <div className="card" key={item.title}>
                <div className="card-icon" aria-hidden="true">
                  {item.badge}
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="header-block center">
            <p className="eyebrow">Who this is for</p>
            <h2>Built for teams that plan to grow the site, not just launch it</h2>
          </Reveal>

          <div className="grid grid-3">
            {SCALABLE_AUDIENCE.map((item) => (
              <Reveal className="card" key={item.title}>
                <div className="card-icon" aria-hidden="true">
                  {item.badge}
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal className="header-block center">
            <p className="eyebrow">Related work</p>
            <h2>A build that kept up with growth</h2>
          </Reveal>
          <PortfolioCardGrid ids={["portside", "ferro-co"]} columns={2} compact />
        </div>
      </section>

      <CtaBand
        title="Talk to us about your roadmap"
        description="Tell us where the site needs to go over the next year, and we'll design the foundation for it now."
        actions={[
          { label: "Get a Free Quote", href: "/contact", variant: "primary" },
          { label: "Back to Services", href: "/services", variant: "outline" },
        ]}
      />
    </>
  );
}
