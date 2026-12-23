import Link from "next/link";
import { ResponsiveImage } from "@/components/shared/ResponsiveImage";
import { Badge } from "@/components/shared/Primitives";
import { readingTime } from "@/lib/reading-time";
import { formatDate } from "@/lib/utils";
import type { BlogPost } from "@/types/blog";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-border bg-surface">
      <ResponsiveImage
        src={post.coverImage}
        alt=""
        width={1200}
        height={800}
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
        className="aspect-[16/9] w-full object-cover"
      />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p>
          <Badge>{post.category}</Badge>
        </p>
        <h3 className="text-xl">{post.title}</h3>
        <p className="text-muted">{post.excerpt}</p>
        <p className="mt-auto text-sm text-muted">
          {post.author}, {formatDate(post.publishedAt)}. {readingTime(post)} min read.
        </p>
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4"
        >
          Read more<span className="sr-only">: {post.title}</span>
        </Link>
      </div>
    </article>
  );
}
