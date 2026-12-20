import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { COMPARISON_ROWS, PRICING_FAQS, PRICING_PACKAGES } from "@/data/pricing";
import { buildMetadata, getFaqSchema } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Pricing & Packages",
  description:
    "Vertexa pricing packages for website development, revamp & SEO, scalable builds, and hosting — or request a custom quote.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <JsonLd data={getFaqSchema(PRICING_FAQS)} />

      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Pricing" }]}
        eyebrow="Pricing"
        title="Straightforward packages, or a scope built for you"
        lead="These packages cover most projects. If yours is bigger, smaller, or a mix of services, the quote form below gets you a custom scope."
      />

      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {PRICING_PACKAGES.map((pkg) => (
              <Reveal
                key={pkg.name}
                className={cn("card price-card", pkg.featured && "featured")}
              >
                <h3>{pkg.name}</h3>
                <p>{pkg.description}</p>
                <p className="price-amount">
                  {pkg.price} <span>{pkg.cadence}</span>
                </p>
                <ul className="price-list">
                  {pkg.features.map((feat) => (
                    <li key={feat}>
                      <Check size={17} strokeWidth={2.5} aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={cn(
                    "btn btn-block",
                    pkg.featured ? "btn-primary" : "btn-outline",
                  )}
                >
                  {pkg.ctaLabel}
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className="table-wrap">
            <table className="compare" aria-label="Package Comparison Table">
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">Starter</th>
                  <th scope="col">Growth</th>
                  <th scope="col">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td data-label="Feature">
                      <strong>{row.feature}</strong>
                    </td>
                    <td data-label="Starter">{row.starter}</td>
                    <td data-label="Growth">{row.growth}</td>
                    <td data-label="Enterprise">{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="section section-alt" id="quote-form-section">
        <div className="container two-col two-col--top">
          <Reveal>
            <p className="eyebrow">Not sure which package?</p>
            <h2>Get a custom quote</h2>
            <p>
              Tell us a bit about the project and we&apos;ll reply with a scoped
              recommendation — usually within one business day.
            </p>
          </Reveal>
          <Reveal>
            <QuoteForm />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="header-block center">
            <p className="eyebrow">FAQ</p>
            <h2>Common questions</h2>
          </Reveal>
          <Reveal>
            <FaqAccordion items={PRICING_FAQS} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
