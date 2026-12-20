import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog";
import { buildMetadata, getArticleSchema } from "@/lib/seo";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return buildMetadata({
      title: "Article Not Found",
      description: "The requested article could not be found.",
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.publishedAt,
  });
}

export default async function BlogArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd
        data={getArticleSchema({
          title: post.title,
          description: post.excerpt,
          slug: post.slug,
          publishedAt: post.publishedAt,
          image: post.image.src,
          author: post.author,
        })}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
        eyebrow={`${post.category} • ${post.readTime}`}
        title={post.title}
        lead={post.excerpt}
      />

      <section className="section">
        <div className="container" style={{ maxWidth: "48rem" }}>
          <p
            style={{
              fontSize: "0.9rem",
              marginBottom: "1.5rem",
              color: "var(--text-muted)",
            }}
          >
            By <strong>{post.author}</strong> &bull; Published{" "}
            <time dateTime={post.publishedAt}>{post.publishedAt}</time>
          </p>

          <div
            style={{
              borderRadius: "var(--radius)",
              overflow: "hidden",
              marginBottom: "2rem",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <Image
              src={post.image.src}
              alt={post.image.alt}
              width={post.image.width}
              height={post.image.height}
              style={{ width: "100%", height: "auto" }}
              priority
              sizes="(max-width: 768px) 100vw, 48rem"
            />
          </div>

          <article>
            {post.sections.map((section) => (
              <div key={section.heading} style={{ marginBottom: "2rem" }}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            ))}
          </article>

          <div style={{ marginTop: "2.5rem" }}>
            <Link href="/blog" className="btn btn-outline">
              ← Back to Blog
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Want to put these ideas to work?"
        description="Tell us about your website and we'll share practical recommendations tailored to your goals."
        actions={[
          { label: "Get a Free Quote", href: "/contact", variant: "primary" },
          { label: "View Services", href: "/services", variant: "outline" },
        ]}
        sectionAlt
      />
    </>
  );
}
