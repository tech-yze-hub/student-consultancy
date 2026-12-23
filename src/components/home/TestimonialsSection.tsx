import { Section } from "@/components/shared/Layout";
import { TestimonialCard } from "@/components/testimonials/TestimonialCard";
import { ButtonLink } from "@/components/ui/Button";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <Section
      title="Student stories"
      intro="These are fictional examples that show the layout."
      action={
        <ButtonLink href="/success-stories" variant="secondary">
          More stories
        </ButtonLink>
      }
    >
      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.slice(0, 3).map((t) => (
          <TestimonialCard key={t.id} item={t} />
        ))}
      </div>
    </Section>
  );
}
