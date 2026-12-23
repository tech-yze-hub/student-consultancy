/**
 * The only module that reads mock data for universities, courses, blog and gallery.
 * Methods are async so a database or API implementation can replace them unchanged.
 */
import { blogPosts } from "@/data/blogs";
import { courses } from "@/data/courses";
import { galleryAlbums } from "@/data/gallery";
import { universities } from "@/data/universities";
import type { BlogPost } from "@/types/blog";
import type { Course, CourseWithUniversity } from "@/types/course";
import type { GalleryAlbum } from "@/types/gallery";
import type { University, UniversitySummary } from "@/types/university";

export interface UniversityRepository {
  list(): Promise<UniversitySummary[]>;
  findBySlug(slug: string): Promise<UniversitySummary | null>;
}
export interface CourseRepository {
  list(): Promise<CourseWithUniversity[]>;
  findBySlug(slug: string): Promise<CourseWithUniversity | null>;
}
export interface BlogRepository {
  list(): Promise<BlogPost[]>;
  findBySlug(slug: string): Promise<BlogPost | null>;
}
export interface GalleryRepository {
  list(): Promise<GalleryAlbum[]>;
  findBySlug(slug: string): Promise<GalleryAlbum | null>;
}

function summarise(university: University, all: Course[]): UniversitySummary {
  const own = all.filter((c) => c.universityId === university.id);
  return {
    ...university,
    courseCount: own.length,
    startingTuition: own.length ? Math.min(...own.map((c) => c.fees.tuitionPerYear)) : 0,
    categories: [...new Set(own.map((c) => c.category))],
  };
}

function withUniversity(course: Course): CourseWithUniversity {
  const university = universities.find((u) => u.id === course.universityId);
  if (!university) throw new Error(`Course ${course.id} has no university.`);
  return { ...course, university };
}

export const universityRepository: UniversityRepository = {
  async list() {
    return universities.map((u) => summarise(u, courses));
  },
  async findBySlug(slug) {
    const match = universities.find((u) => u.slug === slug);
    return match ? summarise(match, courses) : null;
  },
};

export const courseRepository: CourseRepository = {
  async list() {
    return courses.map(withUniversity);
  },
  async findBySlug(slug) {
    const match = courses.find((c) => c.slug === slug);
    return match ? withUniversity(match) : null;
  },
};

export const blogRepository: BlogRepository = {
  async list() {
    return [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  },
  async findBySlug(slug) {
    return blogPosts.find((p) => p.slug === slug) ?? null;
  },
};

export const galleryRepository: GalleryRepository = {
  async list() {
    return galleryAlbums;
  },
  async findBySlug(slug) {
    return galleryAlbums.find((a) => a.slug === slug) ?? null;
  },
};
