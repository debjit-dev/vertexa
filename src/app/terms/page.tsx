import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { TERMS_OF_SERVICE } from "@/data/legal";
import { SITE_CONFIG } from "@/lib/config";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description: "Terms of service for Vertexa Digital Agency's website and services.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]}
        title="Terms of Service"
        lead={`Last updated: ${TERMS_OF_SERVICE.lastUpdated}`}
      />

      <section className="section">
        <div className="container" style={{ maxWidth: "48rem" }}>
          {TERMS_OF_SERVICE.sections.map((section) => (
            <div key={section.heading} style={{ marginBottom: "2rem" }}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          ))}
          <h2>Contact</h2>
          <p>
            Questions about these terms can be sent to{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              style={{
                color: "var(--text-heading)",
                fontWeight: 700,
                textDecoration: "underline",
              }}
            >
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
