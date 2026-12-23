import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/blog/BlogCard";
import { CourseCard } from "@/components/courses/CourseCard";
import { CourseContent } from "@/components/courses/CourseContent";
import { CourseSidebar } from "@/components/courses/CourseSidebar";
import { FeeBreakdown } from "@/components/courses/FeeBreakdown";
import { Container, Section } from "@/components/shared/Layout";
import { PageHeading } from "@/components/shared/PageHeading";
import { Badge, DemoNotice } from "@/components/shared/Primitives";
import { ResponsiveImage } from "@/components/shared/ResponsiveImage";
import { blogRepository, courseRepository } from "@/lib/repositories";
import { pageMetadata } from "@/lib/seo";
import type { CourseWithUniversity } from "@/types/course";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await courseRepository.list()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const c = await courseRepository.findBySlug((await params).slug);
  return c
    ? pageMetadata(c.seo.title, c.seo.description, `/courses/${c.slug}`, c.university.coverImage)
    : {};
}

function Grid({ courses }: { courses: CourseWithUniversity[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((c) => (
        <CourseCard key={c.id} course={c} />
      ))}
    </div>
  );
}

export default async function CoursePage({ params }: Props) {
  const course = await courseRepository.findBySlug((await params).slug);
  if (!course) notFound();
  const others = (await courseRepository.list()).filter((c) => c.id !== course.id);
  const sameUniversity = others.filter((c) => c.universityId === course.universityId).slice(0, 3);
  const related = others
    .filter((c) => c.category === course.category && c.universityId !== course.universityId)
    .slice(0, 3);
  const posts = (await blogRepository.list())
    .filter((p) => ["Tuition Fees", "University Admissions"].includes(p.category))
    .slice(0, 3);

  return (
    <>
      <PageHeading
        title={course.title}
        crumbs={[{ label: "Courses", href: "/courses" }, { label: course.title }]}
      >
        <Link
          href={`/universities/${course.university.slug}`}
          className="mt-3 inline-flex min-h-11 items-center gap-2 underline"
        >
          <ResponsiveImage
            src={course.university.logo}
            alt=""
            width={32}
            height={32}
            className="rounded-sm"
          />
          {course.university.name}
        </Link>
        <p className="mt-2 flex flex-wrap gap-2">
          {[
            course.studyLevel,
            course.category,
            course.studyMode,
            `Taught in ${course.language}`,
          ].map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </p>
      </PageHeading>
      <Container className="grid gap-10 py-8 lg:grid-cols-[1fr_20rem] lg:items-start">
        <div className="lg:sticky lg:top-24 lg:order-2">
          <CourseSidebar course={course} />
        </div>
        <div className="min-w-0 space-y-10">
          <DemoNotice />
          <FeeBreakdown course={course} />
          <div>
            <CourseContent course={course} />
          </div>
        </div>
      </Container>
      {sameUniversity.length > 0 && (
        <Section className="bg-secondary" title={`More at ${course.university.name}`}>
          <Grid courses={sameUniversity} />
        </Section>
      )}
      {related.length > 0 && (
        <Section title={`Related ${course.category.toLowerCase()} courses`}>
          <Grid courses={related} />
        </Section>
      )}
      <Section className="bg-surface" title="Related articles">
        <div className="grid gap-5 md:grid-cols-3">
          {posts.map((p) => (
            <BlogCard key={p.id} post={p} />
          ))}
        </div>
      </Section>
    </>
  );
}
