import { Price } from "@/components/shared/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import type { UniversitySummary } from "@/types/university";

export function UniversitySidebar({ university: u }: { university: UniversitySummary }) {
  return (
    <aside aria-label="Summary" className="rounded-lg border border-border bg-surface p-5">
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-1">
        <div>
          <dt className="text-sm text-muted">Starting tuition (sample)</dt>
          <dd>
            <Price amount={u.startingTuition} per="year" />
          </dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Intakes</dt>
          <dd>{u.availableIntakes.join(", ")}</dd>
        </div>
        <div className="col-span-2 lg:col-span-1">
          <dt className="text-sm text-muted">Study levels</dt>
          <dd>{u.studyLevels.join(", ")}</dd>
        </div>
      </dl>
      <ButtonLink href={`/book-consultation?university=${u.id}`} className="mt-4 w-full">
        Request consultation
      </ButtonLink>
    </aside>
  );
}
