"use client";

import Link from "next/link";
import {
  FOOTER_COMPANY_LINKS,
  FOOTER_SERVICE_LINKS,
  FOOTER_WORK_LEGAL_LINKS,
} from "@/data/site";
import { SITE_CONFIG } from "@/lib/config";
import { Logo } from "./Logo";

export function SiteFooter() {
  const year = new Date().getFullYear();

  const socialItems = [
    { label: "Vertexa on LinkedIn", short: "in", href: SITE_CONFIG.social.linkedin },
    { label: "Vertexa on X", short: "X", href: SITE_CONFIG.social.x },
    { label: "Vertexa on Instagram", short: "IG", href: SITE_CONFIG.social.instagram },
  ];

  const openCookiePreferences = () => {
    window.dispatchEvent(new CustomEvent("vx:open-cookie-banner"));
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo variant="light" />
            <p className="footer-tagline">&ldquo;{SITE_CONFIG.tagline}&rdquo;</p>
            <p>
              We design, build, revamp, and host websites that work perfectly on every
              screen — and are built to grow with your business.
            </p>
            <div className="social-row">
              {socialItems.map((s) =>
                s.href ? (
                  <a
                    key={s.short}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                  >
                    {s.short}
                  </a>
                ) : (
                  <Link
                    key={s.short}
                    href="/contact"
                    aria-label={`${s.label} — contact us for links`}
                    title="Connect with Vertexa"
                  >
                    {s.short}
                  </Link>
                ),
              )}
            </div>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              {FOOTER_COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {FOOTER_SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Work &amp; Legal</h4>
            <ul>
              {FOOTER_WORK_LEGAL_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  className="footer-cookie-btn"
                  onClick={openCookiePreferences}
                >
                  Cookie Preferences
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {year} {SITE_CONFIG.name}. All rights reserved.
          </span>
          <div className="footer-legal">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
