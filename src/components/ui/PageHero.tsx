import Link from "next/link";
import { Breadcrumb } from "./Breadcrumb";
import type { BreadcrumbItem } from "@/lib/seo";

interface PageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  lead: string;
  cta?: { label: string; href: string };
}

export function PageHero({ breadcrumbs, eyebrow, title, lead, cta }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container">
        <Breadcrumb items={breadcrumbs} />
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {cta && (
          <div className="hero-actions">
            <Link href={cta.href} className="btn btn-primary">
              {cta.label}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
