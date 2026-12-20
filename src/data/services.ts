import { MEDIA, type MediaAsset } from "@/lib/media";
import type { ServiceIconKey } from "./navigation";

export type ServiceAccent = "blue" | "green" | "amber" | "violet" | "teal";

export interface ServiceSummary {
  readonly number: string;
  readonly slug: string;
  readonly href: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly summary: string;
  readonly hubLead: string;
  readonly icon: ServiceIconKey;
  readonly accent: ServiceAccent;
  readonly badges: readonly string[];
  readonly image: MediaAsset;
  readonly mediaBadge: string;
  readonly floatingEmoji: string;
  readonly floatingTitle: string;
  readonly floatingSubtitle: string;
  readonly isSpotlight?: boolean;
}

export const SERVICES_OVERVIEW: readonly ServiceSummary[] = [
  {
    number: "01",
    slug: "website-development",
    href: "/services/website-development",
    title: "Website Development",
    shortTitle: "Website Development",
    summary:
      "Custom, fully responsive builds that look and work perfectly on every device from day one.",
    hubLead:
      "Custom, fully responsive builds that render properly on desktop, tablet, and mobile — from the first pixel.",
    icon: "monitor",
    accent: "blue",
    badges: ["Responsive design", "Custom UI/UX", "Cross-browser QA"],
    image: MEDIA.services.websiteDevelopment,
    mediaBadge: "Full-Stack Architecture",
    floatingEmoji: "⚡",
    floatingTitle: "100% Responsive",
    floatingSubtitle: "Mobile • Tablet • Desktop",
  },
  {
    number: "02",
    slug: "website-revamp-seo",
    href: "/services/website-revamp-seo",
    title: "Website Revamp & SEO",
    shortTitle: "Revamp & SEO",
    summary:
      "Modernize an outdated site and make every page SEO-friendly — from meta tags to page speed.",
    hubLead:
      "Modernize an outdated site and make every page SEO-friendly — from meta tags to markup to page speed.",
    icon: "trending-up",
    accent: "green",
    badges: ["Full site audit", "Redesign", "On-page & technical SEO"],
    image: MEDIA.services.revampSeo,
    mediaBadge: "SEO & Performance Audit",
    floatingEmoji: "📈",
    floatingTitle: "+58% Traffic Gain",
    floatingSubtitle: "Core Web Vitals 98+",
  },
  {
    number: "03",
    slug: "scalable-web-development",
    href: "/services/scalable-web-development",
    title: "Scalable Web Development",
    shortTitle: "Scalable Development",
    summary:
      "Modern, maintainable builds that handle more traffic and more pages without a ground-up rebuild.",
    hubLead:
      "Modern, maintainable builds that handle more traffic and more pages later, without a ground-up rebuild.",
    icon: "layers",
    accent: "amber",
    badges: ["Modular architecture", "Clean codebase", "Built to extend"],
    image: MEDIA.services.scalableDevelopment,
    mediaBadge: "Modular Codebase",
    floatingEmoji: "🚀",
    floatingTitle: "Zero-Rebuild Scale",
    floatingSubtitle: "10x → 100x Growth",
  },
  {
    number: "04",
    slug: "hosting-solutions",
    href: "/services/hosting-solutions",
    title: "Hosting Solutions",
    shortTitle: "Hosting Solutions",
    summary:
      "Global CDN hosting with SSL, uptime monitoring, and automated backups — managed for you.",
    hubLead:
      "Global CDN-backed hosting so your site loads fast for visitors anywhere in the world, with uptime you can rely on.",
    icon: "cloud",
    accent: "violet",
    badges: ["Global CDN", "SSL included", "99.9% uptime target"],
    image: MEDIA.services.hostingSolutions,
    mediaBadge: "Global Edge CDN",
    floatingEmoji: "🛡️",
    floatingTitle: "99.9% Uptime Guarantee",
    floatingSubtitle: "SSL • 45ms Global TTFB",
  },
  {
    number: "05",
    slug: "google-analytics-traffic-monitoring",
    href: "/services/google-analytics-traffic-monitoring",
    title: "Google Analytics & Traffic Monitoring",
    shortTitle: "Google Analytics & Traffic Monitoring",
    summary:
      "Track visitors by region and page in real time, with Google Analytics dashboards that show where your traffic comes from across the globe.",
    hubLead:
      "Know exactly who's visiting, from where, and which pages they're reading — with Google Analytics configured and reporting from day one.",
    icon: "globe",
    accent: "teal",
    badges: ["GA4 setup", "Regional traffic reports", "Per-page insights"],
    image: MEDIA.services.analyticsGa4,
    mediaBadge: "Real-Time Global Traffic",
    floatingEmoji: "🌍",
    floatingTitle: "Region & Page-Level Data",
    floatingSubtitle: "Live GA4 Dashboards",
    isSpotlight: true,
  },
] as const;

