export interface MediaAsset {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}

export const MEDIA = {
  brand: {
    logoOriginal: {
      src: "/media/icons/logo.svg",
      width: 240,
      height: 60,
      alt: "Vertexa Digital Agency logo",
    },
    logoLight: {
      src: "/media/icons/logo-light.svg",
      width: 240,
      height: 56,
      alt: "Vertexa Digital Agency",
    },
    logoDark: {
      src: "/media/icons/logo-dark.svg",
      width: 240,
      height: 56,
      alt: "Vertexa Digital Agency",
    },
    iconMark: {
      src: "/media/icons/icon-mark.svg",
      width: 64,
      height: 64,
      alt: "Vertexa icon mark",
    },
  },
  hero: {
    desktop: {
      src: "/media/images/hero/desktop-preview.webp",
      width: 1200,
      height: 750,
      alt: "Vertexa responsive desktop web platform preview",
    },
    tablet: {
      src: "/media/images/hero/tablet-preview.webp",
      width: 800,
      height: 1067,
      alt: "Vertexa responsive tablet web platform preview",
    },
    mobile: {
      src: "/media/images/hero/mobile-preview.webp",
      width: 600,
      height: 1050,
      alt: "Vertexa responsive mobile interface preview",
    },
    desktopWireframe: {
      src: "/media/images/hero/hero-desktop-preview.svg",
      width: 1200,
      height: 750,
      alt: "Vertexa desktop wireframe layout preview",
    },
    tabletWireframe: {
      src: "/media/images/hero/hero-tablet-preview.svg",
      width: 800,
      height: 1067,
      alt: "Vertexa tablet wireframe layout preview",
    },
    mobileWireframe: {
      src: "/media/images/hero/hero-mobile-preview.svg",
      width: 600,
      height: 1160,
      alt: "Vertexa mobile wireframe layout preview",
    },
  },
  team: {
    debjitDas: {
      src: "/media/images/team/debjit-das.webp",
      width: 640,
      height: 640,
      alt: "Portrait of Debjit Das, Co-Founder and Technical Director at Vertexa",
    },
    upasanaRoy: {
      src: "/media/images/team/upasana-roy.webp",
      width: 640,
      height: 640,
      alt: "Portrait of Upasana Roy, Co-Founder and Creative Director at Vertexa",
    },
  },
  services: {
    websiteDevelopment: {
      src: "/media/images/services/website-dev.webp",
      width: 1200,
      height: 900,
      alt: "Software engineering workstation building a modern responsive website",
    },
    revampSeo: {
      src: "/media/images/services/revamp-seo.webp",
      width: 1200,
      height: 900,
      alt: "SEO analytics dashboard and website performance optimization review",
    },
    scalableDevelopment: {
      src: "/media/images/services/scalable-dev.webp",
      width: 1200,
      height: 900,
      alt: "Software engineers architecting scalable modular web applications",
    },
    hostingSolutions: {
      src: "/media/images/services/hosting-cdn.webp",
      width: 1200,
      height: 900,
      alt: "High-speed global edge CDN hosting and server infrastructure",
    },
    hostingSecurity: {
      src: "/media/images/services/hosting-security.webp",
      width: 1200,
      height: 675,
      alt: "Enterprise cloud server security and 24/7 uptime monitoring",
    },
    analyticsGa4: {
      src: "/media/images/services/analytics-ga4.webp",
      width: 1200,
      height: 675,
      alt: "Analytics dashboard displaying worldwide website traffic by region and page",
    },
    proofMobile: {
      src: "/media/images/services/proof-mobile.webp",
      width: 600,
      height: 1067,
      alt: "Mobile device viewport verification at 375px",
    },
    proofTablet: {
      src: "/media/images/services/proof-tablet.webp",
      width: 800,
      height: 1067,
      alt: "Tablet device viewport verification at 768px",
    },
    proofDesktop: {
      src: "/media/images/services/proof-desktop.webp",
      width: 1000,
      height: 750,
      alt: "Desktop workstation viewport verification at 1440px",
    },
  },
  portfolio: {
    northbridge: {
      src: "/media/images/portfolio/northbridge.webp",
      width: 1200,
      height: 750,
      alt: "Northbridge Furnishings showroom and modern e-commerce catalog",
    },
    calderVale: {
      src: "/media/images/portfolio/calder-vale.webp",
      width: 1200,
      height: 750,
      alt: "Calder & Vale Law partner office and modern litigation firm",
    },
    portside: {
      src: "/media/images/portfolio/portside.webp",
      width: 1200,
      height: 750,
      alt: "Portside Analytics high-growth SaaS platform metrics team",
    },
    harlowDental: {
      src: "/media/images/portfolio/harlow-dental.webp",
      width: 1200,
      height: 750,
      alt: "Harlow Dental Group modern dental clinic interior",
    },
    almeidaStudio: {
      src: "/media/images/portfolio/almeida-studio.webp",
      width: 1200,
      height: 750,
      alt: "Almeida Studio architectural interior design portfolio project",
    },
    ferroCo: {
      src: "/media/images/portfolio/ferro-co.webp",
      width: 1200,
      height: 750,
      alt: "Ferro & Co. B2B logistics freight network warehouse",
    },
    meridianTravel: {
      src: "/media/images/portfolio/meridian-travel.webp",
      width: 1200,
      height: 750,
      alt: "Meridian Travel Co. luxury hospitality resort destination",
    },
    sableFinch: {
      src: "/media/images/portfolio/sable-finch.webp",
      width: 1200,
      height: 750,
      alt: "Sable & Finch specialty coffee shop interior",
    },
  },
  blog: {
    responsiveDesign: {
      src: "/media/images/blog/responsive-design.webp",
      width: 800,
      height: 450,
      alt: "Responsive web design layouts across modern devices",
    },
    seoBasics: {
      src: "/media/images/blog/seo-basics.webp",
      width: 800,
      height: 450,
      alt: "Technical SEO analytics and search visibility planning",
    },
    webPerformance: {
      src: "/media/images/blog/web-performance.webp",
      width: 800,
      height: 450,
      alt: "Clean code and web performance optimization on developer screen",
    },
  },
} as const satisfies Record<string, Record<string, MediaAsset>>;
