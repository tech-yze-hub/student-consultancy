"use client";

import { useState } from "react";
import { Toast } from "@/components/shared/Toast";
import { Button, buttonVariants } from "@/components/ui/Button";

export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [notice, setNotice] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setNotice("Link copied");
    } catch {
      setNotice("Copy failed. Use the address bar instead.");
    }
  };
  const external = (href: string, label: string) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonVariants({ variant: "secondary" })}
    >
      {label}
    </a>
  );
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Share this article" role="group">
      {external(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
        "Share on Facebook",
      )}
      {external(
        `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
        "Share on WhatsApp",
      )}
      <Button variant="secondary" onClick={copy}>
        Copy link
      </Button>
      <Toast message={notice} onDone={() => setNotice("")} />
    </div>
  );
}
