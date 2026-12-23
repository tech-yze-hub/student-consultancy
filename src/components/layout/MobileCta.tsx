"use client";

import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";

const HIDDEN_ON = ["/book-consultation", "/contact"];

export function MobileCta() {
  if (HIDDEN_ON.includes(usePathname())) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-2 gap-2 border-t border-border bg-surface p-3 md:hidden">
      <ButtonLink href="/cost-calculator" variant="secondary">
        Estimate costs
      </ButtonLink>
      <ButtonLink href="/book-consultation">Get counselling</ButtonLink>
    </div>
  );
}
