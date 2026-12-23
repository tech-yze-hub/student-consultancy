"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type KeyboardEvent } from "react";
import { mainNav } from "@/config/navigation";
import { cn } from "@/lib/utils";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);
const itemClass =
  "flex min-h-11 items-center gap-1 px-2.5 text-[0.95rem] font-medium hover:text-accent";
const activeClass = "text-accent underline decoration-2 underline-offset-8";

export function DesktopNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);

  const onKeyDown = (event: KeyboardEvent<HTMLLIElement>) => {
    if (event.key !== "Escape" || !open) return;
    setOpen(null);
    event.currentTarget.querySelector("button")?.focus();
  };

  return (
    <nav aria-label="Main" className="hidden xl:block">
      <ul className="flex items-center">
        {mainNav.map((item) =>
          item.children ? (
            <li
              key={item.label}
              className="relative"
              onKeyDown={onKeyDown}
              onMouseLeave={() => setOpen(null)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null);
              }}
            >
              <button
                type="button"
                aria-expanded={open === item.label}
                className={cn(
                  itemClass,
                  item.children.some((c) => isActive(pathname, c.href)) && activeClass,
                )}
                onClick={() => setOpen(open === item.label ? null : item.label)}
              >
                {item.label}
                <ChevronDown size={16} aria-hidden="true" />
              </button>
              {open === item.label && (
                <ul className="absolute top-full left-0 z-20 w-60 rounded-md border border-border bg-surface p-2 shadow-raised">
                  {item.children.map((c) => (
                    <li key={c.href}>
                      <Link
                        href={c.href}
                        className={cn(itemClass, pathname === c.href && "bg-secondary")}
                        onClick={() => setOpen(null)}
                      >
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ) : (
            <li key={item.label}>
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={cn(itemClass, isActive(pathname, item.href) && activeClass)}
              >
                {item.label}
              </Link>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}
