import Link from "next/link";
import { Section } from "@/components/shared/Layout";
import { InfoCard } from "@/components/shared/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { services } from "@/data/services";

export function ServicesSection() {
  return (
    <Section
      className="bg-surface"
      title="How we help"
      action={
        <ButtonLink href="/services" variant="secondary">
          All services
        </ButtonLink>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <InfoCard key={s.id} title={s.title}>
            <p>{s.summary}</p>
            <Link
              href={`/services#${s.id}`}
              className="inline-flex min-h-11 items-center font-semibold text-accent underline"
            >
              What is included<span className="sr-only"> in {s.title}</span>
            </Link>
          </InfoCard>
        ))}
      </div>
    </Section>
  );
}
