import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { Container } from "@/components/shared/Layout";
import { PageHeading } from "@/components/shared/PageHeading";
import { courseRepository, universityRepository } from "@/lib/repositories";
import { pageMetadata } from "@/lib/seo";
import { param, type SearchParams } from "@/lib/utils";

export const metadata = pageMetadata(
  "Book a consultation",
  "Request counselling about studying in Cyprus.",
  "/book-consultation",
);

export default async function ConsultationPage({ searchParams }: { searchParams: SearchParams }) {
  const raw = await searchParams;
  const [universities, courses] = await Promise.all([
    universityRepository.list(),
    courseRepository.list(),
  ]);
  // Only accept preselections that match real records.
  const course = courses.find((c) => c.slug === param(raw.course));
  const university =
    course?.universityId ?? universities.find((u) => u.id === param(raw.university))?.id ?? "";
  const quotation = param(raw.request) === "quotation";
  return (
    <>
      <PageHeading
        title={quotation ? "Request a quotation" : "Book a consultation"}
        intro="Tell us where you are now and what you would like to study."
        crumbs={[{ label: "Book a consultation" }]}
      />
      <Container className="max-w-3xl py-8">
        <ConsultationForm
          key={`${university}-${course?.slug ?? ""}`}
          universities={universities.map(({ id, name }) => ({ id, name }))}
          courses={courses.map((c) => ({
            slug: c.slug,
            title: c.title,
            universityId: c.universityId,
          }))}
          defaults={{
            university,
            course: course?.slug ?? "",
            studyLevel: course?.studyLevel ?? "",
          }}
        />
      </Container>
    </>
  );
}
