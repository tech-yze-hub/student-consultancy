import { ResponsiveImage } from "@/components/shared/ResponsiveImage";
import { Badge, Price } from "@/components/shared/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { formatDuration } from "@/lib/format";
import type { CourseWithUniversity } from "@/types/course";

export function CourseCard({ course: c }: { course: CourseWithUniversity }) {
  return (
    <article className="flex flex-col gap-3 rounded-lg border border-border bg-surface p-5 shadow-card">
      <p className="flex flex-wrap gap-1.5">
        <Badge tone="accent">{c.studyLevel}</Badge>
        <Badge>{c.category}</Badge>
      </p>
      <h3 className="text-xl">{c.title}</h3>
      <p className="flex items-center gap-2 text-sm text-muted">
        <ResponsiveImage
          src={c.university.logo}
          alt=""
          width={28}
          height={28}
          className="rounded-sm"
        />
        {c.university.name}
      </p>
      <p className="text-sm">
        {formatDuration(c)}. Intakes: {c.intakes.join(", ")}.
      </p>
      <p className="mt-auto border-t border-border pt-3">
        <Price amount={c.fees.tuitionPerYear} per="year" />{" "}
        <span className="text-sm text-muted">(sample)</span>
      </p>
      <ButtonLink href={`/courses/${c.slug}`} variant="secondary">
        View course
        <span className="sr-only">
          : {c.title} at {c.university.name}
        </span>
      </ButtonLink>
    </article>
  );
}
