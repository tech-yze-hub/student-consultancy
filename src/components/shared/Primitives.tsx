import type { ReactNode } from "react";
import { formatMoney } from "@/lib/currency";
import { cn } from "@/lib/utils";

export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "accent" | "warning";
}) {
  const tones = {
    neutral: "bg-secondary text-primary",
    accent: "bg-accent-soft text-primary",
    warning: "bg-amber-100 text-amber-950",
  };
  return (
    <span className={cn("inline-block rounded-sm px-2 py-0.5 text-sm font-medium", tones[tone])}>
      {children}
    </span>
  );
}

/** Amounts are stored in EUR. */
export function Price({
  amount,
  per,
  className,
}: {
  amount: number;
  per?: string;
  className?: string;
}) {
  return (
    <span className={cn("font-semibold text-primary tabular-nums", className)}>
      {formatMoney(amount)}
      {per && <span className="font-normal text-muted"> per {per}</span>}
    </span>
  );
}

export function InfoCard({
  title,
  children,
  icon,
  className,
}: {
  title: string;
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-lg border border-border bg-surface p-5", className)}>
      {icon && <div className="mb-3 text-accent">{icon}</div>}
      <h3 className="text-xl">{title}</h3>
      <div className="mt-2 text-muted">{children}</div>
    </div>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5 marker:text-accent">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function DemoNotice({ children }: { children?: ReactNode }) {
  return (
    <p className="rounded-md border-l-4 border-highlight bg-amber-50 p-4 text-sm text-amber-950">
      {children ??
        "Fees, intakes and requirements shown here are demonstration data. Confirm every detail with the university before making a decision."}
    </p>
  );
}

export function EmptyState({
  title,
  text,
  action,
}: {
  title: string;
  text: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-dashed border-border bg-surface p-8 text-center">
      <h2 className="text-2xl">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-muted">{text}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Timeline({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-x-10 md:grid-cols-2">
      {steps.map((step, i) => (
        <li key={step.title} className="flex gap-4 border-t border-border py-5">
          <span aria-hidden="true" className="font-display text-2xl text-accent tabular-nums">
            {i + 1}
          </span>
          <div>
            <h3 className="text-xl">{step.title}</h3>
            <p className="mt-1 text-muted">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function FaqAccordion({
  items,
}: {
  items: { id: string; question: string; answer: string }[];
}) {
  return (
    <div className="divide-y divide-border rounded-lg border border-border bg-surface">
      {items.map((item) => (
        <details key={item.id} className="group px-5">
          <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-3 font-semibold text-primary">
            {item.question}
            <span aria-hidden="true" className="text-2xl text-accent group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="pb-4 text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
