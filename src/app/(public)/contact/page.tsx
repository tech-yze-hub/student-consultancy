import { ContactForm } from "@/components/forms/ContactForm";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { Container } from "@/components/shared/Layout";
import { PageHeading } from "@/components/shared/PageHeading";
import { InfoCard } from "@/components/shared/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Contact", "Office details and contact options.", "/contact");

export default function ContactPage() {
  const { contact } = siteConfig;
  return (
    <>
      <PageHeading
        title="Contact us"
        intro="The details below are placeholders until the agency adds its own."
        crumbs={[{ label: "Contact" }]}
      />
      <Container className="grid gap-8 py-8 lg:grid-cols-2">
        <div className="space-y-4">
          <InfoCard title="Office">
            <p>{contact.address}</p>
            <a
              className="inline-block py-2 text-accent underline"
              href={contact.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open directions in Google Maps
            </a>
          </InfoCard>
          <InfoCard title="Phone and email">
            <p>Phone: {contact.phone} (placeholder)</p>
            <p>
              WhatsApp:{" "}
              {contact.whatsapp ? (
                <a
                  className="underline"
                  href={`https://wa.me/${contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Message us
                </a>
              ) : (
                "number not yet configured"
              )}
            </p>
            <a className="inline-block py-2 text-accent underline" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </InfoCard>
          <InfoCard title="Office hours">
            {contact.hours.map((h) => (
              <p key={h}>{h}</p>
            ))}
          </InfoCard>
          <InfoCard title="Follow us">
            <SocialLinks />
          </InfoCard>
          <ButtonLink href="/book-consultation">Book a consultation</ButtonLink>
        </div>
        <div className="rounded-lg border border-border bg-surface p-5">
          <h2 className="mb-3 text-2xl">Send a message</h2>
          <ContactForm />
        </div>
      </Container>
    </>
  );
}
