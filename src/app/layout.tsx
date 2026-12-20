import type { Metadata, Viewport } from "next";
import { DM_Sans, Inter, Jost, Sora } from "next/font/google";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CaseStudyProvider } from "@/components/sections/CaseStudyContext";
import { JsonLd } from "@/components/ui/JsonLd";
import { SITE_CONFIG } from "@/lib/config";
import { getOrganizationSchema, getWebSiteSchema } from "@/lib/seo";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jost",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "Vertexa Digital Agency | Web Design, Development & SEO",
    template: "%s | Vertexa",
  },
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.name,
  authors: [{ name: "Debjit Das" }, { name: "Upasana Roy" }],
  openGraph: {
    title: SITE_CONFIG.name,
    description: "Websites built to perform — on every screen, everywhere.",
    type: "website",
    siteName: SITE_CONFIG.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.name,
    description: "Websites built to perform — on every screen, everywhere.",
  },
  robots: SITE_CONFIG.isPreview
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0B1F3A" },
    { media: "(prefers-color-scheme: dark)", color: "#0F1117" },
  ],
};

// Tiny synchronous script to prevent flash of wrong theme before hydration.
const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem("vx-theme");var t=s==="dark"||s==="light"?s:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.setAttribute("data-theme",t);}catch(e){document.documentElement.setAttribute("data-theme","light");}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sora.variable} ${inter.variable} ${jost.variable} ${dmSans.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <JsonLd data={getOrganizationSchema()} />
        <JsonLd data={getWebSiteSchema()} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <CaseStudyProvider>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <ScrollToTop />
          <CookieBanner />
        </CaseStudyProvider>
      </body>
    </html>
  );
}
