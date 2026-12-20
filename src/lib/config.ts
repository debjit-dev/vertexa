function normalizeUrl(raw: string | undefined): string {
  if (!raw) return "";
  return raw.trim().replace(/\/+$/, "");
}

function resolveSiteUrl(): string {
  const configured = normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL);
  if (configured) return configured;

  const vercelProd = normalizeUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL);
  if (vercelProd) {
    return vercelProd.startsWith("http") ? vercelProd : `https://${vercelProd}`;
  }

  const vercelUrl = normalizeUrl(process.env.VERCEL_URL);
  if (vercelUrl) {
    return vercelUrl.startsWith("http") ? vercelUrl : `https://${vercelUrl}`;
  }

  return "https://www.vertexa.agency";
}

export const SITE_CONFIG = {
  name: "Vertexa Digital Agency",
  shortName: "Vertexa",
  tagline: "Building Digital Experiences That Scale.",
  heroHeadline: "Websites Built to Perform — On Every Screen, Everywhere.",
  description:
    "Vertexa Digital Agency designs, builds, revamps, and hosts websites that render perfectly on desktop, tablet, and mobile — and are built to grow with your business.",
  url: resolveSiteUrl(),
  email: "hello@vertexa.agency",
  careersEmail: "careers@vertexa.agency",
  phone: "+91 33 4000 1122",
  address: {
    street: "Salt Lake Sector V",
    locality: "Kolkata",
    region: "West Bengal",
    postalCode: "700091",
    country: "IN",
    formatted: "Salt Lake Sector V, Kolkata, West Bengal 700091, India",
  },
  isPreview: process.env.VERCEL_ENV === "preview",
  formEndpoint: normalizeUrl(process.env.NEXT_PUBLIC_FORM_ENDPOINT) || "/api/contact",
  social: {
    linkedin: normalizeUrl(process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN),
    x: normalizeUrl(process.env.NEXT_PUBLIC_SOCIAL_X),
    instagram: normalizeUrl(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM),
    facebook: normalizeUrl(process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK),
  },
  foundedYear: 2021,
} as const;
