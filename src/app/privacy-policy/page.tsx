import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PRIVACY_POLICY } from "@/data/legal";
import { SITE_CONFIG } from "@/lib/config";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Vertexa Digital Agency collects, uses, and protects your information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
        title="Privacy Policy"
        lead={`Last updated: ${PRIVACY_POLICY.lastUpdated}`}
      />

      <section className="section">
        <div className="container" style={{ maxWidth: "48rem" }}>
          {PRIVACY_POLICY.sections.map((section) => (
            <div key={section.heading} style={{ marginBottom: "2rem" }}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          ))}
          <h2>Contact</h2>
          <p>
            Questions about this policy or your data rights can be sent directly to{" "}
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
