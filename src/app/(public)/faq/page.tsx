import { Directory } from "@/components/shared/Directory";
import { toOptions } from "@/components/shared/FilterForm";
import { PageHeading } from "@/components/shared/PageHeading";
import { EmptyState, FaqAccordion } from "@/components/shared/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { faqCategories, faqs } from "@/data/faqs";
import { pageMetadata } from "@/lib/seo";
import { param, type SearchParams } from "@/lib/utils";

export const metadata = pageMetadata(
  "Frequently asked questions",
  "Answers about admissions, fees, scholarships, visas and our services.",
  "/faq",
);

export default async function FaqPage({ searchParams }: { searchParams: SearchParams }) {
  const raw = await searchParams;
  const values = { q: param(raw.q), category: param(raw.category) };
  const q = values.q.toLowerCase();
  const matches = faqs.filter(
    (f) =>
      (!q || `${f.question} ${f.answer}`.toLowerCase().includes(q)) &&
      (!values.category || f.category === values.category),
  );
  const fields = [
    { name: "q", label: "Search questions", type: "search" as const },
    { name: "category", label: "Category", options: toOptions(faqCategories) },
  ];
  return (
    <>
      <PageHeading title="Questions and answers" crumbs={[{ label: "Questions and answers" }]} />
      <Directory path="/faq" fields={fields} values={values} total={matches.length} noun="question">
        {matches.length ? (
          <FaqAccordion items={matches} />
        ) : (
          <EmptyState
            title="No answers found"
            text="Try another word, or ask us directly."
            action={<ButtonLink href="/contact">Contact us</ButtonLink>}
          />
        )}
      </Directory>
    </>
  );
}
