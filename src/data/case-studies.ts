import { MEDIA, type MediaAsset } from "@/lib/media";

export type CaseStudyId =
  | "northbridge"
  | "calder-vale"
  | "portside"
  | "harlow-dental"
  | "almeida-studio"
  | "ferro-co"
  | "meridian-travel"
  | "sable-finch";

export type PortfolioFilterKey =
  "all" | "development" | "revamp" | "scalable" | "hosting";

export interface CaseMetric {
  readonly val: string;
  readonly label: string;
}

export interface CaseStudy {
  readonly id: CaseStudyId;
  readonly title: string;
  readonly client: string;
  readonly industry: string;
  readonly service: string;
  readonly image: MediaAsset;
  readonly thumbVariant: "terra" | "ocean" | "forest";
  readonly glassBadge: string;
  readonly tags: readonly string[];
  readonly cardTags: readonly string[];
  readonly filterCategories: readonly Exclude<PortfolioFilterKey, "all">[];
  readonly cardSummary: string;
  readonly resultPill: string;
  readonly challenge: string;
  readonly solution: string;
  readonly result: string;
  readonly metrics: readonly CaseMetric[];
}

export const PORTFOLIO_FILTERS: ReadonlyArray<{
  key: PortfolioFilterKey;
  label: string;
}> = [
  { key: "all", label: "All Services" },
  { key: "development", label: "Development" },
  { key: "revamp", label: "Revamp & SEO" },
  { key: "scalable", label: "Scalable Apps" },
  { key: "hosting", label: "Hosting" },
] as const;