export const WEBSITE_DEV_FEATURES = [
  {
    num: "1",
    title: "Fully responsive design",
    description:
      'Pixel-correct layouts on desktop, tablet, and mobile from a single codebase — no separate "mobile site."',
  },
  {
    num: "2",
    title: "Custom UI/UX",
    description: "Design built for your brand and your users, not a reskinned template.",
  },
  {
    num: "3",
    title: "Cross-browser testing",
    description: "Verified on Chrome, Safari, Firefox, and Edge before launch.",
  },
  {
    num: "4",
    title: "Real-device QA",
    description:
      "Checked on actual desktop, tablet, and mobile viewports, not just a resized browser window.",
  },
  {
    num: "5",
    title: "Optimized assets",
    description:
      "Images, fonts, and scripts tuned for fast load on every device and connection speed.",
  },
  {
    num: "6",
    title: "Accessible markup",
    description: "Semantic HTML, keyboard navigation, and ARIA support where needed.",
  },
  {
    num: "7",
    title: "Self-edit options",
    description:
      "CMS integration available for teams that want to update content without a developer.",
  },
  {
    num: "8",
    title: "Launch-ready basics",
    description:
      "Contact/lead forms, analytics, and baseline SEO set up as part of the build, not billed separately.",
  },
] as const;

export const WEBSITE_DEV_PROCESS = [
  {
    title: "Discovery",
    description:
      "We map your pages, content, and the devices your visitors actually use.",
  },
  {
    title: "UI/UX design",
    description:
      "Mobile, tablet, and desktop layouts designed together, not one derived from another.",
  },
  {
    title: "Responsive development",
    description:
      "Built with CSS Grid and Flexbox so every layout adapts cleanly at each breakpoint.",
  },
  {
    title: "Real-device QA",
    description:
      "Tested on real phones, tablets, and desktop monitors before we call it done.",
  },
] as const;

export const REVAMP_BEFORE = [
  "Layout breaks or looks cramped on mobile",
  "Slow load times, unoptimized images",
  "Missing or generic meta titles/descriptions",
  "No sitemap, no schema markup",
  "Visual design that hasn't changed in years",
] as const;

export const REVAMP_AFTER = [
  "Responsive on mobile, tablet, and desktop",
  "Optimized images and Core Web Vitals in good standing",
  "Keyword-aligned titles and descriptions on every page",
  "Sitemap, robots.txt, and structured data configured",
  "A current, on-brand visual design",
] as const;

export const REVAMP_REBUILD_ITEMS = [
  "Full audit of the existing site: performance, UX, content, and technical SEO",
  "Visual redesign using current responsive design standards",
  "Content migration with zero data loss, restructured for clarity",
  "Core Web Vitals improvement (LCP, CLS, INP) through image, script, and layout work",
] as const;

export const REVAMP_SEO_ITEMS = [
  "Keyword-aligned titles, meta descriptions, and header hierarchy (H1–H3)",
  "Semantic HTML so search engines can parse content correctly",
  "Descriptive, keyword-rich alt text on every image",
  "Structured data (schema markup) for Organization, Service, Article, and Breadcrumb",
  "XML sitemap and robots.txt configured and submitted to Search Console",
  "Canonical tags to prevent duplicate-content issues",
  "Internal linking structure that supports users and crawlers alike",
] as const;

export const REVAMP_STATS = [
  { value: "+45%", label: "Avg. organic traffic in 3 months post-revamp" },
  { value: "−60%", label: "Typical page-load time reduction" },
  { value: "90+", label: "Target Lighthouse SEO score" },
  { value: "0", label: "Content lost in migration" },
] as const;

export const SCALABLE_FEATURES = [
  {
    num: "1",
    title: "Modular architecture",
    description:
      "Shared header, footer, and navbar components reused across pages — one navbar to maintain, not ten.",
  },
  {
    num: "2",
    title: "One design system",
    description:
      "CSS custom properties for color, spacing, and type, so the whole site restyles from one place.",
  },
  {
    num: "3",
    title: "Lean modern TypeScript",
    description:
      "Clean, strongly typed components and small client bundles — minimal runtime overhead keeping pages fast.",
  },
  {
    num: "4",
    title: "Static-first architecture",
    description:
      "Pre-rendered pages that are fast, indexable, and have nothing to break server-side.",
  },
  {
    num: "5",
    title: "Lightweight forms",
    description:
      "Contact and lead forms post to a simple external endpoint — no application server to maintain.",
  },
  {
    num: "6",
    title: "Version-controlled",
    description:
      "A clean Git history and folder structure, so new pages don't mean reworking old ones.",
  },
  {
    num: "7",
    title: "Performance budget",
    description:
      "Minified assets, tree-shaken bundles, and optimized AVIF/WebP images as standard, so growth doesn't cost speed.",
  },
  {
    num: "8",
    title: "Handover documentation",
    description:
      "Clear docs so any future developer — ours or yours — can extend the site with confidence.",
  },
] as const;

