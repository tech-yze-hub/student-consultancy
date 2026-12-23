"use client";

import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { calculateCosts } from "@/lib/calculations";
import { formatMoney } from "@/lib/currency";
import type { CurrencyCode } from "@/types/common";
import type { Course } from "@/types/course";
import { CostSummary } from "./CostSummary";

export type CalculatorCourse = Pick<
  Course,
  | "slug"
  | "title"
  | "universityId"
  | "duration"
  | "durationUnit"
  | "intakes"
  | "fees"
  | "scholarships"
>;

interface Props {
  universities: { id: string; name: string }[];
  courses: CalculatorCourse[];
  initialCourse?: string;
}

interface State {
  university: string;
  course: string;
  intake: string;
  scholarship: string;
  accommodation: string;
  living: string;
  optional: string[];
}

export function initialState(courses: CalculatorCourse[], slug?: string): State {
  const course = courses.find((c) => c.slug === slug) ?? courses[0];
  return {
    university: course?.universityId ?? "",
    course: course?.slug ?? "",
    intake: course?.intakes[0] ?? "",
    scholarship: "",
    accommodation: String(course?.fees.monthly.accommodation ?? 0),
    living: String(course?.fees.monthly.living ?? 0),
    optional: [],
  };
}

const labelClass = "block text-sm font-semibold";

export function CostCalculator({ universities, courses, initialCourse }: Props) {
  const [state, setState] = useState(() => initialState(courses, initialCourse));
  const [currency, setCurrency] = useState<CurrencyCode>("EUR");
  const course = courses.find((c) => c.slug === state.course);
  if (!course) return <p>No courses are available to estimate yet.</p>;

  const result = calculateCosts({
    fees: course.fees,
    duration: course.duration,
    durationUnit: course.durationUnit,
    scholarship: course.scholarships.find((s) => s.id === state.scholarship),
    monthlyAccommodation: Number(state.accommodation),
    monthlyLiving: Number(state.living),
    optionalIds: state.optional,
  });
  const update = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch }));
  const selectCourse = (slug: string) => setState(initialState(courses, slug));
  const query = `?university=${course.universityId}&course=${course.slug}`;
  const invalid = [state.accommodation, state.living].some((v) => v !== "" && !(Number(v) >= 0));

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
      <div className="space-y-4 rounded-lg border border-border bg-surface p-5">
        <label className={labelClass}>
          University
          <select
            className="field mt-1"
            value={state.university}
            onChange={(e) =>
              selectCourse(courses.find((c) => c.universityId === e.target.value)?.slug ?? "")
            }
          >
            {universities.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>
        </label>
        <label className={labelClass}>
          Course
          <select
            className="field mt-1"
            value={state.course}
            onChange={(e) => selectCourse(e.target.value)}
          >
            {courses
              .filter((c) => c.universityId === state.university)
              .map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.title}
                </option>
              ))}
          </select>
        </label>
        <label className={labelClass}>
          Intake
          <select
            className="field mt-1"
            value={state.intake}
            onChange={(e) => update({ intake: e.target.value })}
          >
            {course.intakes.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </label>
        <label className={labelClass}>
          Scholarship (only if you expect to be eligible)
          <select
            className="field mt-1"
            value={state.scholarship}
            onChange={(e) => update({ scholarship: e.target.value })}
          >
            <option value="">No scholarship</option>
            {course.scholarships.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}, {s.type === "percent" ? `${s.value}%` : formatMoney(s.value)}{" "}
                {s.renewable ? "each year" : "first year only"}
              </option>
            ))}
          </select>
        </label>
        {state.scholarship && (
          <p className="text-sm text-muted">
            {course.scholarships.find((s) => s.id === state.scholarship)?.conditions}
          </p>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={labelClass}>
            Accommodation per month (€)
            <input
              className="field mt-1"
              type="number"
              inputMode="numeric"
              min={0}
              step={10}
              value={state.accommodation}
              onChange={(e) => update({ accommodation: e.target.value })}
            />
          </label>
          <label className={labelClass}>
            Other living costs per month (€)
            <input
              className="field mt-1"
              type="number"
              inputMode="numeric"
              min={0}
              step={10}
              value={state.living}
              onChange={(e) => update({ living: e.target.value })}
            />
          </label>
        </div>
        {invalid && (
          <p role="alert" className="text-sm text-danger">
            Negative or invalid amounts are counted as zero.
          </p>
        )}
        <fieldset>
          <legend className="text-sm font-semibold">Optional expenses</legend>
          {course.fees.optional.map((item) => (
            <label key={item.id} className="flex min-h-11 items-center gap-3">
              <input
                type="checkbox"
                className="size-5"
                checked={state.optional.includes(item.id)}
                onChange={(e) =>
                  update({
                    optional: e.target.checked
                      ? [...state.optional, item.id]
                      : state.optional.filter((id) => id !== item.id),
                  })
                }
              />
              {item.label}: {formatMoney(item.amount)}{" "}
              {item.frequency === "annual" ? "each year" : "once"}
            </label>
          ))}
        </fieldset>
        <Button
          variant="secondary"
          onClick={() => {
            setState(initialState(courses, initialCourse));
            setCurrency("EUR");
          }}
        >
          Reset calculator
        </Button>
      </div>

      <div>
        <fieldset className="mb-4 flex flex-wrap items-center gap-4">
          <legend className="sr-only">Display currency</legend>
          {siteConfig.currencies.map((code) => (
            <label key={code} className="flex min-h-11 items-center gap-2">
              <input
                type="radio"
                name="currency"
                className="size-5"
                checked={currency === code}
                onChange={() => setCurrency(code)}
              />
              {code}
            </label>
          ))}
          <span className="text-sm text-muted">
            {siteConfig.demoExchangeRate.label}: €1 = BDT {siteConfig.demoExchangeRate.BDT_PER_EUR}
          </span>
        </fieldset>
        <CostSummary result={result} fees={course.fees} currency={currency} />
        <div className="mt-5 flex flex-wrap gap-3">
          <ButtonLink href={`/book-consultation${query}&request=quotation`}>
            Request a quotation
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Ask a question
          </ButtonLink>
        </div>
        <p className="mt-4 text-sm text-muted">
          This is an estimate built from demonstration figures. It is not a quotation or a promise
          of fees, scholarships or exchange rates.
        </p>
      </div>
    </div>
  );
}
