import { Section } from "@/components/shared/Layout";
import { reasons } from "@/data/content";

export function WhyChooseUs() {
  return (
    <Section title="Why choose our consultancy?">
      <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((r) => (
          <li key={r.title} className="border-l-2 border-highlight pl-4">
            <h3 className="text-xl">{r.title}</h3>
            <p className="text-muted">{r.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
