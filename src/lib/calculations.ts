import type { FeeStructure, Scholarship } from "@/types/fees";

export interface CostInput {
  fees: FeeStructure;
  duration: number;
  durationUnit: "months" | "years";
  scholarship?: Scholarship | null;
  monthlyAccommodation?: number;
  monthlyLiving?: number;
  optionalIds?: string[];
}

export interface CostTotals {
  tuition: number;
  scholarship: number;
  oneTime: number;
  annual: number;
  living: number;
  total: number;
}

export interface CostResult {
  months: number;
  grossTuition: number;
  netTuition: number;
  consultancy: number;
  monthlyExpenses: number;
  firstYear: CostTotals;
  fullCourse: CostTotals;
}

/** Negative, NaN and infinite input becomes zero. */
export function safeAmount(value: number | undefined): number {
  return value !== undefined && Number.isFinite(value) && value > 0 ? value : 0;
}

export function durationInMonths(duration: number, unit: "months" | "years"): number {
  return Math.round(safeAmount(duration) * (unit === "years" ? 12 : 1));
}

/** Discount for `years` of tuition. It can never exceed the tuition itself. */
function discountFor(scholarship: Scholarship, perYear: number, years: number): number {
  const tuition = perYear * years;
  const discount =
    scholarship.type === "percent"
      ? tuition * (Math.min(safeAmount(scholarship.value), 100) / 100)
      : safeAmount(scholarship.value) * Math.ceil(years);
  return Math.min(discount, tuition);
}

export function calculateCosts(input: CostInput): CostResult {
  const { fees, scholarship, optionalIds = [] } = input;
  const months = durationInMonths(input.duration, input.durationUnit);
  const years = months / 12;
  const firstYears = Math.min(years, 1);
  const academicYears = Math.ceil(years);

  const accommodation = safeAmount(input.monthlyAccommodation ?? fees.monthly.accommodation);
  const living = safeAmount(input.monthlyLiving ?? fees.monthly.living);
  const monthlyExpenses = accommodation + living;

  const chosen = fees.optional.filter((item) => optionalIds.includes(item.id));
  const sum = (items: { amount: number }[]) =>
    items.reduce((total, item) => total + safeAmount(item.amount), 0);

  // One-time fees are charged once, whatever the course length.
  const oneTime =
    sum(Object.values(fees.oneTime)) + sum(chosen.filter((i) => i.frequency === "one-time"));
  const annualPerYear = sum(fees.annual) + sum(chosen.filter((i) => i.frequency === "annual"));
  const perYear = safeAmount(fees.tuitionPerYear);

  const totals = (tuitionYears: number, yearCount: number, monthCount: number): CostTotals => {
    const tuition = perYear * tuitionYears;
    // A one-off award only reduces first-year tuition.
    const discount = scholarship
      ? discountFor(
          scholarship,
          perYear,
          scholarship.renewable ? tuitionYears : Math.min(tuitionYears, 1),
        )
      : 0;
    const annual = annualPerYear * yearCount;
    const livingTotal = monthlyExpenses * monthCount;
    return {
      tuition,
      scholarship: discount,
      oneTime,
      annual,
      living: livingTotal,
      total: tuition - discount + oneTime + annual + livingTotal,
    };
  };

  const fullCourse = totals(years, academicYears, months);
  return {
    months,
    grossTuition: fullCourse.tuition,
    netTuition: fullCourse.tuition - fullCourse.scholarship,
    consultancy: safeAmount(fees.oneTime.consultancy.amount),
    monthlyExpenses,
    firstYear: totals(firstYears, Math.min(academicYears, 1), Math.min(months, 12)),
    fullCourse,
  };
}
