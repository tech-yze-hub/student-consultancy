import { notFound } from "next/navigation";
import { BlogCard } from "@/components/blog/BlogCard";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { CtaSection } from "@/components/shared/CtaSection";
import { Container, Section } from "@/components/shared/Layout";
import { PageHeading } from "@/components/shared/PageHeading";
import { ResponsiveImage } from "@/components/shared/ResponsiveImage";
import { siteConfig } from "@/config/site";
import { readingTime } from "@/lib/reading-time";
import { blogRepository } from "@/lib/repositories";
import { jsonLd, pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await blogRepository.list()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const p = await blogRepository.findBySlug((await params).slug);
  return p ? pageMetadata(p.seo.title, p.seo.description, `/blog/${p.slug}`, p.coverImage) : {};
}

export default async function ArticlePage({ params }: Props) {
  const post = await blogRepository.findBySlug((await params).slug);
  if (!post) notFound();
  const others = (await blogRepository.list()).filter((p) => p.id !== post.id);
  const related = [...others]
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3);
  const url = new URL(`/blog/${post.slug}`, siteConfig.url).href;
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    image: new URL(post.coverImage, siteConfig.url).href,
    author: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: url,
  };
  return (
    <>
      <PageHeading
        title={post.title}
        crumbs={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
      >
        <p className="mt-3 text-muted">
          {post.category}. By {post.author}. Published {formatDate(post.publishedAt)}, updated{" "}
          {formatDate(post.updatedAt)}. {readingTime(post)} min read.
        </p>
      </PageHeading>
      <Container className="max-w-3xl py-8">
        <ResponsiveImage
          src={post.coverImage}
          alt=""
          width={1200}
          height={800}
          preload
          sizes="(min-width: 768px) 720px, 100vw"
          className="aspect-[16/9] w-full rounded-lg object-cover"
        />
        <nav
          aria-label="Table of contents"
          className="mt-6 rounded-lg border border-border bg-surface p-4"
        >
          <h2 className="text-lg">In this article</h2>
          <ul>
            {post.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="inline-block py-2 underline">
                  {s.heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <article className="mt-6 text-lg">
          {post.sections.map((s) => (
            <section key={s.id} id={s.id} className="mt-8 scroll-mt-20">
              <h2 className="text-2xl">{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p} className="mt-3">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </article>
        <div className="mt-10 border-t border-border pt-5">
          <ShareButtons url={url} title={post.title} />
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />
      </Container>
      <Section className="bg-secondary" title="Related articles">
        <div className="grid gap-5 md:grid-cols-3">
          {related.map((p) => (
            <BlogCard key={p.id} post={p} />
          ))}
        </div>
      </Section>
      <CtaSection />
    </>
  );
}
