# Vertexa Digital Agency — Migration Notes (`MIGRATION.md`)

This document tracks the migration of **Vertexa Digital Agency** from plain HTML5/CSS3/vanilla JavaScript to a modern **Next.js App Router + React + TypeScript + Tailwind CSS v4** application, deployable on the free Vercel Hobby plan.

---

## 1. Source Inventory (Legacy Site)

### Pages Found
- `index.html` — Homepage (Hero with device stage & typed heading/lead, industry strip, 5-service bento grid with GA4 pipeline visual, metrics, featured showcase slider, featured portfolio cards, Why Vertexa, 4-step process, expanding testimonials accordion, final CTA)
- `about.html` — Story, 4 core values (Q/T/P/R), interactive founder profile cards (Debjit Das & Upasana Roy with About/Experience/Contact tabs + 3D tilt), company milestone timeline (2021–2026), CTA
- `services.html` — Services hub with alternating visual blocks for all 5 services
- `services/website-development.html` — Service 01 detail (hero device stage, 8 features, 4-step process, stack flexibility + viewport proof cards, related work)
- `services/website-revamp-seo.html` — Service 02 detail (before/after comparison, rebuild + SEO checklists, audit stats, related work)
- `services/scalable-web-development.html` — Service 03 detail (8 features, architecture highlights, audience cards, related work)
- `services/hosting-solutions.html` — Service 04 detail (8 features, uptime stats, security checklist + visual, related work)
- `services/google-analytics-traffic-monitoring.html` — Service 05 detail (8 features, global reach stats, GA4 visual + steps, related work)
- `portfolio.html` — Filterable case study showcase (8 case studies + interactive Challenge / Solution / Result modal dialog)
- `pricing.html` — 3 pricing packages (Starter, Growth, Enterprise), responsive comparison table, custom quote form, FAQ accordion
- `contact.html` — Live-validated inquiry form, instant discovery call slot selector, email/location/social card
- `blog.html` — 3 blog post teaser cards
- `careers.html` — Small senior team message + `careers@vertexa.agency` contact CTA
- `privacy-policy.html` — Privacy policy content + cookie preference note
- `terms.html` — Terms of service content
- `404.html` & `pagenotfound.html` — Thin redirector + themed 404 page with 5-second countdown ring & cancel button

### Legacy Scripts, Styles & Assets Found
- `assets/css/style.css` (3,619 lines) — Design tokens, layout, components, dark/light themes, responsive rules, animations
- `assets/js/main.js` (1,244 lines) — Header/footer DOM injection, sticky nav, mega menu, mobile drawer, scroll reveal, device parallax, testimonials carousel, portfolio filter, profile card tabs & 3D tilt, FAQ accordion, live form validation, scroll-to-top, stat counters, theme toggle, case study modal, cookie banner, discovery slot selector, showcase slider, typewriter effect, service worker registration
- `assets/data/brand-assets.json` — Brand tokens reference
- `assets/images/logo.svg`, `hero-desktop-preview.svg`, `hero-tablet-preview.svg`, `hero-mobile-preview.svg`
- `assets/images/team/debjit-das.jpg` (609.2 KB), `assets/images/team/upasana-roy.jpg` (604.3 KB)
- `robots.txt`, `sitemap.xml`, `sw.js` (removed — Next.js handles `robots.ts`, `sitemap.ts`, and native `not-found.tsx` routing)

---

## 2. Route Mapping & Permanent Redirects

All legacy `.html` URLs are redirected via permanent HTTP 308 redirects in `next.config.ts` so existing links and search rankings are preserved.

| Legacy File | New Next.js Route | Redirect | Notes |
| :--- | :--- | :--- | :--- |
| `/index.html` | `/` | 308 permanent | Static prerendered |
| `/about.html` | `/about` | 308 permanent | Static prerendered |
| `/services.html` | `/services` | 308 permanent | Static prerendered |
| `/services/website-development.html` | `/services/website-development` | 308 permanent | Static + `Service` JSON-LD |
| `/services/website-revamp-seo.html` | `/services/website-revamp-seo` | 308 permanent | Static + `Service` JSON-LD |
| `/services/scalable-web-development.html` | `/services/scalable-web-development` | 308 permanent | Static + `Service` JSON-LD |
| `/services/hosting-solutions.html` | `/services/hosting-solutions` | 308 permanent | Static + `Service` JSON-LD |
| `/services/google-analytics-traffic-monitoring.html` | `/services/google-analytics-traffic-monitoring` | 308 permanent | Static + `Service` JSON-LD |
| `/portfolio.html` | `/portfolio` | 308 permanent | Static + interactive modal |
| `/pricing.html` | `/pricing` | 308 permanent | Static + `FAQPage` JSON-LD |
| `/contact.html` | `/contact` | 308 permanent | Static + `/api/contact` Zod validation |
| `/blog.html` | `/blog` | 308 permanent | Static prerendered |
| *(dead `#` links in `blog.html`)* | `/blog/[slug]` (3 articles) | New SSG routes | Added full readable articles + `Article` JSON-LD |
| `/careers.html` | `/careers` | 308 permanent | Static prerendered |
| `/privacy-policy.html` | `/privacy-policy` | 308 permanent | Static prerendered |
| `/terms.html` | `/terms` | 308 permanent | Static prerendered |
| `/404.html`, `/pagenotfound.html` | `src/app/not-found.tsx` | 307 to `/404` | Native Next.js 404 with countdown |
| `/sw.js` | Removed | — | Unnecessary with Next.js App Router 404 handling |
| `/robots.txt` | `src/app/robots.ts` | Generated | Automatically blocks preview deployments |
| `/sitemap.xml` | `src/app/sitemap.ts` | Generated | Uses `NEXT_PUBLIC_SITE_URL` |

