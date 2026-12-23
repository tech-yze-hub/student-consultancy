import { CourseCard } from "@/components/courses/CourseCard";
import { Section } from "@/components/shared/Layout";
import { ButtonLink } from "@/components/ui/Button";
import { courseRepository } from "@/lib/repositories";

export async function PopularCourses() {
  const featured = (await courseRepository.list()).filter((c) => c.featured).slice(0, 6);
  return (
    <Section
      className="bg-secondary"
      title="Popular courses"
      action={
        <ButtonLink href="/courses" variant="secondary">
          View all courses
        </ButtonLink>
      }
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((c) => (
          <CourseCard key={c.id} course={c} />
        ))}
      </div>
    </Section>
  );
}
