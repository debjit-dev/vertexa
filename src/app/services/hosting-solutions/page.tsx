import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PortfolioCardGrid } from "@/components/sections/PortfolioGrid";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { HOSTING_FEATURES, HOSTING_SECURITY, HOSTING_STATS } from "@/data/services";
import { MEDIA } from "@/lib/media";
import { buildMetadata, getServiceSchema } from "@/lib/seo";

const PATH = "/services/hosting-solutions";

export const metadata: Metadata = buildMetadata({
  title: "Hosting Solutions — Fast, Global, Reliable",
  description:
    "Global CDN hosting so your website loads fast anywhere in the world, with SSL, monitoring, backups, and a 99.9% uptime target.",
  path: PATH,
});

export default function HostingSolutionsPage() {
  return (
    <>
      <JsonLd
        data={getServiceSchema({
          name: "Hosting Solutions",
          description:
            "Global edge CDN hosting with auto-renewing SSL, automated backups, DDoS protection, and 24/7 uptime monitoring.",
          path: PATH,
        })}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Hosting Solutions" },
        ]}
        eyebrow="Service 04"
        title="Your website, fast, anywhere on Earth"
        lead="A site is only as good as where it's hosted. We deploy every build behind a global CDN, so visitors get a fast load whether they're next door or across the world."
        cta={{ label: "Get Hosting Set Up", href: "/contact" }}
      />

      <section className="section">
        <div className="container">
          <Reveal className="header-block left">
            <p className="eyebrow">What&apos;s included</p>
            <h2>A hosting setup that just works</h2>
          </Reveal>

          <div className="grid grid-3">
            {HOSTING_FEATURES.map((feat) => (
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
            <p className="eyebrow">Uptime &amp; reliability</p>
            <h2>We watch it so you don&apos;t have to</h2>
            <p>
              Every hosted site is covered by a 99.9% uptime target and continuous
              monitoring. If something ever goes down, alerts reach our team immediately —
              often before you&apos;d notice anything was wrong.
            </p>
          </Reveal>

          <Reveal className="grid grid-2">
            {HOSTING_STATS.map((s) => (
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
                  src={MEDIA.services.hostingSecurity.src}
                  alt={MEDIA.services.hostingSecurity.alt}
                  width={MEDIA.services.hostingSecurity.width}
                  height={MEDIA.services.hostingSecurity.height}
                  sizes="(max-width: 1023px) 100vw, 48vw"
                />
                <div className="media-overlay" aria-hidden="true" />
                <div className="media-badge">
                  <span className="badge-dot" aria-hidden="true" />
                  24/7 Synthetic Monitoring
                </div>
                <div className="media-floating-card">
                  <div className="mfc-icon" aria-hidden="true">
                    🔒
                  </div>
                  <div className="mfc-text">
                    <strong>DDoS Protected • Auto-SSL</strong>
                    <span>Enterprise Edge Caching</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <p className="eyebrow">Security</p>
            <h2>Locked down by default</h2>
            <ul className="price-list">
              {HOSTING_SECURITY.map((item) => (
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
            <h2>Hosting that held up under pressure</h2>
          </Reveal>
          <PortfolioCardGrid ids={["portside", "meridian-travel"]} columns={2} compact />
        </div>
      </section>

      <CtaBand
        title="Get hosting set up"
        description="Whether we're building your site or you already have one, we can get it onto fast, monitored, global hosting."
        actions={[
          { label: "Get Hosting Set Up", href: "/contact", variant: "primary" },
          { label: "Back to Services", href: "/services", variant: "outline" },
        ]}
      />
    </>
  );
}
