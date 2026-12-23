import type { BlogPost } from "@/types/blog";

export function readingTime(post: BlogPost): number {
  const words = post.sections
    .flatMap((s) => [s.heading, ...s.paragraphs])
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}
