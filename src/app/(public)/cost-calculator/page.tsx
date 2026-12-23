import { CostCalculator } from "@/components/cost-calculator/CostCalculator";
import { Container } from "@/components/shared/Layout";
import { PageHeading } from "@/components/shared/PageHeading";
import { courseRepository, universityRepository } from "@/lib/repositories";
import { pageMetadata } from "@/lib/seo";
import { param, type SearchParams } from "@/lib/utils";

export const metadata = pageMetadata(
  "Study cost calculator",
  "Estimate tuition, living and one-time costs for studying in Cyprus, in EUR or BDT.",
  "/cost-calculator",
);

export default async function CalculatorPage({ searchParams }: { searchParams: SearchParams }) {
  const selected = param((await searchParams).course);
  const [universities, courses] = await Promise.all([
    universityRepository.list(),
    courseRepository.list(),
  ]);
  // Send only the fields the calculator needs to the browser.
  const slim = courses.map(
    ({ slug, title, universityId, duration, durationUnit, intakes, fees, scholarships }) => ({
      slug,
      title,
      universityId,
      duration,
      durationUnit,
      intakes,
      fees,
      scholarships,
    }),
  );
  return (
    <>
      <PageHeading
        title="Cost calculator"
        intro="Choose a course, then adjust the living costs to match your plans."
        crumbs={[{ label: "Cost calculator" }]}
      />
      <Container className="py-8">
        <CostCalculator
          key={selected}
          universities={universities.map(({ id, name }) => ({ id, name }))}
          courses={slim}
          initialCourse={selected}
        />
      </Container>
    </>
  );
}
