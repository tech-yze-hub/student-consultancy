import Form from "next/form";
import { toOptions } from "@/components/shared/FilterForm";
import { Container } from "@/components/shared/Layout";
import { Button } from "@/components/ui/Button";
import { courseRepository, universityRepository } from "@/lib/repositories";

export async function UniversitySearch() {
  const [universities, courses] = await Promise.all([
    universityRepository.list(),
    courseRepository.list(),
  ]);
  const fields = [
    {
      name: "university",
      label: "University",
      any: "Any university",
      options: universities.map((u) => ({ value: u.id, label: u.name })),
    },
    {
      name: "level",
      label: "Study level",
      any: "Any level",
      options: toOptions(courses.map((c) => c.studyLevel)),
    },
    {
      name: "category",
      label: "Subject",
      any: "Any subject",
      options: toOptions(courses.map((c) => c.category).sort()),
    },
    {
      name: "intake",
      label: "Intake",
      any: "Any intake",
      options: toOptions(courses.flatMap((c) => c.intakes)),
    },
  ];
  return (
    <section aria-label="Find a course" className="border-b border-border bg-surface py-6">
      <Container>
        <Form
          action="/courses"
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(4,1fr)_auto] lg:items-end"
        >
          {fields.map((f) => (
            <label key={f.name} className="text-sm font-semibold">
              {f.label}
              <select name={f.name} className="field mt-1 font-normal">
                <option value="">{f.any}</option>
                {f.options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          ))}
          <Button type="submit" className="sm:col-span-2 lg:col-span-1">
            Search courses
          </Button>
        </Form>
      </Container>
    </section>
  );
}
