import { describe, expect, it } from "vitest";
import { footerNav, legalNav, mainNav } from "@/config/navigation";
import { blogPosts } from "@/data/blogs";
import { courses } from "@/data/courses";
import { galleryAlbums } from "@/data/gallery";
import { testimonials } from "@/data/testimonials";
import { universities } from "@/data/universities";
import {
  blogRepository,
  courseRepository,
  galleryRepository,
  universityRepository,
} from "@/lib/repositories";
import { filterCourses, filterUniversities } from "@/lib/repositories/filters";
import { formatMoney } from "@/lib/currency";
import { paginate } from "@/lib/utils";
import { existsSync } from "node:fs";
import { join } from "node:path";

const unique = (values: string[]) => new Set(values).size === values.length;

describe("mock data", () => {
  it("meets the minimum counts with unique slugs", () => {
    expect(universities.length).toBeGreaterThanOrEqual(6);
    expect(courses.length).toBeGreaterThanOrEqual(25);
    expect(blogPosts.length).toBeGreaterThanOrEqual(10);
    expect(galleryAlbums.length).toBeGreaterThanOrEqual(6);
    expect(testimonials.length).toBeGreaterThanOrEqual(8);
    for (const list of [universities, courses, blogPosts, galleryAlbums]) {
      expect(unique(list.map((i) => i.slug))).toBe(true);
    }
  });

  it("points every image at a local file", () => {
    const paths = [
      ...universities.flatMap((u) => [u.logo, u.coverImage, ...u.gallery]),
      ...blogPosts.map((p) => p.coverImage),
      ...galleryAlbums.flatMap((a) => [a.coverImage, ...a.items.map((i) => i.src)]),
    ];
    for (const path of paths)
      expect(existsSync(join(process.cwd(), "public", path)), path).toBe(true);
  });

  it("returns null for unknown slugs", async () => {
    for (const repo of [
      universityRepository,
      courseRepository,
      blogRepository,
      galleryRepository,
    ]) {
      expect(await repo.findBySlug("nope")).toBeNull();
    }
  });

  it("links only to routes that exist", () => {
    const hrefs = [
      ...mainNav.flatMap((n) => [n, ...(n.children ?? [])]),
      ...footerNav.flatMap((g) => g.links),
      ...legalNav,
    ];
    for (const { href } of hrefs) {
      const folder = href === "/" ? "" : href.slice(1);
      const base = join(process.cwd(), "src/app/(public)", folder);
      expect(
        existsSync(join(base, "page.tsx")) || existsSync(join(base, "(list)", "page.tsx")),
        href,
      ).toBe(true);
    }
  });
});

describe("filtering", () => {
  it("filters universities by city and sorts by fee", async () => {
    const all = await universityRepository.list();
    expect(filterUniversities(all, { city: "Paphos" }).map((u) => u.city)).toEqual(["Paphos"]);
    const fees = filterUniversities(all, { sort: "fee-desc" }).map((u) => u.startingTuition);
    expect(fees).toEqual([...fees].sort((a, b) => b - a));
  });

  it("combines course filters", async () => {
    const all = await courseRepository.list();
    const found = filterCourses(all, {
      level: "Undergraduate",
      category: "Computing",
      maxFee: "9000",
    });
    expect(found.length).toBeGreaterThan(0);
    expect(
      found.every((c) => c.studyLevel === "Undergraduate" && c.fees.tuitionPerYear <= 9000),
    ).toBe(true);
  });

  it("ignores an invalid fee limit and returns nothing for an unknown level", async () => {
    const all = await courseRepository.list();
    expect(filterCourses(all, { maxFee: "abc" })).toHaveLength(all.length);
    expect(filterCourses(all, { level: "Unknown" })).toHaveLength(0);
  });

  it("clamps page numbers", () => {
    expect(paginate([1, 2, 3], 99, 2).page).toBe(2);
    expect(paginate([1, 2, 3], Number.NaN, 2).page).toBe(1);
  });
});

describe("formatMoney", () => {
  it("formats EUR and converts to BDT", () => {
    expect(formatMoney(12500)).toBe("€12,500");
    expect(formatMoney(100, "BDT")).toBe("BDT 14,000");
  });
});