export const SCALABLE_HIGHLIGHTS = [
  {
    badge: "CI",
    title: "CI-based deploys",
    description: "Push to main, and the build/optimize/deploy steps run automatically.",
  },
  {
    badge: "V1",
    title: "Version control",
    description: "Every change tracked in Git, so nothing is a mystery six months later.",
  },
  {
    badge: "FE",
    title: "Form endpoint",
    description:
      "A single lightweight endpoint handles all lead capture, swappable without touching the front end.",
  },
  {
    badge: "DX",
    title: "Documented handover",
    description: "Any developer can pick up the codebase without a walkthrough call.",
  },
] as const;

export const SCALABLE_AUDIENCE = [
  {
    badge: "S",
    title: "Startups scaling fast",
    description:
      "Your site needs to keep pace with new features and new pages without a rebuild each round.",
  },
  {
    badge: "B",
    title: "Businesses adding features over time",
    description:
      "Booking flows, new service pages, a blog — added incrementally, not bolted on.",
  },
  {
    badge: "M",
    title: "Teams needing multiple environments",
    description:
      "Staging and production kept in sync so changes are tested before they go live.",
  },
] as const;

export const HOSTING_FEATURES = [
  {
    num: "1",
    title: "Global CDN distribution",
    description:
      "Your site is served from edge locations worldwide, not one distant server.",
  },
  {
    num: "2",
    title: "Custom domain & DNS",
    description:
      "We handle domain connection and DNS management, so it's set up correctly the first time.",
  },
  {
    num: "3",
    title: "Free managed SSL",
    description: "HTTPS by default, with certificates that renew automatically.",
  },
  {
    num: "4",
    title: "99.9% uptime target",
    description:
      'Backed by proactive monitoring and alerting, not a "check back later" approach.',
  },
  {
    num: "5",
    title: "Automated backups",
    description:
      "Regular backups and a documented recovery process if anything ever needs restoring.",
  },
  {
    num: "6",
    title: "Basic firewall & DDoS protection",
    description: "Baseline protection included on every hosting plan, not an upsell.",
  },
  {
    num: "7",
    title: "Scalable tiers",
    description:
      "Capacity grows with your traffic — no surprise migration when you get a spike.",
  },
  {
    num: "8",
    title: "No server to manage",
    description:
      "Since the site ships as pre-rendered static files on the edge, there's no server software for you to patch or maintain.",
  },
] as const;

export const HOSTING_STATS = [
  { value: "99.9%", label: "Uptime target" },
  { value: "24/7", label: "Automated monitoring" },
  { value: "30 days", label: "Backup retention" },
  { value: "Global", label: "CDN edge coverage" },
] as const;

export const HOSTING_SECURITY = [
  "SSL/HTTPS enforced site-wide, auto-renewing",
  "Basic firewall and DDoS protection on every plan",
  "Automated backups with a documented restore process",
  "Staging environment available to test changes before they go live",
] as const;

export const ANALYTICS_FEATURES = [
  {
    num: "1",
    title: "GA4 property setup",
    description:
      "Properly configured Google Analytics 4 property connected to your domain, with consent-mode support.",
  },
  {
    num: "2",
    title: "Region & country reporting",
    description:
      "See traffic broken down by continent, country, and city, so you know exactly where your audience is.",
  },
  {
    num: "3",
    title: "Per-page traffic tracking",
    description:
      "Every page is tracked individually, so you know which content drives visits and which needs work.",
  },
  {
    num: "4",
    title: "Real-time dashboards",
    description:
      "Live view of active visitors, their location, and the pages they're on right now.",
  },
  {
    num: "5",
    title: "Traffic source breakdown",
    description:
      "Organic search, referral, social, and direct traffic separated out, by page and by region.",
  },
  {
    num: "6",
    title: "Goal & event tracking",
    description:
      "Key actions — form submits, clicks, scroll depth — tracked so traffic ties back to real outcomes.",
  },
  {
    num: "7",
    title: "Monthly traffic reports",
    description:
      "A plain-English summary of where your visitors came from and what they did, sent every month.",
  },
  {
    num: "8",
    title: "Privacy-compliant setup",
    description:
      "Cookie consent and IP anonymization configured so tracking respects GDPR/CCPA requirements.",
  },
] as const;

export const ANALYTICS_STATS = [
  { value: "190+", label: "Countries trackable" },
  { value: "Real-time", label: "Active visitor map" },
  { value: "Per-page", label: "Traffic breakdown" },
  { value: "Monthly", label: "Reporting cadence" },
] as const;

export const ANALYTICS_STEPS = [
  "Google Analytics 4 installed and verified across every page",
  "Custom dashboard built around region, page, and source",
  "Goals and events mapped to what actually matters to your business",
  "Access handed over, plus a monthly plain-English traffic summary",
] as const;
