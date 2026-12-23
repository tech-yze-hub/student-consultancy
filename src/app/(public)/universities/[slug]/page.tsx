import { notFound } from "next/navigation";
import { CourseCard } from "@/components/courses/CourseCard";
import { PhotoGrid } from "@/components/gallery/PhotoGrid";
import { CtaSection } from "@/components/shared/CtaSection";
import { Container, Section } from "@/components/shared/Layout";
import { PageHeading } from "@/components/shared/PageHeading";
import { ResponsiveImage } from "@/components/shared/ResponsiveImage";
import { UniversityCard } from "@/components/universities/UniversityCard";
import { UniversityProfile } from "@/components/universities/UniversityProfile";
import { UniversitySidebar } from "@/components/universities/UniversitySidebar";
import { courseRepository, universityRepository } from "@/lib/repositories";
import { pageMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await universityRepository.list()).map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: Props) {
  const u = await universityRepository.findBySlug((await params).slug);
  return u
    ? pageMetadata(u.seo.title, u.seo.description, `/universities/${u.slug}`, u.coverImage)
    : {};
}

export default async function UniversityPage({ params }: Props) {
  const university = await universityRepository.findBySlug((await params).slug);
  if (!university) notFound();
  const [courses, all] = await Promise.all([courseRepository.list(), universityRepository.list()]);
  const own = courses.filter((c) => c.universityId === university.id);
  const related = all.filter((u) => u.id !== university.id).slice(0, 3);

  return (
    <>
      <PageHeading
        title={university.name}
        intro={`${university.city}, ${university.country}`}
        crumbs={[{ label: "Universities", href: "/universities" }, { label: university.name }]}
      >
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <ResponsiveImage
            src={university.logo}
            alt={`${university.name} placeholder logo`}
            width={56}
            height={56}
            className="rounded-md"
          />
          <a
            href={university.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-2 font-semibold text-accent underline"
          >
            Official website
          </a>
          <a href="#courses" className="inline-block py-2 font-semibold text-accent underline">
            See {own.length} courses
          </a>
        </div>
      </PageHeading>
      <Container className="py-8">
        <ResponsiveImage
          src={university.coverImage}
          alt={`Illustration for ${university.name}`}
          width={900}
          height={600}
          preload
          sizes="(min-width: 1200px) 1136px, 100vw"
          className="h-56 w-full rounded-lg object-cover md:h-80"
        />
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_20rem] lg:items-start">
          {/* The summary comes first on phones and becomes a sticky sidebar on desktop. */}
          <div className="lg:sticky lg:top-24 lg:order-2">
            <UniversitySidebar university={university} />
          </div>
          <div className="min-w-0">
            <UniversityProfile university={university} courses={own} />
            <h2 className="mt-10 mb-4 text-2xl">Gallery</h2>
            <PhotoGrid
              photos={university.gallery.map((src, i) => ({
                id: src,
                src,
                caption: `${university.name}: placeholder image ${i + 1}`,
              }))}
            />
          </div>
        </div>
      </Container>
      <Section
        id="courses"
        className="scroll-mt-16 bg-secondary"
        title={`Courses at ${university.name}`}
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {own.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </Section>
      <Section title="Other universities">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((u) => (
            <UniversityCard key={u.id} university={u} />
          ))}
        </div>
      </Section>
      <CtaSection
        href={`/book-consultation?university=${university.id}`}
        label="Request a consultation"
      />
    </>
  );
}
