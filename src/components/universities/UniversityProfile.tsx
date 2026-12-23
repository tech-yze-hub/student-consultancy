import type { ReactNode } from "react";
import { BulletList, DemoNotice, Price } from "@/components/shared/Primitives";
import type { CourseWithUniversity } from "@/types/course";
import type { UniversitySummary } from "@/types/university";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-border py-6 first:border-t-0 first:pt-0">
      <h2 className="mb-3 text-2xl">{title}</h2>
      {children}
    </section>
  );
}

export function UniversityProfile({
  university: u,
  courses,
}: {
  university: UniversitySummary;
  courses: CourseWithUniversity[];
}) {
  const fees = courses.map((c) => c.fees.tuitionPerYear);
  const awards = [
    ...new Map(courses.flatMap((c) => c.scholarships).map((s) => [s.id, s])).values(),
  ];
  return (
    <>
      <DemoNotice />
      <div className="mt-6">
        <Block title="Overview">
          <p>{u.description}</p>
        </Block>
        <Block title="Academic information">
          <p>
            Established {u.establishedYear} (verify). Subjects listed here:{" "}
            {u.categories.join(", ")}. Study levels: {u.studyLevels.join(", ")}.
          </p>
          <h3 className="mt-4 mb-1 text-lg">Accreditation</h3>
          {u.accreditations.length ? (
            <BulletList items={u.accreditations} />
          ) : (
            <p>
              Not yet verified for this website. Check the official recognition status before
              applying.
            </p>
          )}
        </Block>
        <Block title="Admission requirements">
          <BulletList items={u.admissionRequirements} />
        </Block>
        <Block title="English language requirements">
          <BulletList items={u.languageRequirements} />
        </Block>
        <Block title="Intakes">
          <p>{u.availableIntakes.join(", ")}</p>
        </Block>
        <Block title="Tuition and scholarships">
          <p>
            Sample annual tuition ranges from <Price amount={Math.min(...fees)} /> to{" "}
            <Price amount={Math.max(...fees)} />.
          </p>
          <ul className="mt-3 space-y-2">
            {awards.map((s) => (
              <li key={s.id}>
                <strong>{s.name}:</strong> {s.conditions}
              </li>
            ))}
          </ul>
        </Block>
        <Block title="Accommodation">
          <p>{u.accommodation}</p>
        </Block>
        <Block title="Campus facilities">
          <BulletList items={u.facilities} />
        </Block>
      </div>
    </>
  );
}
