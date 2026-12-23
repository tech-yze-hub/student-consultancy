import { Section } from "@/components/shared/Layout";
import { ButtonLink } from "@/components/ui/Button";

const costs = [
  ["Tuition fees", "Charged each academic year. Varies by course and university."],
  ["Accommodation", "Monthly rent, plus a deposit in most cases."],
  ["Living expenses", "Food, transport, phone and study materials."],
  ["Application expenses", "Application, registration, visa and documents."],
  ["Consultancy fees", "Our service charge, listed separately."],
];

export function StudyCostOverview() {
  return (
    <Section
      title="What studying costs"
      intro="Budget for all five parts, not tuition alone."
      action={<ButtonLink href="/cost-calculator">Open cost calculator</ButtonLink>}
    >
      <dl className="divide-y divide-border border-y border-border">
        {costs.map(([term, text]) => (
          <div key={term} className="grid gap-1 py-4 md:grid-cols-[18rem_1fr]">
            <dt className="font-display text-xl text-primary">{term}</dt>
            <dd className="text-muted">{text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
