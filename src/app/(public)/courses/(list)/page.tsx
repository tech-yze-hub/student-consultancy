import { CourseCard } from "@/components/courses/CourseCard";
import { Directory } from "@/components/shared/Directory";
import { feeOptions, toOptions } from "@/components/shared/FilterForm";
import { PageHeading } from "@/components/shared/PageHeading";
import { Pagination } from "@/components/shared/Pagination";
import { DemoNotice, EmptyState } from "@/components/shared/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { courseRepository } from "@/lib/repositories";
import { filterCourses } from "@/lib/repositories/filters";
import { pageMetadata } from "@/lib/seo";
import { paginate, param, type SearchParams } from "@/lib/utils";

export const metadata = pageMetadata(
  "Courses in Cyprus",
  "Search courses in Cyprus by university, level, subject, fee, duration and intake.",
  "/courses",
);

export default async function CoursesPage({ searchParams }: { searchParams: SearchParams }) {
  const raw = await searchParams;
  const values = Object.fromEntries(
    ["q", "university", "level", "category", "maxFee", "duration", "intake", "sort"].map((k) => [
      k,
      param(raw[k]),
    ]),
  );
  const all = await courseRepository.list();
  const { items, page, pageCount, total } = paginate(
    filterCourses(all, values),
    Number(param(raw.page)),
    9,
  );
  const universities = [...new Map(all.map((c) => [c.universityId, c.university.name]))];
  const fields = [
    { name: "q", label: "Course name", type: "search" as const },
    {
      name: "university",
      label: "University",
      options: universities.map(([value, label]) => ({ value, label })),
    },
    {
      name: "level",
      label: "Degree level",
      options: toOptions(["Foundation", "Diploma", "Undergraduate", "Postgraduate", "Doctoral"]),
    },
    { name: "category", label: "Subject", options: toOptions(all.map((c) => c.category).sort()) },
    { name: "maxFee", label: "Annual tuition", options: feeOptions },
    {
      name: "duration",
      label: "Duration in years",
      options: toOptions(all.map((c) => c.duration).sort((a, b) => a - b)),
    },
    { name: "intake", label: "Intake", options: toOptions(all.flatMap((c) => c.intakes)) },
    {
      name: "sort",
      label: "Sort by",
      options: [
        { value: "fee-asc", label: "Lowest tuition" },
        { value: "fee-desc", label: "Highest tuition" },
        { value: "duration", label: "Shortest duration" },
      ],
    },
  ];
  return (
    <>
      <PageHeading
        title="Courses in Cyprus"
        intro="Filter by level, subject, budget and intake."
        crumbs={[{ label: "Courses" }]}
      />
      <Directory path="/courses" fields={fields} values={values} total={total} noun="course">
        {items.length ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {items.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No courses match"
            text="Remove a filter or raise the fee limit to see more."
            action={<ButtonLink href="/courses">Clear all filters</ButtonLink>}
          />
        )}
        <Pagination page={page} pageCount={pageCount} path="/courses" params={values} />
        <div className="mt-8">
          <DemoNotice />
        </div>
      </Directory>
    </>
  );
}
