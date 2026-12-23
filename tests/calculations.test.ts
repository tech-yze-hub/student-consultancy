import { describe, expect, it } from "vitest";
import { calculateCosts, durationInMonths, safeAmount } from "@/lib/calculations";
import type { FeeItem, FeeStructure, Scholarship } from "@/types/fees";

const fee = (id: string, amount: number): FeeItem => ({
  id,
  label: id,
  amount,
  status: "estimate",
});
const fees: FeeStructure = {
  currency: "EUR",
  academicYear: "2027/28",
  lastUpdated: "2026-12-22",
  tuitionPerYear: 8000,
  oneTime: {
    application: fee("application", 100),
    registration: fee("registration", 200),
    visaDocuments: fee("visa", 700),
    consultancy: fee("consultancy", 500),
  },
  annual: [fee("insurance", 200)],
  monthly: { accommodation: 300, living: 200 },
  optional: [
    { ...fee("flight", 800), frequency: "one-time" },
    { ...fee("books", 100), frequency: "annual" },
  ],
};
const scholarship = (patch: Partial<Scholarship>): Scholarship => ({
  id: "s",
  name: "s",
  type: "percent",
  value: 20,
  renewable: false,
  conditions: "",
  ...patch,
});
const run = (patch: Partial<Parameters<typeof calculateCosts>[0]> = {}) =>
  calculateCosts({ fees, duration: 4, durationUnit: "years", ...patch });

describe("calculateCosts", () => {
  it("charges one-time fees once and annual fees every year", () => {
    const { firstYear, fullCourse } = run();
    expect(fullCourse.oneTime).toBe(1500);
    expect(firstYear.oneTime).toBe(1500);
    expect(fullCourse.annual).toBe(800);
    expect(firstYear.annual).toBe(200);
  });

  it("adds accommodation and living once each, per month", () => {
    const result = run();
    expect(result.monthlyExpenses).toBe(500);
    expect(result.firstYear.living).toBe(6000);
    expect(result.fullCourse.living).toBe(24000);
  });

  it("totals the first year and the full course", () => {
    const { firstYear, fullCourse } = run();
    expect(firstYear.total).toBe(8000 + 1500 + 200 + 6000);
    expect(fullCourse.total).toBe(32000 + 1500 + 800 + 24000);
  });

  it("applies a non-renewable scholarship to the first year only", () => {
    const result = run({ scholarship: scholarship({}) });
    expect(result.fullCourse.scholarship).toBe(1600);
    expect(result.netTuition).toBe(30400);
  });

  it("applies a renewable scholarship to every year", () => {
    const result = run({ scholarship: scholarship({ renewable: true }) });
    expect(result.fullCourse.scholarship).toBe(6400);
    expect(result.firstYear.scholarship).toBe(1600);
  });

  it("never discounts more than the tuition", () => {
    const result = run({
      scholarship: scholarship({ type: "fixed", value: 99999, renewable: true }),
    });
    expect(result.netTuition).toBe(0);
  });

  it("handles part years", () => {
    const result = run({ duration: 1.5 });
    expect(result.months).toBe(18);
    expect(result.grossTuition).toBe(12000);
    expect(result.fullCourse.annual).toBe(400);
    expect(result.firstYear.living).toBe(6000);
  });

  it("handles courses shorter than a year", () => {
    const result = run({ duration: 8, durationUnit: "months" });
    expect(result.firstYear.living).toBe(4000);
    expect(result.firstYear.total).toBe(result.fullCourse.total);
  });

  it("includes only selected optional expenses", () => {
    const result = run({ optionalIds: ["flight", "books"] });
    expect(result.fullCourse.oneTime).toBe(2300);
    expect(result.fullCourse.annual).toBe(1200);
  });

  it("treats invalid amounts as zero", () => {
    expect(run({ monthlyAccommodation: -5, monthlyLiving: Number.NaN }).monthlyExpenses).toBe(0);
    expect(safeAmount(Infinity)).toBe(0);
    expect(durationInMonths(-1, "years")).toBe(0);
  });
});
