import type { CostResult } from "@/lib/calculations";
import { formatMoney } from "@/lib/currency";
import type { CurrencyCode } from "@/types/common";
import type { FeeStructure } from "@/types/fees";

interface Props {
  result: CostResult;
  fees: FeeStructure;
  currency: CurrencyCode;
}

export function CostSummary({ result, fees, currency }: Props) {
  const money = (v: number) => formatMoney(v, currency);
  const { fullCourse: full, firstYear: first } = result;
  const parts = [
    { label: "Net tuition", value: result.netTuition, color: "bg-primary" },
    { label: "Living and accommodation", value: full.living, color: "bg-accent" },
    { label: "One-time expenses", value: full.oneTime, color: "bg-highlight" },
    { label: "Annual expenses", value: full.annual, color: "bg-slate-400" },
  ];
  const rows: [string, string][] = [
    ["Gross tuition, full course", money(result.grossTuition)],
    ["Scholarship deduction", full.scholarship ? `−${money(full.scholarship)}` : money(0)],
    ["Net tuition", money(result.netTuition)],
    ["One-time expenses, including consultancy", money(full.oneTime)],
    ["Application fee", money(fees.oneTime.application.amount)],
    ["Registration fee", money(fees.oneTime.registration.amount)],
    ["Visa and documentation", money(fees.oneTime.visaDocuments.amount)],
    ["Consultancy service charge", money(result.consultancy)],
    ["Annual expenses, full course", money(full.annual)],
    ["Monthly expenses", `${money(result.monthlyExpenses)} per month`],
  ];
  return (
    <div className="rounded-lg border border-border bg-surface p-5">
      <div aria-live="polite" className="grid gap-4 sm:grid-cols-2">
        <p>
          Estimated first year
          <strong className="block font-display text-3xl text-primary">{money(first.total)}</strong>
        </p>
        <p>
          Total estimated budget
          <strong className="block font-display text-3xl text-primary">{money(full.total)}</strong>
          <span className="text-sm text-muted">Full course, {result.months} months</span>
        </p>
      </div>
      <div className="mt-4 flex h-4 overflow-hidden rounded-sm bg-secondary" aria-hidden="true">
        {parts.map((p) => (
          <span
            key={p.label}
            className={p.color}
            style={{ width: `${full.total ? (p.value / full.total) * 100 : 0}%` }}
          />
        ))}
      </div>
      <ul className="mt-3 grid gap-1 text-sm sm:grid-cols-2">
        {parts.map((p) => (
          <li key={p.label} className="flex items-center gap-2">
            <span aria-hidden="true" className={`size-3 rounded-sm ${p.color}`} />
            {p.label}: {money(p.value)}
          </li>
        ))}
      </ul>
      <dl className="mt-5 divide-y divide-border">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 py-2">
            <dt>{label}</dt>
            <dd className="text-right font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
