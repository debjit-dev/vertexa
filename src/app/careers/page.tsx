import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_CONFIG } from "@/lib/config";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Careers",
  description: "Open roles at Vertexa Digital Agency.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
        eyebrow="Join us"
        title="We keep the team small and senior"
        lead="We're not hiring at the moment, but we're always glad to hear from strong front-end developers, designers, and SEO specialists for when a seat opens up."
      />

      <section className="section">
        <Reveal className="container center">
          <div style={{ maxWidth: "40rem", margin: "0 auto" }}>
            <p className="lead">
              Send a short note and a couple of work samples to{" "}
              <a
                href={`mailto:${SITE_CONFIG.careersEmail}`}
                style={{
                  color: "var(--text-heading)",
                  fontWeight: 700,
                  textDecoration: "underline",
                }}
              >
                {SITE_CONFIG.careersEmail}
              </a>{" "}
              and we&apos;ll keep it on file.
            </p>
            <Link href="/contact" className="btn btn-primary">
              Contact Us
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
