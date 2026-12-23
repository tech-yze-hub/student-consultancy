import { BlogCard } from "@/components/blog/BlogCard";
import { Section } from "@/components/shared/Layout";
import { ButtonLink } from "@/components/ui/Button";
import { blogRepository } from "@/lib/repositories";

export async function LatestBlogs() {
  const posts = (await blogRepository.list()).slice(0, 3);
  return (
    <Section
      className="bg-secondary"
      title="Latest articles"
      action={
        <ButtonLink href="/blog" variant="secondary">
          All articles
        </ButtonLink>
      }
    >
      <div className="grid gap-5 md:grid-cols-3">
        {posts.map((p) => (
          <BlogCard key={p.id} post={p} />
        ))}
      </div>
    </Section>
  );
}
