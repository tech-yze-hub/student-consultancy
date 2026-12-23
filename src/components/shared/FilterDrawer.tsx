"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";

/** A modal drawer on small screens. From `lg` up the same content is a sidebar. */
export function FilterDrawer({
  children,
  activeCount,
}: {
  children: ReactNode;
  activeCount: number;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <div>
      <Button
        variant="secondary"
        className="w-full lg:hidden"
        onClick={() => ref.current?.showModal()}
      >
        <SlidersHorizontal size={18} aria-hidden="true" />
        Filters{activeCount > 0 ? ` (${activeCount} active)` : ""}
      </Button>
      <dialog
        ref={ref}
        aria-label="Filters"
        className="m-0 ml-auto h-dvh max-h-none w-[min(22rem,100%)] overflow-y-auto bg-surface p-5 lg:static lg:m-0 lg:block lg:h-auto lg:w-full lg:rounded-lg lg:border lg:border-border"
      >
        <Button
          variant="ghost"
          className="mb-2 px-0 lg:hidden"
          onClick={() => ref.current?.close()}
        >
          <X size={18} aria-hidden="true" /> Close filters
        </Button>
        {/* Submitting navigates, so close the drawer as it happens. */}
        <div onSubmit={() => ref.current?.close()}>{children}</div>
      </dialog>
    </div>
  );
}
