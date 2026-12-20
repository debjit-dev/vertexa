export const HERO_CHECKS = [
  { label: "Responsive on all devices", icon: "smartphone" },
  { label: "SEO-ready from day one", icon: "search" },
  { label: "99.9% uptime hosting", icon: "cloud" },
  { label: "100% Product Support after delivery", icon: "headphones" },
] as const;

export const HERO_STATS = [
  { count: 50, suffix: "+", display: "50+", label: "Websites shipped" },
  { display: "40pt+", label: "Avg. SEO boost" },
  { count: 99.9, suffix: "%", display: "99.9%", label: "Hosting uptime" },
  { count: 100, suffix: "%", display: "100%", label: "Post-launch support" },
] as const;

export const INDUSTRIES = [
  "Legal",
  "Healthcare",
  "SaaS",
  "E-commerce",
  "Real Estate",
  "Hospitality",
  "Finance",
  "Education",
  "Fitness",
  "Professional Services",
] as const;

export const HOME_METRICS = [
  {
    count: 50,
    suffix: "+",
    value: "50+",
    label: "Websites shipped",
    description: "Across 10+ industries, from solo practices to scaling SaaS",
    variant: "default" as const,
  },
  {
    value: "3.2s → 0.9s",
    label: "Typical load-time drop",
    description: "After our performance optimisation work on a new build or revamp",
    variant: "accent" as const,
  },
  {
    value: "+58%",
    label: "Avg. SEO traffic gain",
    description: "Measured across our revamp clients in the first 90 days post-launch",
    variant: "default" as const,
  },
  {
    count: 99.9,
    suffix: "%",
    value: "99.9%",
    label: "Hosting uptime target",
    description: "Backed by 24/7 automated monitoring on every site we host",
    variant: "dark" as const,
  },
] as const;

export const WHY_VERTEXA_FEATURES = [
  {
    title: "Responsive-first builds",
    description:
      "Verified at mobile, tablet, and desktop breakpoints before sign-off — not just resized after.",
    icon: "smartphone" as const,
    accent: "blue" as const,
  },
  {
    title: "SEO baked in",
    description:
      "Semantic HTML, schema markup, and sitemap/robots.txt at launch — not retrofitted.",
    icon: "search" as const,
    accent: "green" as const,
  },
  {
    title: "Scalable architecture",
    description:
      "Clean, modular code that's easy to extend as your site grows — no rebuild required.",
    icon: "activity" as const,
    accent: "amber" as const,
  },
  {
    title: "Global hosting",
    description:
      "CDN-backed hosting so the site is fast for every visitor, wherever they browse from.",
    icon: "cloud" as const,
    accent: "violet" as const,
  },
  {
    title: "Google Analytics built in",
    description:
      "See exactly which regions and pages drive your traffic, with reporting set up before launch.",
    icon: "globe" as const,
    accent: "teal" as const,
  },
] as const;

export const PROCESS_STEPS = [
  {
    num: "01",
    title: "Discover",
    description:
      "We learn your business, audience, and goals — so the site we build actually serves them.",
  },
  {
    num: "02",
    title: "Design",
    description:
      "Layouts and visuals, reviewed with you before a line of code is written.",
  },
  {
    num: "03",
    title: "Build",
    description:
      "Responsive, SEO-ready pages built and tested across real devices before sign-off.",
  },
  {
    num: "04",
    title: "Launch & grow",
    description:
      "We host it, monitor it, and help you extend it over time — one team for the full lifecycle.",
  },
] as const;

export interface TestimonialItem {
  readonly id: string;
  readonly initials: string;
  readonly author: string;
  readonly role: string;
  readonly quote: string;
  readonly accent: string;
}

export const TESTIMONIALS: readonly TestimonialItem[] = [
  {
    id: "rina",
    initials: "RC",
    author: "Rina Chowdhury",
    role: "Owner, Northbridge Furnishings",
    quote:
      "Our old site looked broken on phones. Vertexa rebuilt it and traffic from mobile nearly doubled within a month.",
    accent: "#2FB6A6",
  },
  {
    id: "marcus",
    initials: "MV",
    author: "Marcus Vale",
    role: "Partner, Calder & Vale Law",
    quote:
      "They didn't just design a homepage — they thought through the whole site, the SEO, and where it would be hosted.",
    accent: "#1E5FA8",
  },
  {
    id: "priya",
    initials: "PN",
    author: "Priya Nathan",
    role: "CTO, Portside Analytics",
    quote:
      "We had a traffic spike from a press feature and the site didn't blink. That's when we knew the hosting setup was right.",
    accent: "#7C3AED",
  },
] as const;