export const CASE_STUDIES: Record<CaseStudyId, CaseStudy> = {
  northbridge: {
    id: "northbridge",
    title: "Northbridge Furnishings",
    client: "Northbridge Furnishings",
    industry: "E-Commerce & Retail",
    service: "Website Revamp & SEO",
    image: MEDIA.portfolio.northbridge,
    thumbVariant: "terra",
    glassBadge: "Retail • Revamp",
    tags: ["Revamp", "SEO", "E-Commerce"],
    cardTags: ["Revamp", "SEO", "Retail"],
    filterCategories: ["revamp"],
    cardSummary:
      "A dated, non-responsive site rebuilt with a fresh design and full SEO foundation.",
    resultPill: "↑ +58% organic traffic in 90 days",
    challenge:
      "Their legacy catalog website broke on modern mobile devices, suffered from an unoptimized 4.2MB page weight, and experienced high bounce rates (74%) with declining regional search rankings.",
    solution:
      "Engineered a responsive-first redesign using clean HTML5 semantic structure, WebP responsive image sets with lazy loading, automated schema markup, and streamlined conversion paths.",
    result:
      "+58% organic traffic within 90 days post-launch, mobile bounce rate reduced to 29%, and Core Web Vitals score elevated to 98/100.",
    metrics: [
      { val: "+58%", label: "Organic Search Traffic" },
      { val: "0.9s", label: "Page Load Speed" },
      { val: "98/100", label: "Lighthouse Performance" },
    ],
  },
  "calder-vale": {
    id: "calder-vale",
    title: "Calder & Vale Law",
    client: "Calder & Vale Law Partners",
    industry: "Legal Services",
    service: "Website Development",
    image: MEDIA.portfolio.calderVale,
    thumbVariant: "ocean",
    glassBadge: "Legal • Development",
    tags: ["Development", "Legal", "WCAG 2.1 AA"],
    cardTags: ["Development", "Legal"],
    filterCategories: ["development"],
    cardSummary:
      "A new site for a two-partner law firm, built responsive-first from the ground up.",
    resultPill: "★ 100/100 mobile Lighthouse score",
    challenge:
      "A fast-growing law firm needed a modern web presence that projected absolute authority and trust, rendered flawlessly across mobile screens, and made client inquiry effortless without bloated third-party plugins.",
    solution:
      "Crafted a bespoke, lightweight architecture with fluid clamp() typography, WCAG 2.1 AA accessible color contrast, client inquiry encryption, and zero render-blocking scripts.",
    result:
      "Achieved a flawless 100/100 mobile Lighthouse performance rating and generated 3.4x more consultation inquiries within the first 60 days.",
    metrics: [
      { val: "100/100", label: "Mobile Lighthouse" },
      { val: "3.4x", label: "Consultation Inquiries" },
      { val: "0.8s", label: "First Contentful Paint" },
    ],
  },
  portside: {
    id: "portside",
    title: "Portside Analytics",
    client: "Portside Analytics",
    industry: "SaaS & Technology",
    service: "Scalable Web Development & Hosting",
    image: MEDIA.portfolio.portside,
    thumbVariant: "forest",
    glassBadge: "SaaS • Hosting",
    tags: ["Scalable Build", "Hosting", "SaaS"],
    cardTags: ["Scalable Build", "Hosting", "SaaS"],
    filterCategories: ["scalable", "hosting"],
    cardSummary:
      "A growing SaaS marketing site built to handle press-driven traffic spikes.",
    resultPill: "⚡ 12x traffic spike, zero downtime",
    challenge:
      "Anticipating a major tech press feature, this B2B SaaS startup needed an unshakeable marketing site that would not falter under sudden, unpredictable global traffic surges.",
    solution:
      "Engineered a decoupled static frontend backed by multi-region edge CDN caching, instant DNS failover, and automated synthetic uptime monitoring.",
    result:
      "Effortlessly absorbed a 12x press-driven traffic spike with 100% uptime and a worldwide average time-to-first-byte (TTFB) of just 45 milliseconds.",
    metrics: [
      { val: "12x", label: "Traffic Spike Handled" },
      { val: "100%", label: "Uptime During Launch" },
      { val: "45ms", label: "Global Edge TTFB" },
    ],
  },
  "harlow-dental": {
    id: "harlow-dental",
    title: "Harlow Dental Group",
    client: "Harlow Dental Group",
    industry: "Healthcare & Clinics",
    service: "Website Revamp & SEO",
    image: MEDIA.portfolio.harlowDental,
    thumbVariant: "terra",
    glassBadge: "Healthcare • SEO",
    tags: ["Revamp", "Healthcare", "SEO"],
    cardTags: ["Revamp", "Healthcare"],
    filterCategories: ["revamp"],
    cardSummary: "Performance-focused revamp of a slow, image-heavy clinic website.",
    resultPill: "↑ Page load cut from 4.1s to 1.3s",
    challenge:
      "A multi-clinic practice was bogged down by bloated stock images and uncompressed assets, clocking a painful 4.1s mobile load time that hurt patient appointment bookings.",
    solution:
      "Rebuilt the front end with modern asset pipelines, implemented medical/local business schema JSON-LD, and simplified the direct online appointment reservation journey.",
    result:
      "Cut load times from 4.1s down to 1.3s and secured top-3 rankings in local Google Map packs for key dental queries, boosting online bookings by 42%.",
    metrics: [
      { val: "4.1s → 1.3s", label: "Load Time Reduction" },
      { val: "Top 3", label: "Google Map Pack" },
      { val: "+42%", label: "Appointment Inquiries" },
    ],
  },
  "almeida-studio": {
    id: "almeida-studio",
    title: "Almeida Studio",
    client: "Almeida Studio Architecture",
    industry: "Architecture & Design",
    service: "Website Development",
    image: MEDIA.portfolio.almeidaStudio,
    thumbVariant: "ocean",
    glassBadge: "Design • Fluid Grid",
    tags: ["Development", "Design", "Fluid Grid"],
    cardTags: ["Development", "Design"],
    filterCategories: ["development"],
    cardSummary:
      "A portfolio site for an interior design studio, launched across all device breakpoints.",
    resultPill: "★ Launched in 5 weeks",
    challenge:
      "An interior design practice required a visually stunning digital portfolio that felt like an editorial magazine on retina displays without lagging on handheld phones.",
    solution:
      "Developed an adaptive layout with fluid CSS Grid, hardware-accelerated transitions, responsive image sets, and intuitive touch gestures.",
    result:
      "Shipped the complete site from discovery to launch in just 5 weeks; visitor average session duration increased by 68%.",
    metrics: [
      { val: "5 Weeks", label: "Delivery Timeline" },
      { val: "+68%", label: "Avg Session Duration" },
      { val: "100%", label: "Fluid Across Screens" },
    ],
  },
  "ferro-co": {
    id: "ferro-co",
    title: "Ferro & Co. Logistics",
    client: "Ferro & Co. Logistics",
    industry: "B2B Logistics",
    service: "Scalable Web Development",
    image: MEDIA.portfolio.ferroCo,
    thumbVariant: "forest",
    glassBadge: "Logistics • Scale",
    tags: ["Scalable Build", "Logistics", "Modular"],
    cardTags: ["Scalable Build", "Logistics"],
    filterCategories: ["scalable"],
    cardSummary:
      "A modular codebase that let the client add services and locations without a rebuild.",
    resultPill: "↑ Grew from 8 pages to 60+",
    challenge:
      "A regional B2B freight provider needed to expand from 8 basic pages to over 60 localized logistics hub pages without rewriting code or introducing maintenance chaos.",
    solution:
      "Created a component-based modular template architecture with reusable layout partials and design tokens.",
    result:
      "Successfully scaled to 60+ localized landing pages with zero performance degradation and uniform brand consistency across every route.",
    metrics: [
      { val: "8 → 60+", label: "Pages Scaled" },
      { val: "< 1.0s", label: "Average Page Load" },
      { val: "0", label: "Ground-up Rebuilds" },
    ],
  },
  "meridian-travel": {
    id: "meridian-travel",
    title: "Meridian Travel Co.",
    client: "Meridian Travel Co.",
    industry: "Hospitality & Travel",
    service: "Hosting Solutions",
    image: MEDIA.portfolio.meridianTravel,
    thumbVariant: "ocean",
    glassBadge: "Hospitality • CDN",
    tags: ["Hosting", "Hospitality", "Global CDN"],
    cardTags: ["Hosting", "Hospitality"],
    filterCategories: ["hosting"],
    cardSummary: "Migrated onto global CDN hosting ahead of a peak booking season.",
    resultPill: "⚡ Sub-1s load time across 4 continents",
    challenge:
      "International travel shoppers across the Americas, Europe, and Asia suffered frequent booking checkout latency and slow page renders during peak vacation booking seasons.",
    solution:
      "Migrated their infrastructure to a high-speed global edge network with HTTP/3, Brotli compression, automated SSL, and 24/7 endpoint health checks.",
    result:
      "Sub-second response times achieved across four continents, ensuring continuous 99.99% booking availability throughout peak season.",
    metrics: [
      { val: "< 1s", label: "Across 4 Continents" },
      { val: "99.99%", label: "Observed Uptime" },
      { val: "100%", label: "Automated Edge SSL" },
    ],
  },
  "sable-finch": {
    id: "sable-finch",
    title: "Sable & Finch Café",
    client: "Sable & Finch Artisan Café",
    industry: "Food & Hospitality",
    service: "Website Development & Revamp",
    image: MEDIA.portfolio.sableFinch,
    thumbVariant: "terra",
    glassBadge: "Hospitality • Mobile",
    tags: ["Development", "Revamp", "Mobile First"],
    cardTags: ["Development", "Revamp"],
    filterCategories: ["development", "revamp"],
    cardSummary:
      "Menu-first redesign built for quick browsing on mobile during peak hours.",
    resultPill: "↑ Mobile bounce rate down 34%",
    challenge:
      "Customers commuting to work were forced to download a 6MB PDF to view the breakfast menu on their phones, causing lost orders and frustration during rush hours.",
    solution:
      "Built a tap-friendly, lightning-fast mobile menu with daily rotating specials, one-tap directions, and direct click-to-call ordering.",
    result:
      "Mobile bounce rate dropped by 34%, while morning takeaway telephone orders jumped by 47% in the first four weeks.",
    metrics: [
      { val: "-34%", label: "Bounce Rate Reduction" },
      { val: "+47%", label: "Phone Orders Surge" },
      { val: "0.6s", label: "Menu Screen Load" },
    ],
  },
};

