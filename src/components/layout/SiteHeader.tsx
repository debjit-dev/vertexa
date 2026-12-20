"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV_ITEMS } from "@/data/navigation";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [servicesExpanded, setServicesExpanded] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className={cn("site-header", scrolled && "is-scrolled")}>
        <div className="navbar">
          <Logo variant="light" />

          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                if (item.mega) {
                  return (
                    <li
                      key={item.key}
                      className="has-mega"
                      onMouseEnter={() => setMegaOpen(true)}
                      onMouseLeave={() => setMegaOpen(false)}
                    >
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        aria-expanded={megaOpen}
                      >
                        {item.label}
                        <ChevronDown size={15} strokeWidth={2.2} aria-hidden="true" />
                      </Link>
                      <div
                        className={cn("mega-panel", megaOpen && "is-open")}
                        role="menu"
                        aria-label="Services submenu"
                      >
                        {item.mega.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="mega-item"
                            role="menuitem"
                            onClick={() => setMegaOpen(false)}
                          >
                            <span className="mega-icon" aria-hidden="true">
                              <ServiceIcon name={sub.icon} size={20} />
                            </span>
                            <span>
                              <h4>{sub.title}</h4>
                              <p>{sub.description}</p>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </li>
                  );
                }

                return (
                  <li key={item.key}>
                    <Link href={item.href} aria-current={active ? "page" : undefined}>
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="navbar-actions">
            <Link href="/contact" className="btn btn-primary nav-cta">
              Get a Quote
            </Link>
            <ThemeToggle />
            <button
              type="button"
              className="hamburger"
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              onClick={() => setDrawerOpen((prev) => !prev)}
            >
              {drawerOpen ? (
                <X size={22} aria-hidden="true" />
              ) : (
                <Menu size={22} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div
        className={cn("drawer-overlay", drawerOpen && "is-open")}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />

      <nav
        id="mobile-drawer"
        className={cn("mobile-drawer", drawerOpen && "is-open")}
        aria-label="Mobile navigation"
        aria-hidden={!drawerOpen}
      >
        <button
          type="button"
          className="drawer-close"
          aria-label="Close menu"
          onClick={() => setDrawerOpen(false)}
        >
          <X size={24} aria-hidden="true" />
        </button>

        <ul className="drawer-links">
          {NAV_ITEMS.map((item) => {
            if (item.mega) {
              return (
                <li key={item.key}>
                  <button
                    type="button"
                    className="drawer-accordion-trigger"
                    aria-expanded={servicesExpanded}
                    onClick={() => setServicesExpanded((prev) => !prev)}
                  >
                    {item.label}
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      style={{
                        transform: servicesExpanded ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.25s ease",
                      }}
                    />
                  </button>
                  <div className={cn("drawer-sub", servicesExpanded && "is-open")}>
                    <Link href={item.href} onClick={() => setDrawerOpen(false)}>
                      All Services
                    </Link>
                    {item.mega.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setDrawerOpen(false)}
                      >
                        {sub.title}
                      </Link>
                    ))}
                  </div>
                </li>
              );
            }

            return (
              <li key={item.key}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={() => setDrawerOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="drawer-cta">
          <Link
            href="/contact"
            className="btn btn-primary btn-block"
            onClick={() => setDrawerOpen(false)}
          >
            Get a Free Quote
          </Link>
        </div>
      </nav>
    </>
  );
}
