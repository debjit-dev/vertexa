export interface PricingPackage {
  readonly name: string;
  readonly description: string;
  readonly price: string;
  readonly cadence: string;
  readonly features: readonly string[];
  readonly ctaLabel: string;
  readonly featured?: boolean;
}

export const PRICING_PACKAGES: readonly PricingPackage[] = [
  {
    name: "Starter",
    description: "A focused, fully responsive site for a small business getting online.",
    price: "$1,900",
    cadence: "one-time",
    features: [
      "Up to 5 pages, responsive on all devices",
      "Custom UI design (not a template)",
      "Baseline SEO setup (titles, meta, sitemap)",
      "Contact form",
      "30 days of post-launch support",
    ],
    ctaLabel: "Get Started",
  },
  {
    name: "Growth",
    description:
      "For businesses that need more pages, a revamp, and SEO working together.",
    price: "$4,200",
    cadence: "one-time",
    features: [
      "Up to 12 pages or a full site revamp",
      "Full technical & on-page SEO package",
      "Site audit included (for revamps)",
      "CMS integration for self-editing",
      "90 days of post-launch support",
    ],
    ctaLabel: "Get Started",
    featured: true,
  },
  {
    name: "Enterprise",
    description: "Scalable builds and global hosting for growing or high-traffic sites.",
    price: "Custom",
    cadence: "scoped quote",
    features: [
      "Unlimited pages, modular architecture",
      "Scalable, future-proof codebase",
      "Global CDN hosting with monitoring",
      "CI-based deployment pipeline",
      "Ongoing support plan",
    ],
    ctaLabel: "Request a Quote",
  },
] as const;

export const COMPARISON_ROWS = [
  {
    feature: "Responsive design (mobile/tablet/desktop)",
    starter: "✓",
    growth: "✓",
    enterprise: "✓",
  },
  {
    feature: "Pages included",
    starter: "Up to 5",
    growth: "Up to 12",
    enterprise: "Unlimited",
  },
  {
    feature: "SEO setup",
    starter: "Baseline",
    growth: "Full",
    enterprise: "Full + ongoing",
  },
  {
    feature: "Site audit (for revamps)",
    starter: "—",
    growth: "✓",
    enterprise: "✓",
  },
  {
    feature: "CMS integration",
    starter: "—",
    growth: "✓",
    enterprise: "✓",
  },
  {
    feature: "Global CDN hosting",
    starter: "Optional add-on",
    growth: "Optional add-on",
    enterprise: "✓",
  },
  {
    feature: "Post-launch support",
    starter: "30 days",
    growth: "90 days",
    enterprise: "Ongoing plan",
  },
] as const;

export const PRICING_FAQS = [
  {
    question: "How long does a typical project take?",
    answer:
      "A Starter site usually takes 3–4 weeks. Growth packages run 5–7 weeks depending on scope. Enterprise timelines are set during scoping.",
  },
  {
    question: "What are the payment terms?",
    answer:
      "Typically 50% to begin, 50% at launch. Enterprise engagements can be split into milestone payments.",
  },
  {
    question: 'What does "hosting included" mean?',
    answer:
      "Enterprise plans include global CDN hosting, SSL, monitoring, and backups. Starter and Growth clients can add hosting at any time.",
  },
  {
    question: "Can I upgrade a package later?",
    answer:
      "Yes — most Growth clients started on Starter. We design with room to extend the site, not replace it.",
  },
] as const;
