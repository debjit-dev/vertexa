# Vertexa Digital Agency — Next.js Website

> **"Websites Built to Perform — On Every Screen, Everywhere."**

Modern, frontend-only **Next.js (App Router) + React + TypeScript + Tailwind CSS v4** migration of the Vertexa Digital Agency website. Built for static-first speed, WCAG 2.1 AA accessibility, technical SEO, responsive scaling from **320px phones up to 61440px (64K) displays**, and zero-cost deployment on the **Vercel Hobby** plan.

See [`MIGRATION.md`](MIGRATION.md) for the complete legacy-to-Next.js page map, permanent 308 redirects, media compression metrics, and accessibility/SEO upgrades.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack, static-first generation)
- **UI**: React 19 & strict TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`)
- **Styling**: Tailwind CSS v4 + CSS custom property design tokens (`src/styles/tokens.css`, `src/app/globals.css`)
- **Icons**: Lucide React (`lucide-react`)
- **Fonts**: Self-hosted via `next/font/google` (`Sora`, `Inter`, `Jost`, `DM Sans`)
- **Validation**: Zod (`zod`) with live per-field feedback & honeypot anti-spam
- **Tooling**: ESLint (`eslint-config-next`), Prettier, Sharp (build/asset optimization)

> **Version note**: `typescript` is pinned to `6.0.3` (instead of `7.x`) to satisfy `eslint-config-next@16.5.3`'s peer range (`>=4.8.4 <6.1.0`). Zero plain `.js` source files exist in the project.

---

## Project Structure

```text
vertexa/
├── .env.example              # Environment variable template
├── .gitignore
├── .prettierrc.json          # Formatting rules
├── eslint.config.mjs         # ESLint flat config (Next Core Web Vitals + TS)
├── next.config.ts            # Security headers (CSP, etc.), image config, 308 redirects
├── package.json              # Scripts & Node engine requirement
├── postcss.config.mjs        # Tailwind v4 PostCSS plugin
├── tsconfig.json             # Strict TypeScript config
├── MIGRATION.md              # Full migration log & redirect table
├── public/
│   └── media/
│       ├── images/           # Compressed WebP assets (hero, services, portfolio, blog, team)
│       ├── icons/            # Brand SVGs (logo-light, logo-dark, icon-mark) & PNG icons
│       ├── videos/           # Reserved for short compressed clips (keep large videos external)
│       ├── documents/        # Reserved for downloadable PDFs/docs
│       └── other/            # Reserved for miscellaneous static assets
└── src/
    ├── app/                  # App Router pages, layout, metadata, API route, error/404/loading
    ├── components/
    │   ├── layout/           # SiteHeader, SiteFooter, ThemeToggle, CookieBanner, ScrollToTop, Logo
    │   ├── sections/         # DeviceStage, ShowcaseSlider, PortfolioGrid, FounderCard, Forms, etc.
    │   └── ui/               # Reveal, AnimatedCounter, TypedText, Breadcrumb, JsonLd, CtaBand, etc.
    ├── data/                 # All editable typed website copy
    ├── lib/                  # config.ts, media.ts, seo.ts, schemas.ts, utils.ts
    └── styles/
        └── tokens.css        # Light & dark theme CSS custom properties
```

---

## Local Setup & Scripts

Requires **Node.js `>=20.9.0`** and **npm `>=10.0.0`**.

```bash
npm ci           # Clean install matching Vercel builds
npm run dev      # Start local dev server at http://localhost:3000
npm run typecheck # Run strict TypeScript check (tsc --noEmit)
npm run lint     # Run ESLint
npm run format   # Format src/**/*.{ts,tsx,css} with Prettier
npm run build    # Create optimized production build
npm run start    # Serve production build locally at http://localhost:3000
```

---

## Environment Variables

Copy `.env.example` to `.env.local` for local overrides. Never commit `.env` or secrets. Only public client-safe variables use the `NEXT_PUBLIC_` prefix.

| Variable | Scope | Purpose |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical site URL (e.g. `https://www.vertexa.agency`), no trailing slash. Powers `metadataBase`, canonicals, Open Graph URLs, `sitemap.xml`, and `robots.txt`. If unset, falls back automatically to `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`. |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Public | Optional external form service endpoint (Formspree, Getform, Web3Forms). When unset, forms POST to `/api/contact`. |
| `CONTACT_FORM_WEBHOOK_URL` | Server-only | Optional private webhook URL called by `/api/contact` (never prefixed with `NEXT_PUBLIC_`). |
| `NEXT_PUBLIC_SOCIAL_LINKEDIN` | Public | Optional LinkedIn URL for header/footer/founder links. |
| `NEXT_PUBLIC_SOCIAL_X` | Public | Optional X (Twitter) URL. |
| `NEXT_PUBLIC_SOCIAL_INSTAGRAM` | Public | Optional Instagram URL. |
| `NEXT_PUBLIC_SOCIAL_FACEBOOK` | Public | Optional Facebook URL. |

### Connecting Contact & Quote Forms

1. **Option A — Built-in Serverless Route (Recommended)**: Set `CONTACT_FORM_WEBHOOK_URL` in Vercel **Project Settings → Environment Variables** to a Formspree, Zapier, Make, or Slack webhook URL. `/api/contact` validates payloads with Zod, silently filters honeypot bots, and forwards JSON server-side.
2. **Option B — Direct External Form Endpoint**: Set `NEXT_PUBLIC_FORM_ENDPOINT` to a CORS-enabled static form service URL (e.g. `https://formspree.io/f/your-id`).

---

## Editing Content & Adding Media

