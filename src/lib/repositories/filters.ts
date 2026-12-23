import type { CourseWithUniversity } from "@/types/course";
import type { UniversitySummary } from "@/types/university";

export interface Filters {
  q?: string;
  city?: string;
  university?: string;
  level?: string;
  category?: string;
  intake?: string;
  duration?: string;
  /** Maximum annual tuition in EUR. */
  maxFee?: string;
  sort?: string;
}

const has = (text: string, query: string) => text.toLowerCase().includes(query.toLowerCase());
/** A missing or invalid limit means "no limit". */
const limit = (value?: string) => (Number(value) > 0 ? Number(value) : Infinity);

export function filterUniversities(list: UniversitySummary[], f: Filters): UniversitySummary[] {
  const result = list.filter(
    (u) =>
      (!f.q || has(u.name, f.q)) &&
      (!f.city || u.city === f.city) &&
      (!f.level || (u.studyLevels as string[]).includes(f.level)) &&
      (!f.category || u.categories.includes(f.category)) &&
      (!f.intake || (u.availableIntakes as string[]).includes(f.intake)) &&
      u.startingTuition <= limit(f.maxFee),
  );
  return result.sort((a, b) => {
    if (f.sort === "fee-asc") return a.startingTuition - b.startingTuition;
    if (f.sort === "fee-desc") return b.startingTuition - a.startingTuition;
    return a.name.localeCompare(b.name);
  });
}

export function filterCourses(list: CourseWithUniversity[], f: Filters): CourseWithUniversity[] {
  const result = list.filter(
    (c) =>
      (!f.q || has(c.title, f.q)) &&
      (!f.university || c.universityId === f.university) &&
      (!f.level || c.studyLevel === f.level) &&
      (!f.category || c.category === f.category) &&
      (!f.intake || (c.intakes as string[]).includes(f.intake)) &&
      (!f.duration || String(c.duration) === f.duration) &&
      c.fees.tuitionPerYear <= limit(f.maxFee),
  );
  return result.sort((a, b) => {
    if (f.sort === "fee-asc") return a.fees.tuitionPerYear - b.fees.tuitionPerYear;
    if (f.sort === "fee-desc") return b.fees.tuitionPerYear - a.fees.tuitionPerYear;
    if (f.sort === "duration") return a.duration - b.duration;
    return a.title.localeCompare(b.title);
  });
}
