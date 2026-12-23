import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Container } from "./Layout";

interface Props {
  title: string;
  intro?: string;
  crumbs: Crumb[];
  children?: ReactNode;
}

export function PageHeading({ title, intro, crumbs, children }: Props) {
  return (
    <div className="border-b border-border bg-surface">
      <Container className="py-8 md:py-12">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-3 text-4xl md:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-muted">{intro}</p>}
        {children}
      </Container>
    </div>
  );
}
