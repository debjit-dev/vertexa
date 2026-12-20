"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { useRef, useState } from "react";
import type { FounderProfile } from "@/data/about";
import { SITE_CONFIG } from "@/lib/config";
import { cn } from "@/lib/utils";

type TabKey = "about" | "experience" | "contact";

interface FounderCardProps {
  founder: FounderProfile;
}

export function FounderCard({ founder }: FounderCardProps) {
  const [tab, setTab] = useState<TabKey>("about");
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    el.style.transform = `rotateX(${ny * -6}deg) rotateY(${nx * 6}deg)`;
  };

  const handlePointerLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = "rotateX(0deg) rotateY(0deg)";
    }
  };

  const socialLinks = [
    {
      label: `${founder.name} on LinkedIn`,
      short: "in",
      href: SITE_CONFIG.social.linkedin,
    },
    { label: `${founder.name} on X`, short: "X", href: SITE_CONFIG.social.x },
    {
      label: `${founder.name} on Instagram`,
      short: "IG",
      href: SITE_CONFIG.social.instagram,
    },
    {
      label: `${founder.name} on Facebook`,
      short: "f",
      href: SITE_CONFIG.social.facebook,
    },
  ];

  return (
    <div className="pcard-stage">
      <div
        ref={cardRef}
        className="pcard"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className={cn("pcard-header", tab !== "about" && "is-compact")}>
          {tab === "about" && (
            <div className="pcard-top">
              <span className="pcard-status">
                <span className="pcard-status-dot" aria-hidden="true" />
                Online
              </span>
              <span className="pcard-pro-badge">PRO</span>
            </div>
          )}

          <div
            className="pcard-cover"
            style={{ backgroundImage: `url(${founder.image.src})` }}
            aria-hidden="true"
          />

          <Image
            src={founder.image.src}
            alt={founder.image.alt}
            width={founder.image.width}
            height={founder.image.height}
            className="pcard-avatar"
            sizes="120px"
          />

          <div className="pcard-identity">
            <h3 className="pcard-fullname">{founder.name}</h3>
            <p className="pcard-jobtitle">{founder.role}</p>
          </div>
          <div className="pcard-accent" aria-hidden="true" />
        </div>

        <div className="pcard-main">
          {tab === "about" && (
            <div
              className="pcard-content"
              role="tabpanel"
              aria-label={`About ${founder.name}`}
            >
              <div className="pcard-subtitle">ABOUT</div>
              <p className="pcard-desc">{founder.about}</p>
              <div className="pcard-social">
                {socialLinks.map((s) =>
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
                    <Link key={s.short} href="/contact" aria-label={s.label}>
                      {s.short}
                    </Link>
                  ),
                )}
              </div>
            </div>
          )}

          {tab === "experience" && (
            <div
              className="pcard-content"
              role="tabpanel"
              aria-label={`Experience of ${founder.name}`}
            >
              <div className="pcard-subtitle">WORK EXPERIENCE</div>
              <div className="pcard-timeline">
                {founder.experience.map((item) => (
                  <div className="pcard-item" key={item.year + item.title}>
                    <div className="pcard-item-year">{item.year}</div>
                    <div className="pcard-item-title">
                      {item.title} {item.highlight && <span>{item.highlight}</span>}
                    </div>
                    <p className="pcard-item-desc">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "contact" && (
            <div
              className="pcard-content"
              role="tabpanel"
              aria-label={`Contact ${founder.name}`}
            >
              <div className="pcard-subtitle">CONTACT</div>
              <div className="pcard-contact-wrapper">
                <div className="pcard-contact">
                  <MapPin size={18} aria-hidden="true" />
                  <span>{founder.address}</span>
                </div>
                <div className="pcard-contact">
                  <Phone size={18} aria-hidden="true" />
                  <a href={`tel:${founder.phone.replace(/\s+/g, "")}`}>{founder.phone}</a>
                </div>
                <div className="pcard-contact">
                  <Mail size={18} aria-hidden="true" />
                  <a href={`mailto:${founder.email}`}>{founder.email}</a>
                </div>
                <Link href="/contact" className="btn btn-primary btn-block">
                  Work Together
                </Link>
              </div>
            </div>
          )}

          <div
            className="pcard-buttons"
            role="tablist"
            aria-label={`${founder.name} profile sections`}
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "about"}
              className={cn(tab === "about" && "is-active")}
              onClick={() => setTab("about")}
            >
              ABOUT
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "experience"}
              className={cn(tab === "experience" && "is-active")}
              onClick={() => setTab("experience")}
            >
              EXPERIENCE
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "contact"}
              className={cn(tab === "contact" && "is-active")}
              onClick={() => setTab("contact")}
            >
              CONTACT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
