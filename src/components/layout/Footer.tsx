import Link from "next/link";
import { Container } from "@/components/shared/Layout";
import { footerNav, legalNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  const { contact } = siteConfig;
  return (
    <footer className="border-t border-border bg-surface pt-12 pb-28 text-sm md:pb-10">
      <Container>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="text-primary">
              <Logo />
            </div>
            <p className="mt-3 max-w-sm text-muted">{siteConfig.description}</p>
            <address className="mt-4 text-muted not-italic">
              {contact.address}
              <br />
              <a className="inline-block py-2 underline" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
              <br />
              {contact.phone} (placeholder)
            </address>
            <p className="mt-3 text-muted">{contact.hours.join(". ")}.</p>
          </div>
          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="text-lg">{group.title}</h2>
              <ul className="mt-2">
                {group.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-block py-2 hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
          <ul className="flex flex-wrap gap-x-4">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-2 underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <SocialLinks />
          <a href="#top" className="inline-block py-2 font-semibold underline">
            Back to top
          </a>
        </div>
      </Container>
    </footer>
  );
}
