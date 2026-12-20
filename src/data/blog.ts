import { MEDIA, type MediaAsset } from "@/lib/media";

export interface BlogPost {
  readonly number: string;
  readonly slug: string;
  readonly title: string;
  readonly excerpt: string;
  readonly publishedAt: string;
  readonly readTime: string;
  readonly author: string;
  readonly category: string;
  readonly image: MediaAsset;
  readonly sections: ReadonlyArray<{
    readonly heading: string;
    readonly paragraphs: readonly string[];
  }>;
}

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    number: "01",
    slug: "responsive-means-more-than-resizing",
    title: 'Why "responsive" means more than resizing',
    excerpt:
      "A layout that just shrinks isn't the same as one designed for touch, thumb reach, and mobile attention spans.",
    publishedAt: "2026-08-18",
    readTime: "4 min read",
    author: "Upasana Roy",
    category: "Responsive Design",
    image: MEDIA.blog.responsiveDesign,
    sections: [
      {
        heading: "Shrinking a desktop grid is not mobile design",
        paragraphs: [
          "Too many websites treat mobile as a narrow screenshot of the desktop homepage. Columns stack, font sizes drop, and users end up pinching, scrolling endlessly, or missing the primary call to action.",
          "True responsive design adapts layout hierarchy, touch targets (at least 44px on mobile), navigation patterns, and media framing so every breakpoint feels deliberate.",
        ],
      },
      {
        heading: "Fluid typography and resilient spacing",
        paragraphs: [
          "Using CSS clamp() for fluid type and rem-based layout spacing eliminates awkward jumps between device widths. Combined with proportional root scaling above 1920px, the same design remains sharp from 320px phones all the way to ultra-wide displays.",
        ],
      },
      {
        heading: "How we verify every build",
        paragraphs: [
          "At Vertexa, we verify layouts across real device widths — phone, tablet, laptop, desktop, and ultra-wide — checking overflow, contrast, keyboard focus, and readability before a single page goes live.",
        ],
      },
    ],
  },
  {
    number: "02",
    slug: "seo-basics-most-sites-still-skip",
    title: "The SEO basics most sites still skip",
    excerpt:
      "Alt text, sitemap.xml, and canonical tags sound boring — they're also most of the win.",
    publishedAt: "2026-08-29",
    readTime: "5 min read",
    author: "Debjit Das",
    category: "Technical SEO",
    image: MEDIA.blog.seoBasics,
    sections: [
      {
        heading: "Start with clean semantics before chasing keywords",
        paragraphs: [
          "Search engines read structure first. Having exactly one clear h1 per page, logical h2–h3 nesting, semantic landmarks (header, nav, main, footer), and descriptive link text gives crawlers unambiguous context without keyword stuffing.",
        ],
      },
      {
        heading: "Metadata, canonicals, and structured data",
        paragraphs: [
          "Every indexable page deserves a unique title, concise meta description, canonical URL, and Open Graph tags. Adding JSON-LD structured data for Organization, WebSite, BreadcrumbList, Service, FAQPage, and Article helps search engines display richer snippets.",
        ],
      },
      {
        heading: "Don't forget preview protection",
        paragraphs: [
          "Staging and preview deployments can accidentally compete with production pages in search results. Blocking preview environments with noindex headers and robots rules keeps your canonical domain clean.",
        ],
      },
    ],
  },
  {
    number: "03",
    slug: "what-actually-slows-a-website-down",
    title: "What actually slows a website down",
    excerpt:
      "It's rarely the framework. It's usually unoptimized images and render-blocking scripts.",
    publishedAt: "2026-09-05",
    readTime: "4 min read",
    author: "Debjit Das",
    category: "Web Performance",
    image: MEDIA.blog.webPerformance,
    sections: [
      {
        heading: "Images are almost always the heaviest asset",
        paragraphs: [
          "Shipping multi-megabyte raw JPEGs to a 375px phone screen wastes bandwidth and stalls Largest Contentful Paint (LCP). Converting photos to compressed AVIF or WebP, sizing them properly, and setting explicit dimensions fixes both speed and Cumulative Layout Shift (CLS).",
        ],
      },
      {
        heading: "Avoid unnecessary client-side JavaScript",
        paragraphs: [
          "In modern React and Next.js applications, keeping static content as Server Components means browsers download far less JavaScript. Only interactive elements — menus, sliders, modals, forms, and theme toggles — should run client-side.",
        ],
      },
      {
        heading: "Self-host fonts and respect motion preferences",
        paragraphs: [
          "Self-hosting fonts with next/font removes extra DNS lookups and prevents layout shift from late font swaps. Paired with static edge caching, pages load in under a second worldwide.",
        ],
      },
    ],
  },
] as const;

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
