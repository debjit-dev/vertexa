import type { Metadata } from "next";
import Link from "next/link";
import { NotFoundCountdown } from "@/components/sections/NotFoundCountdown";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you're looking for doesn't exist or may have moved. You'll be redirected to the Vertexa Digital Agency homepage shortly.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="pnf-section">
      <div className="container">
        <div className="pnf-wrap">
          <p className="pnf-badge">Error 404</p>
          <p className="pnf-code" aria-hidden="true">
            404
          </p>
          <h1>This page took a wrong turn</h1>
          <p className="lead">
            The page you&apos;re looking for doesn&apos;t exist, may have been moved, or
            the link is out of date. No worries — we&apos;ll take you back home
            automatically, or you can jump ahead now.
          </p>

          <div className="pnf-actions">
            <Link href="/" className="btn btn-primary">
              Back to Home
            </Link>
            <Link href="/services" className="btn btn-outline btn-outline--on-dark">
              View Services
            </Link>
          </div>

          <NotFoundCountdown />

          <div className="pnf-links">
            <p className="pnf-links-label">Looking for something specific?</p>
            <nav className="pnf-links-nav" aria-label="Quick links">
              <Link href="/portfolio">Portfolio</Link>
              <Link href="/pricing">Pricing</Link>
              <Link href="/contact">Contact</Link>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
