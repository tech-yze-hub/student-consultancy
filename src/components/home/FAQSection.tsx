import { Section } from "@/components/shared/Layout";
import { FaqAccordion } from "@/components/shared/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { faqs } from "@/data/faqs";

export function FAQSection() {
  return (
    <Section
      title="Common questions"
      action={
        <ButtonLink href="/faq" variant="secondary">
          All questions
        </ButtonLink>
      }
    >
      <FaqAccordion items={faqs.filter((_, i) => [2, 6, 8, 9, 12].includes(i))} />
    </Section>
  );
}
