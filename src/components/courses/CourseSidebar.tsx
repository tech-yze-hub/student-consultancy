import { Price } from "@/components/shared/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { calculateCosts } from "@/lib/calculations";
import { formatDuration } from "@/lib/format";
import type { Course } from "@/types/course";

export function CourseSidebar({ course }: { course: Course }) {
  const { firstYear } = calculateCosts({
    fees: course.fees,
    duration: course.duration,
    durationUnit: course.durationUnit,
  });
  return (
    <aside aria-label="Summary" className="rounded-lg border border-border bg-surface p-5">
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-1">
        <div>
          <dt className="text-sm text-muted">Tuition (sample)</dt>
          <dd>
            <Price amount={course.fees.tuitionPerYear} per="year" />
          </dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Duration</dt>
          <dd>{formatDuration(course)}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Intakes</dt>
          <dd>{course.intakes.join(", ")}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Estimated first year</dt>
          <dd>
            <Price amount={firstYear.total} />
          </dd>
        </div>
      </dl>
      <ButtonLink
        href={`/book-consultation?university=${course.universityId}&course=${course.slug}`}
        className="mt-4 w-full"
      >
        Request consultation
      </ButtonLink>
      <ButtonLink
        href={`/cost-calculator?course=${course.slug}`}
        variant="secondary"
        className="mt-2 w-full"
      >
        Open cost calculator
      </ButtonLink>
    </aside>
  );
}
