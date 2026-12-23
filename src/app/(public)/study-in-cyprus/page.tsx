import { CourseCard } from "@/components/courses/CourseCard";
import { CtaSection } from "@/components/shared/CtaSection";
import { Section } from "@/components/shared/Layout";
import { PageHeading } from "@/components/shared/PageHeading";
import { DemoNotice, FaqAccordion, InfoCard } from "@/components/shared/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { UniversityCard } from "@/components/universities/UniversityCard";
import { WhyCyprusSection } from "@/components/home/WhyCyprusSection";
import { faqs } from "@/data/faqs";
import { courseRepository, universityRepository } from "@/lib/repositories";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Study in Cyprus guide",
  "Education system, entry requirements, costs, accommodation and visa overview for Cyprus.",
  "/study-in-cyprus",
);

const topics = [
  [
    "Cyprus at a glance",
    "An island in the eastern Mediterranean and a member of the European Union. This guide and our services cover universities in the Republic of Cyprus.",
  ],
  [
    "Education system",
    "Public and private universities offer degrees. Check that both the university and the specific programme are officially recognised.",
  ],
  [
    "University options",
    "Universities are spread across cities including Nicosia, Limassol, Larnaca and Paphos.",
  ],
  [
    "Degree levels",
    "Foundation, diploma, bachelor, master and doctoral study, depending on the institution.",
  ],
  [
    "Admission requirements",
    "Usually transcripts and certificates, a passport, and meeting the course's entry level. Postgraduate courses need a relevant degree.",
  ],
  [
    "English language",
    "Proof of English is normally needed for courses taught in English. Accepted tests differ.",
  ],
  [
    "Tuition fees",
    "Our sample data ranges from about €4,800 to €10,500 per year. These are not official figures.",
  ],
  [
    "Living expenses",
    "Our sample estimate is about €620 a month including rent. Real costs depend on city and lifestyle.",
  ],
  [
    "Accommodation",
    "University halls where available, or shared private flats. Deposits are common.",
  ],
  [
    "Student visa",
    "You normally need an offer, complete documents and proof of funds before applying. Rules, fees and processing times change, so follow current official guidance. Approval is never guaranteed.",
  ],
  [
    "Intakes",
    "September is usually the main intake, with February and sometimes June for some courses.",
  ],
  [
    "Student life",
    "Warm weather, coastal towns and international student communities. Plan for transport, which can be limited in places.",
  ],
];

export default async function StudyInCyprusPage() {
  const [universities, courses] = await Promise.all([
    universityRepository.list(),
    courseRepository.list(),
  ]);
  return (
    <>
      <PageHeading
        title="Study in Cyprus"
        intro="What to know before you choose a course."
        crumbs={[{ label: "Study in Cyprus" }]}
      >
        <ButtonLink href="/cost-calculator" className="mt-5">
          Estimate your costs
        </ButtonLink>
      </PageHeading>
      <WhyCyprusSection />
      <Section className="bg-surface" title="Destination guide">
        <DemoNotice>
          Costs and requirements on this page are estimates that can change. Confirm them with
          official sources.
        </DemoNotice>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {topics.map(([t, d]) => (
            <InfoCard key={t} title={t ?? ""}>
              {d}
            </InfoCard>
          ))}
        </div>
      </Section>
      <Section title="Questions and answers">
        <FaqAccordion
          items={faqs.filter((f) =>
            ["Student visa", "Accommodation", "Tuition fees"].includes(f.category),
          )}
        />
      </Section>
      <Section className="bg-secondary" title="Universities to explore">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {universities.slice(0, 3).map((u) => (
            <UniversityCard key={u.id} university={u} />
          ))}
        </div>
      </Section>
      <Section title="Courses to explore">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses
            .filter((c) => c.featured)
            .slice(0, 3)
            .map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
        </div>
      </Section>
      <CtaSection />
    </>
  );
}
