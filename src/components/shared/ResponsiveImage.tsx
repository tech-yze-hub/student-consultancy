"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/** next/image with a local fallback if the source fails to load. */
export function ResponsiveImage({ src, alt, ...props }: ImageProps) {
  const [failed, setFailed] = useState<ImageProps["src"] | null>(null);
  return (
    <Image
      {...props}
      alt={alt}
      src={failed === src ? "/images/placeholders/fallback.webp" : src}
      onError={() => setFailed(src)}
    />
  );
}
