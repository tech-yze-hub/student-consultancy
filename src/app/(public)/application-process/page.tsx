import { CtaSection } from "@/components/shared/CtaSection";
import { Section } from "@/components/shared/Layout";
import { PageHeading } from "@/components/shared/PageHeading";
import { BulletList, Timeline } from "@/components/shared/Primitives";
import { detailedSteps, documentChecklist } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Application process",
  "The steps from counselling to arrival in Cyprus, with a document checklist.",
  "/application-process",
);

export default function ApplicationProcessPage() {
  return (
    <>
      <PageHeading
        title="Application process"
        intro="Eleven steps from your first conversation to your first days in Cyprus."
        crumbs={[{ label: "Application process" }]}
      />
      <Section>
        <Timeline steps={detailedSteps} />
      </Section>
      <Section
        className="bg-surface"
        title="Document checklist"
        intro="Requirements differ by university and can change."
      >
        <BulletList items={documentChecklist} />
      </Section>
      <CtaSection />
    </>
  );
}
