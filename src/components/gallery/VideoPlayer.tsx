"use client";

import { Play } from "lucide-react";
import { useState } from "react";
import { ResponsiveImage } from "@/components/shared/ResponsiveImage";

/** Nothing is requested from YouTube until the visitor presses play. */
export function VideoPlayer({
  youtubeId,
  poster,
  title,
}: {
  youtubeId: string;
  poster: string;
  title: string;
}) {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <iframe
        className="aspect-video w-full rounded-lg"
        src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?autoplay=1`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    );
  }
  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="relative block w-full overflow-hidden rounded-lg"
    >
      <ResponsiveImage
        src={poster}
        alt=""
        width={1200}
        height={800}
        sizes="(min-width: 768px) 50vw, 100vw"
        className="aspect-video w-full object-cover"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-primary/40">
        <span className="flex min-h-11 items-center gap-2 rounded-md bg-surface px-4 font-semibold text-primary">
          <Play size={18} aria-hidden="true" /> Play video<span className="sr-only">: {title}</span>
        </span>
      </span>
    </button>
  );
}
