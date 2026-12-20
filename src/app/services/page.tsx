import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICES_OVERVIEW } from "@/data/services";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title:
    "Services — Website Development, Revamp & SEO, Scalable Builds, Hosting & Analytics",
  description:
    "Explore Vertexa's five core services: responsive website development, revamp & SEO, scalable web development, global hosting solutions, and Google Analytics traffic monitoring.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="What we do"
        title="Everything your website needs, under one roof"
        lead="Whether you need a first build, a full revamp, an application that can scale, somewhere fast to host it, or clear visibility into who's visiting — Vertexa covers the whole lifecycle so nothing falls through the cracks between vendors."
      />

      <section className="section">
        <div className="container">
          {SERVICES_OVERVIEW.map((svc, idx) => (
            <Reveal
              key={svc.slug}
              className={cn("service-block", idx % 2 === 1 && "flip")}
            >
              <div>
                <span className="badge">{svc.number}</span>
                <h2 style={{ marginTop: "0.75rem" }}>{svc.title}</h2>
                <p className="lead">{svc.hubLead}</p>
                <div className="service-badges">
                  {svc.badges.map((b) => (
                    <span className="badge" key={b}>
                      {b}
                    </span>
                  ))}
                </div>
                <Link href={svc.href} className="btn btn-outline">
                  View Details
                </Link>
              </div>

              <div className="service-visual">
                <div className="media-container">
                  <Image
                    src={svc.image.src}
                    alt={svc.image.alt}
                    width={svc.image.width}
                    height={svc.image.height}
                    sizes="(max-width: 1023px) 100vw, 48vw"
                  />
                  <div className="media-overlay" aria-hidden="true" />
                  <div className="media-badge">
                    <span className="badge-dot" aria-hidden="true" />
                    {svc.mediaBadge}
                  </div>
                  <div className="media-floating-card">
                    <div className="mfc-icon" aria-hidden="true">
                      {svc.floatingEmoji}
                    </div>
                    <div className="mfc-text">
                      <strong>{svc.floatingTitle}</strong>
                      <span>{svc.floatingSubtitle}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        title="Not sure which service you need?"
        description="Most projects touch more than one. Tell us where you're starting from and we'll map out the right path."
        actions={[
          { label: "Get a Free Quote", href: "/contact", variant: "primary" },
          { label: "See Pricing", href: "/pricing", variant: "outline" },
        ]}
        sectionAlt
      />
    </>
  );
}