---

## 3. SEO, Accessibility & Architecture Improvements

1. **Single `<h1>` per page (`about.html` fix)**: The legacy founder profile cards used `<h1>` for each founder's name, resulting in 3 `<h1>` tags on `/about`. Converted founder names to `<h3>` and roles to `<p>` for proper document outline.
2. **Eliminated dead `#` links**:
   - The 3 blog teaser cards in `blog.html` previously linked to `#`. They now route to statically generated `/blog/[slug]` article pages with `Article` JSON-LD structured data.
   - Placeholder social links (`href="#"`) now read from `NEXT_PUBLIC_SOCIAL_*` environment variables and fall back cleanly to `/contact` or `/about` instead of jumping to the top of the page.
3. **WCAG 2.1 AA contrast fixes**:
   - Darkened light-mode accent text token `--teal-dark` from `#23907F` (~3.9:1 on white) to `#176B5E` (>5.5:1 on white and off-white).
   - Brightened dark-mode muted text from `#6a7a8a` / `#4a5568` to `#9EB0C7` (>6.1:1 on `#1A2332`).
   - Verified touch targets ≥ 44px on mobile for buttons, icon toggles, drawer items, slots, and filters.
4. **Improved initial paint & LCP for `TypedText`**: Full hero headline and lead copy now render visibly on first paint instead of clearing to empty text at `t=0`, then gently cycle after a 5-second pause (respecting `prefers-reduced-motion`).
5. **Media migration & compression**:
   - Founder portraits moved from `assets/images/team/*.jpg` to `public/media/images/team/*.webp` and resized to 640×640 WebP: `debjit-das` **609.2 KB → 23.8 KB (−96.1%)**, `upasana-roy` **604.3 KB → 24.5 KB (−95.9%)**.
   - **External Unsplash assets note**: `images.unsplash.com` is blocked by corporate network policy in the build environment. Rather than leaving broken external URLs or weakening CSP, 23 cohesive, brand-consistent local WebP visuals (total **254.7 KB**) were generated inside `public/media/images/` and registered in `src/lib/media.ts`. You can swap any image file in `public/media/images/` without changing component code.
6. **Zero legacy JavaScript**: All behaviors converted to typed React 19 components/hooks with `strict: true` and `noUncheckedIndexedAccess: true`. No `.js` files remain in the repository.
7. **Self-hosted fonts & Lucide icons**: Fonts (`Sora`, `Inter`, `Jost`, `DM Sans`) are bundled via `next/font/google` (no runtime Google Fonts network calls). Inline raw SVGs replaced with `lucide-react` icons.
8. **Brand SVG logo variants & icons**: Added `logo-light.svg`, `logo-dark.svg`, `icon-mark.svg`, `src/app/icon.svg`, `src/app/apple-icon.png` (180×180), `icon-192.png`, `icon-512.png`, and static `src/app/opengraph-image.png` (1200×630).
9. **320px to 61440px (64K) scaling**: Converted layout widths and spacing from `px` to `rem`. Added `html { font-size: max(16px, calc(100vw / 120)); }` above `1920px` so typography, spacing, icons, and containers scale identically at 2K, 4K, 8K, 16K, 32K, and 64K.
10. **Form validation & serverless handler**: Converted contact and quote forms to Zod-validated React components posting to `NEXT_PUBLIC_FORM_ENDPOINT` or the built-in Next.js route handler `/api/contact` (which validates with Zod, filters honeypot spam, and optionally forwards to `CONTACT_FORM_WEBHOOK_URL`).
11. **Updated copy references**: Updated `services/scalable-web-development` feature copy slightly to reflect the migrated modular TypeScript / static-first architecture rather than vanilla HTML/JS partials.
12. **Preview deployment safety**: `VERCEL_ENV === "preview"` automatically adds `X-Robots-Tag: noindex, nofollow`, robots meta `noindex`, and `Disallow: /` in `robots.ts`.
