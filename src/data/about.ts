import { MEDIA, type MediaAsset } from "@/lib/media";
import { SITE_CONFIG } from "@/lib/config";

export const CORE_VALUES = [
  {
    letter: "Q",
    title: "Quality",
    description:
      "Every page is tested on real breakpoints before it ships, not just eyeballed at one screen size.",
  },
  {
    letter: "T",
    title: "Transparency",
    description: "Clear scopes, plain-language updates, and no surprise line items.",
  },
  {
    letter: "P",
    title: "Performance",
    description: "Speed and SEO are requirements, not add-ons we get to if there's time.",
  },
  {
    letter: "R",
    title: "Partnership",
    description:
      "We stay on after launch — hosting, monitoring, and helping the site grow.",
  },
] as const;

export interface FounderExperienceItem {
  readonly year: string;
  readonly title: string;
  readonly highlight?: string;
  readonly description: string;
}

export interface FounderProfile {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly about: string;
  readonly image: MediaAsset;
  readonly experience: readonly FounderExperienceItem[];
  readonly address: string;
  readonly phone: string;
  readonly email: string;
}

export const FOUNDERS: readonly FounderProfile[] = [
  {
    id: "debjit",
    name: "Debjit Das",
    role: "Co-Founder & Technical Director",
    about:
      "Leads technical strategy, full-stack site engineering, scalable edge infrastructure, Core Web Vitals optimization, and responsive architecture across every project.",
    image: MEDIA.team.debjitDas,
    experience: [
      {
        year: "2021",
        title: "Co-Founded",
        highlight: "Vertexa Digital Agency",
        description:
          "Started Vertexa in Salt Lake Sector V, Kolkata, to close the gap between design files, code, and hosting.",
      },
      {
        year: "2022",
        title: "Built the responsive-first QA protocol",
        description:
          "Mandated every layout be verified on real phones, tablets, and desktops before delivery.",
      },
      {
        year: "2024",
        title: "Shipped managed edge CDN & hosting",
        description:
          "Engineered global CDN routing, auto-renewing SSL, and 24/7 uptime monitoring for every client site.",
      },
      {
        year: "2026",
        title: "Technical Director,",
        highlight: "Vertexa",
        description:
          "Leading architecture for 50+ high-performing sites with sub-second load times.",
      },
    ],
    address: SITE_CONFIG.address.formatted,
    phone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
  },
  {
    id: "upasana",
    name: "Upasana Roy",
    role: "Co-Founder & Creative Director",
    about:
      "Directs brand visual identity, comprehensive UI/UX design systems, user journey strategy, responsive layout aesthetics, and high-conversion design.",
    image: MEDIA.team.upasanaRoy,
    experience: [
      {
        year: "2021",
        title: "Co-Founded",
        highlight: "Vertexa Digital Agency",
        description:
          "Started Vertexa in Salt Lake Sector V, Kolkata, to bring senior-level design to every client, not just the big ones.",
      },
      {
        year: "2022",
        title: "Established the design system & UX process",
        description:
          "Built the component library and user-journey research process behind every Vertexa build.",
      },
      {
        year: "2024",
        title: "Led the brand refresh",
        description:
          "Directed the visual identity update that shipped alongside the new hosting platform launch.",
      },
      {
        year: "2026",
        title: "Creative Director,",
        highlight: "Vertexa",
        description:
          "Directing UI/UX across 10+ industries with proven, high-conversion outcomes.",
      },
    ],
    address: SITE_CONFIG.address.formatted,
    phone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
  },
] as const;

export const COMPANY_MILESTONES = [
  {
    yearLabel: "2021 • Founding",
    title: "Started with zero handoffs",
    description:
      "Vertexa was founded in Salt Lake Sector V, Kolkata, by owners Debjit Das & Upasana Roy — software engineers and designers tired of watching client projects break between design files, code, and hosting servers.",
  },
  {
    yearLabel: "2022 • Quality Standard",
    title: "100% Responsive-first protocol",
    description:
      'Mandated that every layout must be designed and verified on physical phones, tablets, and desktops before delivery — eliminating the dreaded "looks good only on desktop" trap.',
  },
  {
    yearLabel: "2024 • Global Infrastructure",
    title: "Managed edge CDN & hosting launch",
    description:
      "Introduced our integrated hosting service with global CDN routing, auto-renewing SSL certificates, and 24/7 synthetic uptime monitoring so clients never worry about server maintenance.",
  },
  {
    yearLabel: "2026 • Today & Beyond",
    title: "50+ High-performing sites shipped",
    description:
      "Serving businesses across 10+ industries with proven SEO visibility gains, sub-second load times, and rock-solid 99.9% uptime.",
  },
] as const;
