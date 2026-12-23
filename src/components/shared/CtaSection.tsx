import { ButtonLink } from "@/components/ui/Button";
import { Container } from "./Layout";

interface Props {
  title?: string;
  text?: string;
  href?: string;
  label?: string;
}

export function CtaSection({
  title = "Talk through your options",
  text = "Tell us your results, budget and interests. We will help you work out what is realistic.",
  href = "/book-consultation",
  label = "Book a consultation",
}: Props) {
  return (
    <section className="bg-primary py-section text-white">
      <Container className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="text-3xl text-white md:text-4xl">{title}</h2>
          <p className="mt-3 text-slate-200">{text}</p>
        </div>
        <ButtonLink href={href} variant="highlight">
          {label}
        </ButtonLink>
      </Container>
    </section>
  );
}
