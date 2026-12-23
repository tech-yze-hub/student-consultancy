import { CtaSection } from "@/components/shared/CtaSection";
import { Section } from "@/components/shared/Layout";
import { PageHeading } from "@/components/shared/PageHeading";
import { BulletList, Price, Timeline } from "@/components/shared/Primitives";
import { processSteps } from "@/data/content";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Consultancy services",
  "What we help with, what is included and what is not.",
  "/services",
);

export default function ServicesPage() {
  return (
    <>
      <PageHeading
        title="Our services"
        intro="Support from first counselling to arrival. Admission and visas are decided by universities and authorities, not by us."
        crumbs={[{ label: "Services" }]}
      />
      <Section title="Service charge">
        <p className="max-w-2xl">
          The sample consultancy charge is <Price amount={500} />, paid once. University,
          government, translation and travel costs are separate. No tiered packages are configured.
          Ask for the current charge in writing.
        </p>
      </Section>
      <Section className="bg-surface" title="What each service covers">
        <div className="grid gap-5 lg:grid-cols-2">
          {services.map((s) => (
            <article
              key={s.id}
              id={s.id}
              className="scroll-mt-20 rounded-lg border border-border p-5"
            >
              <h3 className="text-2xl">{s.title}</h3>
              <p className="mt-2 text-muted">{s.description}</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <h4 className="mb-1 font-semibold">Included</h4>
                  <BulletList items={s.included} />
                </div>
                <div>
                  <h4 className="mb-1 font-semibold">Not included</h4>
                  <BulletList items={s.excluded} />
                </div>
              </div>
              <p className="mt-4 text-sm font-semibold">Charge: {s.charge}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section title="How it works">
        <Timeline steps={processSteps} />
      </Section>
      <CtaSection />
    </>
  );
}
