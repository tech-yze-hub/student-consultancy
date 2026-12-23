import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/shared/Layout";
import { DesktopNav } from "./DesktopNav";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface text-primary">
      <Container className="flex h-16 items-center justify-between gap-3 max-xs:px-3">
        <Logo />
        <DesktopNav />
        <div className="flex items-center gap-2">
          <ButtonLink href="/book-consultation" className="hidden whitespace-nowrap sm:inline-flex">
            Book consultation
          </ButtonLink>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
