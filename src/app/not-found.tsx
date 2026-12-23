import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-lg px-4 py-24 text-center">
      <h1 className="text-4xl">Page not found</h1>
      <p className="mt-4 text-muted">This address does not match a page. It may have moved.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Go to homepage</ButtonLink>
        <ButtonLink href="/courses" variant="secondary">
          Browse courses
        </ButtonLink>
      </div>
    </main>
  );
}
