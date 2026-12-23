import Link from "next/link";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { FilterDrawer } from "./FilterDrawer";
import { FilterForm, type FilterField } from "./FilterForm";
import { Container } from "./Layout";

interface Props {
  path: string;
  fields: FilterField[];
  values: Record<string, string>;
  total: number;
  noun: string;
  children: ReactNode;
}

/** Filters, result count and removable filter chips around a list of results. */
export function Directory({ path, fields, values, total, noun, children }: Props) {
  const active = fields.filter((f) => f.name !== "sort" && values[f.name]);
  const without = (name: string) => {
    const query = new URLSearchParams(Object.entries(values).filter(([k, v]) => v && k !== name));
    return query.size ? `${path}?${query}` : path;
  };
  return (
    <Container className="grid gap-6 py-10 lg:grid-cols-[17rem_1fr] lg:items-start">
      <FilterDrawer activeCount={active.length}>
        <FilterForm action={path} fields={fields} values={values} />
      </FilterDrawer>
      <div className="min-w-0">
        <p role="status" className="font-semibold">
          {total} {noun}
          {total === 1 ? "" : "s"} found
        </p>
        {active.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-2" aria-label="Active filters">
            {active.map((f) => (
              <li key={f.name}>
                <Link
                  href={without(f.name)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-md bg-accent-soft px-3 text-sm"
                >
                  {f.label}:{" "}
                  {f.options?.find((o) => o.value === values[f.name])?.label ?? values[f.name]}
                  <X size={14} aria-hidden="true" />
                  <span className="sr-only">(remove)</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        <h2 className="sr-only">Results</h2>
        <div className="mt-5">{children}</div>
      </div>
    </Container>
  );
}
