import { ResponsiveImage } from "@/components/shared/ResponsiveImage";
import { Badge, Price } from "@/components/shared/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import type { UniversitySummary } from "@/types/university";

export function UniversityCard({ university: u }: { university: UniversitySummary }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-card">
      <ResponsiveImage
        src={u.coverImage}
        alt={`Illustration for ${u.name}`}
        width={900}
        height={600}
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
        className="aspect-[3/2] w-full object-cover"
      />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start gap-3">
          <ResponsiveImage src={u.logo} alt="" width={48} height={48} className="rounded-md" />
          <div>
            <h3 className="text-xl">{u.name}</h3>
            <p className="text-sm text-muted">
              {u.city}, {u.country}
            </p>
          </div>
        </div>
        <p className="text-muted">{u.shortDescription}</p>
        <p className="flex flex-wrap gap-1.5">
          {u.studyLevels.map((l) => (
            <Badge key={l}>{l}</Badge>
          ))}
        </p>
        <p className="text-sm">
          Intakes: {u.availableIntakes.join(", ")}. {u.courseCount} courses listed.
        </p>
        <p className="mt-auto">
          From <Price amount={u.startingTuition} per="year" className="text-lg" />{" "}
          <span className="text-sm text-muted">(sample)</span>
        </p>
        <ButtonLink href={`/universities/${u.slug}`} variant="secondary">
          View details<span className="sr-only"> of {u.name}</span>
        </ButtonLink>
      </div>
    </article>
  );
}
