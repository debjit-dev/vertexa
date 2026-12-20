import type { Metadata } from "next";
import { Check, Minus, X } from "lucide-react";
import { PortfolioCardGrid } from "@/components/sections/PortfolioGrid";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import {
  REVAMP_AFTER,
  REVAMP_BEFORE,
  REVAMP_REBUILD_ITEMS,
  REVAMP_SEO_ITEMS,
  REVAMP_STATS,
} from "@/data/services";
import { buildMetadata, getServiceSchema } from "@/lib/seo";

const PATH = "/services/website-revamp-seo";

export const metadata: Metadata = buildMetadata({
  title: "Website Revamp & SEO — Redesign & SEO-Friendly Content",
  description:
    "Revamp an outdated website and make it SEO-friendly: full site audit, modern redesign, semantic markup, schema, and technical SEO fundamentals.",
  path: PATH,
});

export default function WebsiteRevampSeoPage() {
  return (
    <>
      <JsonLd
        data={getServiceSchema({
          name: "Website Revamp & SEO",
          description:
            "Full site audit, modern responsive redesign, semantic markup, structured data, and technical SEO fundamentals.",
          path: PATH,
        })}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Website Revamp & SEO" },
        ]}
        eyebrow="Service 02"
        title="Give your website a reason to rank again"
        lead="If your site is slow, dated, or invisible on Google, a revamp fixes the design and the SEO foundation at the same time — so the new site looks better and gets found."
        cta={{ label: "Request a Free Site Audit", href: "/contact" }}
      />

      <section className="section">
        <div className="container">
          <Reveal className="header-block center">
            <p className="eyebrow">Before &amp; after</p>
            <h2>What changes in a revamp</h2>
          </Reveal>

          <div className="grid grid-2">
            <Reveal className="card">
              <div className="card-icon" aria-hidden="true">
                <X size={20} />
              </div>
              <h3>Before: slow &amp; outdated</h3>
              <ul className="price-list">
                {REVAMP_BEFORE.map((item) => (
                  <li key={item}>
                    <Minus size={17} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="card">
              <div className="card-icon card-icon--teal" aria-hidden="true">
                <Check size={20} />
              </div>
              <h3>After: fast &amp; SEO-ready</h3>
              <ul className="price-list">
                {REVAMP_AFTER.map((item) => (
                  <li key={item}>
                    <Check size={17} strokeWidth={2.5} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container two-col two-col--top">
          <Reveal>
            <p className="eyebrow">What&apos;s included — Revamp</p>
            <h2>The rebuild</h2>
            <ul className="price-list">
              {REVAMP_REBUILD_ITEMS.map((item) => (
                <li key={item}>
                  <Check size={17} strokeWidth={2.5} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <p className="eyebrow">What&apos;s included — SEO</p>
            <h2>The foundation</h2>
            <ul className="price-list">
              {REVAMP_SEO_ITEMS.map((item) => (
                <li key={item}>
                  <Check size={17} strokeWidth={2.5} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <Reveal>
            <p className="eyebrow">Audit-first process</p>
            <h2>We diagnose before we redesign</h2>
            <p>
              Every revamp engagement starts with a site audit — performance, UX, SEO, and
              content — so the redesign fixes what&apos;s actually holding the site back,
              not just what looks dated. You get the audit findings before any design work
              begins.
            </p>
          </Reveal>

          <Reveal className="grid grid-2">
            {REVAMP_STATS.map((s) => (
              <div className="stat-tile" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal className="header-block center">
            <p className="eyebrow">Related work</p>
            <h2>A recent revamp</h2>
          </Reveal>
          <PortfolioCardGrid ids={["northbridge", "harlow-dental"]} columns={2} compact />
        </div>
      </section>

      <CtaBand
        title="Request a free site audit"
        description="We'll review your current site's performance, UX, and SEO and send you the findings — no obligation."
        actions={[
          {
            label: "Request a Free Site Audit",
            href: "/contact",
            variant: "primary",
          },
          { label: "Back to Services", href: "/services", variant: "outline" },
        ]}
      />
    </>
  );
}
