import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image = "/images/hero/coast.webp",
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteConfig.name,
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/** Serialise structured data without allowing it to close the script tag. */
export function jsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
