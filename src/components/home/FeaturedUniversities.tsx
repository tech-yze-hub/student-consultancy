import { Section } from "@/components/shared/Layout";
import { ButtonLink } from "@/components/ui/Button";
import { UniversityCard } from "@/components/universities/UniversityCard";
import { universityRepository } from "@/lib/repositories";

export async function FeaturedUniversities() {
  const featured = (await universityRepository.list()).filter((u) => u.featured);
  return (
    <Section
      title="Featured universities"
      action={
        <ButtonLink href="/universities" variant="secondary">
          View all universities
        </ButtonLink>
      }
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((u) => (
          <UniversityCard key={u.id} university={u} />
        ))}
      </div>
    </Section>
  );
}
