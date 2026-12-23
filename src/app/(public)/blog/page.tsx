import { BlogCard } from "@/components/blog/BlogCard";
import { Directory } from "@/components/shared/Directory";
import { toOptions } from "@/components/shared/FilterForm";
import { PageHeading } from "@/components/shared/PageHeading";
import { Pagination } from "@/components/shared/Pagination";
import { EmptyState } from "@/components/shared/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { blogCategories } from "@/data/blogs";
import { blogRepository } from "@/lib/repositories";
import { pageMetadata } from "@/lib/seo";
import { paginate, param, type SearchParams } from "@/lib/utils";

export const metadata = pageMetadata(
  "Blog",
  "Guides on admissions, fees, scholarships, visas and life in Cyprus.",
  "/blog",
);

export default async function BlogPage({ searchParams }: { searchParams: SearchParams }) {
  const raw = await searchParams;
  const values = { q: param(raw.q), category: param(raw.category) };
  const q = values.q.toLowerCase();
  const posts = await blogRepository.list();
  const matches = posts.filter(
    (p) =>
      (!q || `${p.title} ${p.excerpt}`.toLowerCase().includes(q)) &&
      (!values.category || p.category === values.category),
  );
  const { items, page, pageCount } = paginate(matches, Number(param(raw.page)), 6);
  const featured = !q && !values.category && page === 1 ? posts.find((p) => p.featured) : undefined;
  const fields = [
    { name: "q", label: "Search articles", type: "search" as const },
    { name: "category", label: "Category", options: toOptions(blogCategories) },
  ];
  return (
    <>
      <PageHeading
        title="Blog"
        intro="Practical guides for planning your study."
        crumbs={[{ label: "Blog" }]}
      />
      <Directory path="/blog" fields={fields} values={values} total={matches.length} noun="article">
        {featured && (
          <div className="mb-8">
            <h2 className="mb-3 text-2xl">Featured article</h2>
            <BlogCard post={featured} />
          </div>
        )}
        {items.length ? (
          <>
            <h2 className="mb-3 text-2xl">
              {q || values.category ? "Results" : "Recent articles"}
            </h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {items.map((p) => (
                <BlogCard key={p.id} post={p} />
              ))}
            </div>
          </>
        ) : (
          <EmptyState
            title="No articles found"
            text="Try a different word or category."
            action={<ButtonLink href="/blog">Show all articles</ButtonLink>}
          />
        )}
        <Pagination page={page} pageCount={pageCount} path="/blog" params={values} />
      </Directory>
    </>
  );
}
