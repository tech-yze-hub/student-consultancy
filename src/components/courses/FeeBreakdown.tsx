import { Badge, Price } from "@/components/shared/Primitives";
import { calculateCosts } from "@/lib/calculations";
import { formatDate } from "@/lib/utils";
import type { Course } from "@/types/course";
import type { FeeItem } from "@/types/fees";

interface Row {
  label: string;
  amount: number;
  frequency: string;
  status?: FeeItem["status"];
}

export function FeeBreakdown({ course }: { course: Course }) {
  const { fees } = course;
  const cost = calculateCosts({
    fees,
    duration: course.duration,
    durationUnit: course.durationUnit,
  });
  const item = (f: FeeItem, frequency: string): Row => ({
    label: f.label,
    amount: f.amount,
    status: f.status,
    frequency,
  });
  const rows: Row[] = [
    {
      label: "Annual tuition fee",
      amount: fees.tuitionPerYear,
      frequency: "Annual",
      status: "estimate",
    },
    {
      label: "Total tuition fee",
      amount: cost.grossTuition,
      frequency: "Full course",
      status: "estimate",
    },
    ...Object.values(fees.oneTime).map((f) => item(f, "One-time")),
    ...fees.annual.map((f) => item(f, "Annual")),
    {
      label: "Accommodation",
      amount: fees.monthly.accommodation,
      frequency: "Monthly",
      status: "estimate",
    },
    {
      label: "Other living expenses",
      amount: fees.monthly.living,
      frequency: "Monthly",
      status: "estimate",
    },
    ...fees.optional.map((f) => item(f, `Optional, ${f.frequency}`)),
  ];
  return (
    <section id="fees" className="scroll-mt-20">
      <h2 className="text-2xl">Fees and estimated costs</h2>
      <p className="mt-2 text-sm text-muted">
        Academic year {fees.academicYear}. Last updated {formatDate(fees.lastUpdated)}. Sample
        figures.
      </p>
      <ul className="mt-4 divide-y divide-border rounded-lg border border-border bg-surface">
        {rows.map((r) => (
          <li key={r.label} className="flex items-start justify-between gap-4 p-3">
            <span>
              {r.label}
              <span className="mt-1 flex flex-wrap gap-1.5">
                <Badge>{r.frequency}</Badge>
                <Badge tone={r.status === "confirmed" ? "accent" : "warning"}>
                  {r.status === "confirmed" ? "Confirmed" : "Estimate"}
                </Badge>
              </span>
            </span>
            <Price amount={r.amount} />
          </li>
        ))}
      </ul>
      <h3 className="mt-6 text-xl">Conditional scholarships</h3>
      <ul className="mt-2 space-y-2">
        {course.scholarships.map((s) => (
          <li key={s.id}>
            <strong>{s.name}:</strong>{" "}
            {s.type === "percent" ? `${s.value}% of tuition` : <Price amount={s.value} />},{" "}
            {s.renewable ? "renewable" : "first year only"}. {s.conditions}
          </li>
        ))}
      </ul>
      <dl className="mt-6 grid gap-4 rounded-lg bg-accent-soft p-5 sm:grid-cols-2">
        <div>
          <dt>Estimated first-year cost</dt>
          <dd>
            <Price amount={cost.firstYear.total} className="font-display text-3xl" />
          </dd>
        </div>
        <div>
          <dt>Estimated full-course cost</dt>
          <dd>
            <Price amount={cost.fullCourse.total} className="font-display text-3xl" />
          </dd>
        </div>
      </dl>
      <p className="mt-2 text-sm text-muted">
        Both totals exclude scholarships and optional expenses.
      </p>
    </section>
  );
}
