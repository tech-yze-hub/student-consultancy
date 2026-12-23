"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

const linkClass =
  "flex min-h-11 items-center font-medium aria-[current=page]:text-accent aria-[current=page]:underline";

/** Native <dialog> provides focus trapping, focus return and Escape to close. */
export function MobileNav() {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const close = () => ref.current?.close();
  const link = (href: string, label: string) => (
    <Link
      href={href}
      onClick={close}
      className={linkClass}
      aria-current={pathname === href ? "page" : undefined}
    >
      {label}
    </Link>
  );

  return (
    <div className="xl:hidden">
      <Button
        variant="secondary"
        className="px-3"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
      >
        <Menu size={22} aria-hidden="true" />
      </Button>
      <dialog
        ref={ref}
        aria-label="Menu"
        className="m-0 ml-auto h-dvh max-h-none w-[min(22rem,100%)] overflow-y-auto bg-surface p-5"
      >
        <Button variant="secondary" className="px-3" aria-label="Close menu" onClick={close}>
          <X size={22} aria-hidden="true" />
        </Button>
        <nav aria-label="Mobile" className="mt-4">
          <ul className="divide-y divide-border">
            {mainNav.map((item) => (
              <li key={item.label}>
                {item.children ? (
                  <details>
                    <summary className="flex min-h-11 items-center justify-between font-medium">
                      {item.label}
                      <span aria-hidden="true">+</span>
                    </summary>
                    <ul className="pl-4">
                      {item.children.map((c) => (
                        <li key={c.href}>{link(c.href, c.label)}</li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  link(item.href, item.label)
                )}
              </li>
            ))}
          </ul>
        </nav>
        <ButtonLink href="/book-consultation" onClick={close} className="mt-5 w-full">
          Book a consultation
        </ButtonLink>
        <p className="mt-5 text-sm">
          <a className="block py-2 underline" href={`mailto:${siteConfig.contact.email}`}>
            {siteConfig.contact.email}
          </a>
          <Link className="block py-2 underline" href="/contact" onClick={close}>
            All contact options
          </Link>
        </p>
      </dialog>
    </div>
  );
}
