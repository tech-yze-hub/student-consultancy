import { Section } from "@/components/shared/Layout";
import { PageHeading } from "@/components/shared/PageHeading";
import { DemoNotice } from "@/components/shared/Primitives";
import { TestimonialCard } from "@/components/testimonials/TestimonialCard";
import { testimonials } from "@/data/testimonials";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Success stories",
  "Sample student stories.",
  "/success-stories",
);

export default function SuccessStoriesPage() {
  return (
    <>
      <PageHeading title="Success stories" crumbs={[{ label: "Success stories" }]} />
      <Section>
        <DemoNotice>
          Every person and quote on this page is fictional. Replace them only with real stories you
          have permission to publish.
        </DemoNotice>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} item={t} />
          ))}
        </div>
      </Section>
    </>
  );
}
