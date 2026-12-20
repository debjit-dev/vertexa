import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PortfolioCardGrid } from "@/components/sections/PortfolioGrid";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ANALYTICS_FEATURES, ANALYTICS_STATS, ANALYTICS_STEPS } from "@/data/services";
import { MEDIA } from "@/lib/media";
import { buildMetadata, getServiceSchema } from "@/lib/seo";

const PATH = "/services/google-analytics-traffic-monitoring";

export const metadata: Metadata = buildMetadata({
  title: "Google Analytics & Traffic Monitoring — Regional Insights",
  description:
    "Google Analytics setup and traffic monitoring that shows visitor region, per-page performance, and real-time global traffic across every page of your site.",
  path: PATH,
});

export default function GoogleAnalyticsPage() {
  return (
    <>
      <JsonLd
        data={getServiceSchema({
          name: "Google Analytics & Traffic Monitoring",
          description:
            "GA4 setup, region and country reporting, per-page analytics, real-time dashboards, and privacy-compliant consent configuration.",
          path: PATH,
        })}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Google Analytics & Traffic Monitoring" },
        ]}
        eyebrow="Service 05"
        title="Know who's visiting, from where, on every page"
        lead="We wire up Google Analytics on day one, so you can see visitor region, country, and city, plus which pages perform, in real time — not guess after the fact."
        cta={{ label: "Get Analytics Set Up", href: "/contact" }}
      />

      <section className="section">
        <div className="container">
          <Reveal className="header-block left">
            <p className="eyebrow">What&apos;s included</p>
            <h2>Full-site visibility, not a vanity counter</h2>
          </Reveal>

          <div className="grid grid-3">
            {ANALYTICS_FEATURES.map((feat) => (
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
            <p className="eyebrow">Global reach, mapped</p>
            <h2>See exactly where in the world your traffic comes from</h2>
            <p>
              Every visit is mapped to a region, so you can tell whether a marketing push
              landed in the right country, whether a new page is resonating locally or
              internationally, and where to focus the next campaign — down to the
              individual page.
            </p>
          </Reveal>

          <Reveal className="grid grid-2">
            {ANALYTICS_STATS.map((s) => (
              <div className="stat-tile" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <Reveal>
            <div className="service-visual" style={{ aspectRatio: "16 / 9" }}>
              <div className="media-container">
                <Image
                  src={MEDIA.services.analyticsGa4.src}
                  alt={MEDIA.services.analyticsGa4.alt}
                  width={MEDIA.services.analyticsGa4.width}
                  height={MEDIA.services.analyticsGa4.height}
                  sizes="(max-width: 1023px) 100vw, 48vw"
                />
                <div className="media-overlay" aria-hidden="true" />
                <div className="media-badge">
                  <span className="badge-dot" aria-hidden="true" />
                  Live Regional Traffic Map
                </div>
                <div className="media-floating-card">
                  <div className="mfc-icon" aria-hidden="true">
                    🌍
                  </div>
                  <div className="mfc-text">
                    <strong>Visitors by Country &amp; City</strong>
                    <span>Updated in Real Time</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <p className="eyebrow">How it works</p>
            <h2>Set up once, insights forever</h2>
            <ul className="price-list">
              {ANALYTICS_STEPS.map((item) => (
                <li key={item}>
                  <Check size={17} strokeWidth={2.5} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal className="header-block center">
            <p className="eyebrow">Related work</p>
            <h2>Traffic worth tracking</h2>
          </Reveal>
          <PortfolioCardGrid ids={["portside", "northbridge"]} columns={2} compact />
        </div>
      </section>

      <CtaBand
        title="Get your traffic mapped, region by region"
        description="Whether we're building your site or you already have one, we can get Google Analytics reporting live in days."
        actions={[
          {
            label: "Get Analytics Set Up",
            href: "/contact",
            variant: "primary",
          },
          { label: "Back to Services", href: "/services", variant: "outline" },
        ]}
      />
    </>
  );
}
