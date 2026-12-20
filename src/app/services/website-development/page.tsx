import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DeviceStage } from "@/components/sections/DeviceStage";
import { PortfolioCardGrid } from "@/components/sections/PortfolioGrid";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { WEBSITE_DEV_FEATURES, WEBSITE_DEV_PROCESS } from "@/data/services";
import { MEDIA } from "@/lib/media";
import { buildMetadata, getServiceSchema } from "@/lib/seo";

const PATH = "/services/website-development";

export const metadata: Metadata = buildMetadata({
  title: "Website Development — Responsive Builds for Every Screen",
  description:
    "Custom website development that renders correctly on desktop, tablet, and mobile. Responsive design, custom UI/UX, and real cross-device QA on every build.",
  path: PATH,
});

export default function WebsiteDevelopmentPage() {
  return (
    <>
      <JsonLd
        data={getServiceSchema({
          name: "Website Development",
          description:
            "Custom website development that renders correctly on desktop, tablet, and mobile with custom UI/UX and cross-device QA.",
          path: PATH,
        })}
      />

      <section className="hero">
        <div className="container hero-grid">
          <div>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "Website Development" },
              ]}
            />
            <p className="eyebrow">Service 01</p>
            <h1>One website. Every screen. Zero compromises.</h1>
            <p className="lead">
              We build custom websites that are designed responsive-first and verified on
              real desktop, tablet, and mobile breakpoints — so the site you approved is
              the site every visitor actually sees.
            </p>
            <div className="hero-actions">
              <Link href="/contact" className="btn btn-primary">
                Start Your Website Project
              </Link>
            </div>
          </div>

          <DeviceStage ariaLabel="Responsive web development across desktop, tablet, and mobile" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="header-block left">
            <p className="eyebrow">What&apos;s included</p>
            <h2>Everything a modern build needs</h2>
          </Reveal>

          <div className="grid grid-3">
            {WEBSITE_DEV_FEATURES.map((feat) => (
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
        <div className="container">
          <Reveal className="header-block center">
            <p className="eyebrow">Our process for this service</p>
            <h2>From brief to a site that fits every screen</h2>
          </Reveal>

          <Reveal className="timeline">
            {WEBSITE_DEV_PROCESS.map((step) => (
              <div className="timeline-step" key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <Reveal>
            <p className="eyebrow">Stack flexibility</p>
            <h2>Static, CMS-driven, or a custom web app — your call</h2>
            <p>
              Not every site needs the same foundation. A five-page brochure site
              doesn&apos;t need the same setup as a growing content site. We&apos;ll
              recommend the simplest stack that meets your goals: a static site if
              that&apos;s all you need, a lightweight CMS if your team wants to publish
              without a developer, or a fuller custom build if the site needs to do more
              than show pages.
            </p>
          </Reveal>

          <Reveal>
            <div className="card">
              <h3>Device-testing proof</h3>
              <p>
                Every build is checked side by side at mobile, tablet, and desktop widths
                — the same way the hero mockup above shows it — before we hand it over.
              </p>
              <div className="grid grid-3" style={{ gap: "0.75rem", marginTop: "1rem" }}>
                <div className="proof-visual" style={{ aspectRatio: "9 / 16" }}>
                  <Image
                    src={MEDIA.services.proofMobile.src}
                    alt={MEDIA.services.proofMobile.alt}
                    width={MEDIA.services.proofMobile.width}
                    height={MEDIA.services.proofMobile.height}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    sizes="(max-width: 767px) 80vw, 14vw"
                  />
                  <span className="proof-label">375px Mobile</span>
                </div>
                <div className="proof-visual" style={{ aspectRatio: "3 / 4" }}>
                  <Image
                    src={MEDIA.services.proofTablet.src}
                    alt={MEDIA.services.proofTablet.alt}
                    width={MEDIA.services.proofTablet.width}
                    height={MEDIA.services.proofTablet.height}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    sizes="(max-width: 767px) 80vw, 14vw"
                  />
                  <span className="proof-label">768px Tablet</span>
                </div>
                <div className="proof-visual" style={{ aspectRatio: "4 / 3" }}>
                  <Image
                    src={MEDIA.services.proofDesktop.src}
                    alt={MEDIA.services.proofDesktop.alt}
                    width={MEDIA.services.proofDesktop.width}
                    height={MEDIA.services.proofDesktop.height}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    sizes="(max-width: 767px) 80vw, 14vw"
                  />
                  <span className="proof-label">1440px Desktop</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal className="header-block center">
            <p className="eyebrow">Related work</p>
            <h2>See it in practice</h2>
          </Reveal>
          <PortfolioCardGrid
            ids={["calder-vale", "almeida-studio"]}
            columns={2}
            compact
          />
        </div>
      </section>

      <CtaBand
        title="Start your website project"
        description="Tell us about your pages and your audience — we'll put together a scope and a quote."
        actions={[
          { label: "Get a Free Quote", href: "/contact", variant: "primary" },
          { label: "Back to Services", href: "/services", variant: "outline" },
        ]}
      />
    </>
  );
}
