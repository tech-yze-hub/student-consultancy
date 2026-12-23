import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import {
  blogRepository,
  courseRepository,
  galleryRepository,
  universityRepository,
} from "@/lib/repositories";

const STATIC_PATHS = [
  "/",
  "/about",
  "/study-in-cyprus",
  "/universities",
  "/courses",
  "/cost-calculator",
  "/services",
  "/application-process",
  "/blog",
  "/gallery",
  "/success-stories",
  "/faq",
  "/contact",
  "/book-consultation",
  "/privacy-policy",
  "/terms-and-conditions",
  "/disclaimer",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [universities, courses, posts, albums] = await Promise.all([
    universityRepository.list(),
    courseRepository.list(),
    blogRepository.list(),
    galleryRepository.list(),
  ]);
  return [
    ...STATIC_PATHS,
    ...universities.map((u) => `/universities/${u.slug}`),
    ...courses.map((c) => `/courses/${c.slug}`),
    ...posts.map((p) => `/blog/${p.slug}`),
    ...albums.map((a) => `/gallery/${a.slug}`),
  ].map((path) => ({ url: new URL(path, siteConfig.url).href }));
}
