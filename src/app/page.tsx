import type { Metadata } from "next";
import Link from "next/link";
import { AnalyticsPipelineVisual } from "@/components/sections/AnalyticsPipelineVisual";
import { DeviceStage } from "@/components/sections/DeviceStage";
import { PortfolioCardGrid } from "@/components/sections/PortfolioGrid";
import { ShowcaseSlider } from "@/components/sections/ShowcaseSlider";
import { TestimonialsAccordion } from "@/components/sections/TestimonialsAccordion";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { TypedText } from "@/components/ui/TypedText";
import {
  HERO_CHECKS,
  HERO_STATS,
  HOME_METRICS,
  INDUSTRIES,
  PROCESS_STEPS,
  WHY_VERTEXA_FEATURES,
} from "@/data/home";
import { SERVICES_OVERVIEW } from "@/data/services";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Vertexa Digital Agency | Web Design, Development & SEO",
  description:
    "Vertexa Digital Agency designs, builds, revamps, and hosts websites that render perfectly on desktop, tablet, and mobile — and are built to grow with your business.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-trust-pill">
              <span className="pill-stars" aria-hidden="true">
                ★★★★★
              </span>{" "}
              Trusted by 50+ businesses worldwide
            </div>

            <p className="eyebrow">Building Digital Experiences That Scale</p>

            <h1>
              Websites Built to <span className="hero-highlight">Perform</span>
              <br />
              <TypedText
                text="— On Every Screen, Everywhere."
                speedMs={62}
                wordPauseMs={220}
                className="typed-heading"
              />
            </h1>

            <p className="lead typed-lead">
              <TypedText
                text="Vertexa designs, builds, revamps, and hosts websites for businesses that need a fast, modern, SEO-ready web presence — delivered by one team, start to finish."
                speedMs={24}
              />
            </p>

            <ul className="hero-checks">
              {HERO_CHECKS.map((item) => (
                <li key={item.label}>
                  <ServiceIcon name={item.icon} size={16} />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>

            <div className="hero-actions">
              <Link href="/contact" className="btn btn-primary">
                Get a Free Quote
              </Link>
              <Link href="/portfolio" className="btn btn-outline btn-outline--on-dark">
                View Our Work
              </Link>
            </div>

            <div className="hero-stats">
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <strong>
                    {"count" in stat ? (
                      <AnimatedCounter
                        target={stat.count}
                        suffix={stat.suffix}
                        fallback={stat.display}
                      />
                    ) : (
                      stat.display
                    )}
                  </strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <DeviceStage />
        </div>
      </section>

      {/* INDUSTRY STRIP */}
      <div className="industry-strip">
        <div className="container">
          <strong>Serving businesses in:</strong>
          <div className="industry-chips">
            {INDUSTRIES.map((ind) => (
              <span className="industry-chip" key={ind}>
                {ind}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* SERVICES */}
      <section className="section section-alt">
        <div className="container">
          <Reveal className="header-block center">
            <p className="eyebrow">What we do</p>
            <h2>Five services. One team. Zero handoffs.</h2>
            <p className="lead">
              We cover the full website lifecycle — design, build, SEO, hosting, and
              analytics — so nothing falls through the cracks between vendors.
            </p>
          </Reveal>

          <div className="grid grid-5">
            {SERVICES_OVERVIEW.map((svc, idx) => (
              <Reveal
                key={svc.slug}
                delayMs={(idx % 4) * 60}
                className={cn("card", svc.isSpotlight && "card--spotlight")}
              >
                <div
                  className={cn("card-icon", `card-icon--${svc.accent}`)}
                  aria-hidden="true"
                >
                  <ServiceIcon name={svc.icon} size={svc.isSpotlight ? 28 : 22} />
                </div>
                <div className="svc-num">SERVICE {svc.number}</div>
                {svc.isSpotlight && <AnalyticsPipelineVisual />}
                <h3>{svc.isSpotlight ? svc.title : svc.shortTitle}</h3>
                <p>{svc.summary}</p>
                <Link href={svc.href} className="btn btn-ghost">
                  Learn more →
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* METRICS */}
      <section className="section">
        <div className="container">
          <Reveal className="header-block center">
            <p className="eyebrow">By the numbers</p>
            <h2>Results we can actually point to</h2>
          </Reveal>

          <Reveal className="metrics-grid">
            {HOME_METRICS.map((m) => (
              <div
                key={m.label}
                className={cn(
                  "metric-card",
                  m.variant === "accent" && "metric-card--accent",
                  m.variant === "dark" && "metric-card--dark",
                )}
              >
                <div className="metric-num">
                  {"count" in m ? (
                    <AnimatedCounter
                      target={m.count}
                      suffix={m.suffix}
                      fallback={m.value}
                    />
                  ) : (
                    m.value
                  )}
                </div>
                <div className="metric-label">{m.label}</div>
                <p className="metric-desc">{m.description}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="section section-alt">
        <div className="container">
          <Reveal className="header-block center">
            <p className="eyebrow">Recent work</p>
            <h2>Real projects. Measurable results.</h2>
            <p className="lead">
              A sample of recent builds, revamps, and hosting migrations with numbers we
              can back up.
            </p>
          </Reveal>

          <Reveal>
            <ShowcaseSlider />
          </Reveal>

          <Reveal>
            <PortfolioCardGrid
              ids={["northbridge", "calder-vale", "portside"]}
              columns={3}
            />
          </Reveal>

          <div className="center" style={{ marginTop: "2.5rem" }}>
            <Link href="/portfolio" className="btn btn-outline">
              See all case studies →
            </Link>
          </div>
        </div>
      </section>

      {/* WHY VERTEXA */}
      <section className="section">
        <div className="container two-col">
          <Reveal>
            <p className="eyebrow">Why Vertexa</p>
            <h2>
              Built responsive-first.
              <br />
              SEO from line one.
            </h2>
            <p>
              Most agencies bolt on responsiveness and SEO at the end. We start there.
              Every layout is designed mobile-first and tested on real device breakpoints
              before it ships; every page launches with the semantic markup and metadata
              search engines actually read.
            </p>
            <Link
              href="/about"
              className="btn btn-outline"
              style={{ marginTop: "0.5rem" }}
            >
              Meet the founders →
            </Link>
          </Reveal>

          <Reveal className="features-grid">
            {WHY_VERTEXA_FEATURES.map((feat) => (
              <div className="feature-card" key={feat.title}>
                <div
                  className={cn("feature-icon", `card-icon--${feat.accent}`)}
                  aria-hidden="true"
                >
                  <ServiceIcon name={feat.icon} size={20} />
                </div>
                <div>
                  <h4>{feat.title}</h4>
                  <p>{feat.description}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section section-alt">
        <div className="container">
          <Reveal className="header-block center">
            <p className="eyebrow">How we work</p>
            <h2>From first call to launch day</h2>
            <p className="lead">Four clear steps. No guesswork, no radio silence.</p>
          </Reveal>

          <Reveal className="process-grid">
            {PROCESS_STEPS.map((step) => (
              <div className="process-card" key={step.num}>
                <div className="process-num">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section" id="testimonials">
        <div className="container">
          <Reveal className="header-block center">
            <p className="eyebrow">Client feedback</p>
            <h2>What clients say about working with us</h2>
          </Reveal>

          <Reveal>
            <TestimonialsAccordion />
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <CtaBand
        title="Ready to build something that scales?"
        description="Tell us about your project — we'll reply within one business day. No commitment, no pressure."
        actions={[
          { label: "Get a Free Quote", href: "/contact", variant: "primary" },
          { label: "Explore Services", href: "/services", variant: "outline" },
        ]}
        sectionAlt
      />
    </>
  );
}
