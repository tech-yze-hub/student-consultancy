import { Check } from "lucide-react";
import { ResponsiveImage } from "@/components/shared/ResponsiveImage";
import { Container } from "@/components/shared/Layout";
import { ButtonLink } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="bg-primary text-white">
      <Container className="grid gap-8 pt-10 md:grid-cols-[1.15fr_1fr] md:items-end md:pt-16">
        <div className="pb-2 md:pb-16">
          <h1 className="text-4xl text-white sm:text-5xl lg:text-6xl">
            Your gateway to higher education in Cyprus
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-200">
            Explore universities, discover courses, understand study costs, and receive expert
            guidance for your journey to Cyprus.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/universities" variant="highlight">
              Explore universities
            </ButtonLink>
            <ButtonLink href="/book-consultation" variant="secondary">
              Book free consultation
            </ButtonLink>
          </div>
          <ul className="mt-7 flex flex-col gap-2 text-sm text-slate-200 sm:flex-row sm:gap-6">
            {["Costs shown itemised", "No visa promises", "Guidance from Bangladesh"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check size={16} aria-hidden="true" className="text-highlight" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        {/* The arched window is the site's signature shape. */}
        <ResponsiveImage
          src="/images/hero/coast.webp"
          alt="Illustration of white buildings and cypress trees beside the Mediterranean"
          width={800}
          height={1000}
          preload
          sizes="(min-width: 768px) 520px, 100vw"
          className="arch mx-auto aspect-[4/5] w-full max-w-sm object-cover md:max-w-none"
        />
      </Container>
    </section>
  );
}
