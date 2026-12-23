import { Container } from "./Layout";
import { PageHeading } from "./PageHeading";
import { DemoNotice } from "./Primitives";

export function LegalPage({ title, sections }: { title: string; sections: [string, string][] }) {
  return (
    <>
      <PageHeading title={title} crumbs={[{ label: title }]} />
      <Container className="max-w-3xl py-8">
        <DemoNotice>
          Draft template. Have a qualified legal professional review it before publishing.
        </DemoNotice>
        {sections.map(([heading, text]) => (
          <section key={heading} className="mt-8">
            <h2 className="text-2xl">{heading}</h2>
            <p className="mt-2">{text}</p>
          </section>
        ))}
      </Container>
    </>
  );
}
