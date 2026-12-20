import type { NextConfig } from "next";

const isPreview = process.env.VERCEL_ENV === "preview";

const cspDirectives = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https:",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self' https:",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: cspDirectives,
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  ...(isPreview
    ? [
        {
          key: "X-Robots-Tag",
          value: "noindex, nofollow",
        },
      ]
    : []),
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [320, 420, 640, 768, 1024, 1280, 1536, 1920, 2560],
    imageSizes: [64, 128, 256, 384, 512, 640],
    qualities: [75, 82],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/services.html", destination: "/services", permanent: true },
      {
        source: "/services/website-development.html",
        destination: "/services/website-development",
        permanent: true,
      },
      {
        source: "/services/website-revamp-seo.html",
        destination: "/services/website-revamp-seo",
        permanent: true,
      },
      {
        source: "/services/scalable-web-development.html",
        destination: "/services/scalable-web-development",
        permanent: true,
      },
      {
        source: "/services/hosting-solutions.html",
        destination: "/services/hosting-solutions",
        permanent: true,
      },
      {
        source: "/services/google-analytics-traffic-monitoring.html",
        destination: "/services/google-analytics-traffic-monitoring",
        permanent: true,
      },
      { source: "/portfolio.html", destination: "/portfolio", permanent: true },
      { source: "/pricing.html", destination: "/pricing", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/blog.html", destination: "/blog", permanent: true },
      { source: "/careers.html", destination: "/careers", permanent: true },
      {
        source: "/privacy-policy.html",
        destination: "/privacy-policy",
        permanent: true,
      },
      { source: "/terms.html", destination: "/terms", permanent: true },
      { source: "/pagenotfound.html", destination: "/404", permanent: false },
      { source: "/404.html", destination: "/404", permanent: false },
    ];
  },
};

export default nextConfig;
