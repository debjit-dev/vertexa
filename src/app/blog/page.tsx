import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { BLOG_POSTS } from "@/data/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description:
    "Notes on responsive design, SEO, and web performance from the Vertexa team.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        eyebrow="Insights"
        title="Notes on building better websites"
        lead="Short, practical write-ups on responsive design, SEO, and performance — no fluff."
      />

      <section className="section">
        <div className="container grid grid-3">
          {BLOG_POSTS.map((post) => (
            <Reveal key={post.slug}>
              <article className="card blog-card">
                <div className="blog-thumb">
                  <Image
                    src={post.image.src}
                    alt={post.image.alt}
                    width={post.image.width}
                    height={post.image.height}
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 48vw, 31vw"
                  />
                </div>
                <div className="blog-card-body">
                  <div className="card-icon" aria-hidden="true">
                    {post.number}
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <Link href={`/blog/${post.slug}`} className="btn btn-ghost">
                    Read more →
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