export const CASE_STUDY_LIST: readonly CaseStudy[] = Object.values(CASE_STUDIES);

export interface ShowcaseSlide {
  readonly caseId: CaseStudyId;
  readonly badge: string;
  readonly badgeTone: "teal" | "blue";
  readonly title: string;
  readonly description: string;
  readonly stats: readonly CaseMetric[];
  readonly deviceType: "desktop" | "tablet";
  readonly image: MediaAsset;
}

export const SHOWCASE_SLIDES: readonly ShowcaseSlide[] = [
  {
    caseId: "northbridge",
    badge: "Featured Revamp • E-Commerce",
    badgeTone: "teal",
    title: "Northbridge Furnishings",
    description:
      "A dated, unresponsive catalog store rebuilt from the ground up. Features mobile-first responsive viewports, automated schema markup, WebP image sets, and sub-second load times.",
    stats: [
      { val: "+58%", label: "Organic Search" },
      { val: "0.9s", label: "Page Load" },
      { val: "98/100", label: "Core Web Vitals" },
    ],
    deviceType: "desktop",
    image: MEDIA.portfolio.northbridge,
  },
  {
    caseId: "calder-vale",
    badge: "Responsive Build • Legal Services",
    badgeTone: "blue",
    title: "Calder & Vale Law",
    description:
      "Engineered for two premier litigation partners. Fluid typography, WCAG 2.1 AA accessible high-contrast navigation, secure encrypted client intake, and zero render-blocking dependencies.",
    stats: [
      { val: "100/100", label: "Mobile Lighthouse" },
      { val: "3.4x", label: "Consultation Leads" },
      { val: "0.8s", label: "First Paint" },
    ],
    deviceType: "tablet",
    image: MEDIA.portfolio.calderVale,
  },
  {
    caseId: "portside",
    badge: "Scalable Architecture • Global Hosting",
    badgeTone: "teal",
    title: "Portside Analytics",
    description:
      "A high-velocity SaaS marketing platform built with a decoupled static frontend and multi-region edge CDN caching, designed to handle massive viral media surges without downtime.",
    stats: [
      { val: "12x", label: "Traffic Surge Handled" },
      { val: "100%", label: "Uptime During Launch" },
      { val: "45ms", label: "Global Edge TTFB" },
    ],
    deviceType: "desktop",
    image: MEDIA.portfolio.portside,
  },
] as const;
