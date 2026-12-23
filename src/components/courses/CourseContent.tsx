import { BulletList } from "@/components/shared/Primitives";
import type { Course } from "@/types/course";

export function CourseContent({ course: c }: { course: Course }) {
  const lists: [string, string[]][] = [
    ["What you will learn", c.learningOutcomes],
    ["Course modules", c.modules],
    ["Academic requirements", c.admissionRequirements],
    ["English language requirements", c.languageRequirements],
    ["Required documents", c.requiredDocuments],
    ["Application deadlines", c.applicationDeadlines.map((d) => d.note)],
    ["Career opportunities", c.careerOpportunities],
  ];
  return (
    <>
      <h2 className="text-2xl">Course overview</h2>
      <p className="mt-3">{c.description}</p>
      {lists.map(([title, items]) => (
        <section key={title} className="mt-6 border-t border-border pt-6">
          <h2 className="mb-3 text-2xl">{title}</h2>
          <BulletList items={items} />
        </section>
      ))}
    </>
  );
}
