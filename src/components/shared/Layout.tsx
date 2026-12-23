import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mx-auto w-full max-w-page px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}

interface SectionProps {
  title?: string;
  intro?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  id?: string;
}

/** Page section with an optional heading row. */
export function Section({ title, intro, action, children, className, id }: SectionProps) {
  return (
    <section id={id} className={cn("py-section", className)}>
      <Container>
        {title && (
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl">{title}</h2>
              {intro && <p className="mt-3 text-muted">{intro}</p>}
            </div>
            {action}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
