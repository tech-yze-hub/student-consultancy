import { ApplicationTimeline } from "@/components/home/ApplicationTimeline";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { CtaSection } from "@/components/shared/CtaSection";
import { Section } from "@/components/shared/Layout";
import { PageHeading } from "@/components/shared/PageHeading";
import { InfoCard } from "@/components/shared/Primitives";
import { team } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "About us",
  "A Bangladesh-based consultancy focused on study in Cyprus.",
  "/about",
);

const values = [
  ["Honesty", "We say what is confirmed, what is estimated and what we do not know."],
  ["Clarity", "Costs and steps are written down."],
  ["Care", "Your goals and budget come first."],
];

export default function AboutPage() {
  return (
    <>
      <PageHeading
        title="About us"
        intro="We are a student consultancy in Bangladesh, and Cyprus is the only destination we work on."
        crumbs={[{ label: "About us" }]}
      />
      <Section title="Our purpose">
        <div className="grid gap-4 md:grid-cols-3">
          <InfoCard title="Mission">
            Help students make informed decisions about studying in Cyprus.
          </InfoCard>
          <InfoCard title="Vision">Study-abroad advice that families can check and trust.</InfoCard>
          <InfoCard title="Our approach">
            Listen first, compare options openly, then prepare each application carefully.
          </InfoCard>
        </div>
      </Section>
      <Section className="bg-surface" title="Core values">
        <div className="grid gap-4 md:grid-cols-3">
          {values.map(([t, d]) => (
            <InfoCard key={t} title={t ?? ""}>
              {d}
            </InfoCard>
          ))}
        </div>
      </Section>
      <WhyChooseUs />
      <Section title="Our team" intro="Editable sample profiles.">
        <div className="grid gap-4 md:grid-cols-3">
          {team.map((m) => (
            <InfoCard key={m.role} title={m.role}>
              {m.text}
            </InfoCard>
          ))}
        </div>
      </Section>
      <ApplicationTimeline />
      <CtaSection />
    </>
  );
}
