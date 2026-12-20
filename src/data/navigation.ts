export type ServiceIconKey = "monitor" | "trending-up" | "layers" | "cloud" | "globe";

export interface MegaNavItem {
  readonly title: string;
  readonly description: string;
  readonly href: string;
  readonly icon: ServiceIconKey;
}

export interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly key: string;
  readonly mega?: readonly MegaNavItem[];
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/", key: "home" },
  { label: "About", href: "/about", key: "about" },
  {
    label: "Services",
    href: "/services",
    key: "services",
    mega: [
      {
        title: "Website Development",
        description: "Custom sites built for every screen.",
        href: "/services/website-development",
        icon: "monitor",
      },
      {
        title: "Website Revamp & SEO",
        description: "Modernize your site. Get found on Google.",
        href: "/services/website-revamp-seo",
        icon: "trending-up",
      },
      {
        title: "Scalable Web Development",
        description: "Built to grow with your business.",
        href: "/services/scalable-web-development",
        icon: "layers",
      },
      {
        title: "Hosting Solutions",
        description: "Fast, secure, available worldwide.",
        href: "/services/hosting-solutions",
        icon: "cloud",
      },
      {
        title: "Google Analytics & Traffic Monitoring",
        description: "See who visits, from where, in real time.",
        href: "/services/google-analytics-traffic-monitoring",
        icon: "globe",
      },
    ],
  },
  { label: "Portfolio", href: "/portfolio", key: "portfolio" },
  { label: "Pricing", href: "/pricing", key: "pricing" },
  { label: "Contact", href: "/contact", key: "contact" },
] as const;