- **Copy & structured content**: Edit the typed files under `src/data/` (`home.ts`, `about.ts`, `services.ts`, `case-studies.ts`, `pricing.ts`, `blog.ts`, `navigation.ts`, `site.ts`, `legal.ts`).
- **Adding or replacing images**:
  1. Place compressed WebP/AVIF/SVG assets inside the appropriate folder under `public/media/`.
  2. Register or update the asset entry (`src`, `width`, `height`, `alt`) in `src/lib/media.ts`.
  3. Reference it via `MEDIA.<group>.<key>` with `<Image />` from `next/image`.
- **Large videos**: Avoid committing large video files directly into Git so repository clones and Vercel deployments stay small and fast. Use short compressed clips or a free external video host.

---

## Free Vercel Hobby Plan Limits Relied On

Limits checked against Vercel's Hobby plan documentation (subject to change; always verify at [vercel.com/docs/limits](https://vercel.com/docs/limits)):

| Resource | Hobby Limit | How This Project Stays Within It |
| :--- | :--- | :--- |
| **Fast Data Transfer (Bandwidth)** | 100 GB / month | Total `public/media` is **341.7 KB**; CSS bundle is **83.1 KB** uncompressed (~14 KB gzipped). |
| **Fast Origin Transfer** | 10 GB / month | 27/27 routes are statically generated (`○ Static` / `● SSG`) and served from edge cache. |
| **CDN Requests** | 1,000,000 / month | Minimal self-hosted assets and static HTML. |
| **Image Transformations** | 5,000 / month | Pre-compressed local WebP images + tightened `deviceSizes` / `qualities` in `next.config.ts`. |
| **Image Cache Reads / Writes** | 300,000 / 100,000 / month | Shared local assets with explicit `sizes` attributes. |
| **Serverless Function Invocations** | 1,000,000 / month | Only `/api/contact` uses a serverless function (on form submit). |
| **Active CPU / Duration** | 4 CPU-hrs/mo, 300s max | Lightweight Zod validation handler (<50ms typical). |
| **Build Time** | 45 min max (1 concurrent) | Production build compiles in **~3s** and prerenders all 27 routes in **~1.3s**. |
| **Deployments** | 100 / day | Standard Git-based deployments. |

> **Commercial-use notice**: Vercel's free **Hobby** plan is intended for **personal, non-commercial use**. If deploying Vertexa commercially for a business/agency, please review Vercel's current terms and Pro plan pricing before launching.

---

## Deploy to Vercel (Step by Step)

1. **Push to GitHub**: Commit your changes and push the repository to GitHub (e.g. `main` branch).
2. **Import in Vercel**: Log in to [vercel.com](https://vercel.com), click **Add New → Project**, and select your GitHub repository.
3. **Confirm Framework Preset**: Vercel auto-detects **Next.js**. Keep the default Build Command (`next build`), Output Directory (default), and Install Command (`npm ci` / default).
4. **Add Environment Variables**: Open **Environment Variables** and add:
   - `NEXT_PUBLIC_SITE_URL` — Leave blank on first deploy to automatically use `*.vercel.app`, or set to `https://www.vertexa.agency` once your custom domain is live.
   - `CONTACT_FORM_WEBHOOK_URL` *(or `NEXT_PUBLIC_FORM_ENDPOINT`)* to activate live form delivery.
   - Optional `NEXT_PUBLIC_SOCIAL_*` profile URLs.
5. **Deploy**: Click **Deploy**. Preview deployments automatically receive `X-Robots-Tag: noindex, nofollow`, robots meta `noindex`, and `Disallow: /` in `/robots.txt`.
6. **Attach a Custom Domain**: Go to **Project Settings → Domains**, add your domain (e.g. `www.vertexa.agency`), configure the DNS records shown by Vercel, update `NEXT_PUBLIC_SITE_URL`, and trigger a redeploy.
7. **Verify**: Check `/`, `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/services/website-development.html` (308 redirect → `/services/website-development`), dark/light mode toggle, and submitting a test inquiry on `/contact`.

---

## Verification Summary

- **TypeScript / Lint / Build**: `tsc --noEmit`, `eslint`, and `next build` all pass with **0 errors and 0 warnings**.
- **Routes & Redirects**: All 24 app/SEO routes return `200 OK`; all 15 legacy `.html` URLs return `308` permanent redirects; unknown routes serve the custom `404` page.
- **Security Headers**: `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and `X-Frame-Options` verified; `X-Powered-By` disabled.
- **Responsive & Theme Matrix**: **396/396 checks passed** in headless Chrome — all **18 HTML pages** × **11 widths** (`320, 375, 768, 1280, 1920, 2560, 3840, 7680, 15360, 30720, 61440`) × **light & dark modes** with zero horizontal overflow, zero broken images, zero missing `alt` attributes, and zero console errors.
- **Proportional Root Scaling**: Verified `html { font-size }`: `16px` (`1280px` & `1920px`), `21.33px` (`2560px`), `32px` (`3840px`), `64px` (`7680px`), `128px` (`15360px`), `256px` (`30720px`), `512px` (`61440px`).
- **Core Web Vitals (local production build)**: TTFB **9ms**, FCP **440ms**, LCP **440ms**, CLS **0.0000**.
- **Lighthouse CLI note**: Because the local environment's corporate proxy blocks unauthenticated `npx` package downloads, the standalone Lighthouse CLI could not be downloaded here; run `npx lighthouse http://localhost:3000 --view` locally or via Chrome DevTools → Lighthouse on the deployed Vercel URL to record final category scores (targets: 95+ across Performance, Accessibility, Best Practices, and SEO).

---

## Leadership

- **Debjit Das** — Co-Founder & Technical Director
- **Upasana Roy** — Co-Founder & Creative Director
- Headquarters: Salt Lake Sector V, Kolkata, West Bengal 700091, India
