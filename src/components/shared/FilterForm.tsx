import Form from "next/form";
import { Button, ButtonLink } from "@/components/ui/Button";

export interface FilterField {
  name: string;
  label: string;
  type?: "search" | "select";
  options?: { value: string; label: string }[];
}

interface Props {
  action: string;
  fields: FilterField[];
  values: Record<string, string>;
  submitLabel?: string;
}

/** A GET form: filter state lives in the URL and it works before JavaScript loads. */
export function FilterForm({ action, fields, values, submitLabel = "Apply filters" }: Props) {
  return (
    // The key resets uncontrolled inputs when the URL changes.
    <Form key={JSON.stringify(values)} action={action} className="space-y-4">
      {fields.map((field) => (
        <label key={field.name} className="block text-sm font-semibold">
          {field.label}
          {field.type === "search" ? (
            <input
              type="search"
              name={field.name}
              defaultValue={values[field.name]}
              maxLength={100}
              className="field mt-1 font-normal"
            />
          ) : (
            <select
              name={field.name}
              defaultValue={values[field.name]}
              className="field mt-1 font-normal"
            >
              <option value="">{field.name === "sort" ? "Default (name)" : "Any"}</option>
              {field.options?.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          )}
        </label>
      ))}
      <Button type="submit" className="w-full">
        {submitLabel}
      </Button>
      <ButtonLink href={action} variant="ghost" className="w-full">
        Clear all filters
      </ButtonLink>
    </Form>
  );
}

export const toOptions = (values: (string | number)[]) =>
  [...new Set(values.map(String))].map((value) => ({ value, label: value }));

export const feeOptions = [5000, 7000, 8000, 9000, 11000].map((v) => ({
  value: String(v),
  label: `Up to €${v.toLocaleString("en-US")}`,
}));
