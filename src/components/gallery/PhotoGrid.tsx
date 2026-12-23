"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { ResponsiveImage } from "@/components/shared/ResponsiveImage";
import { Button } from "@/components/ui/Button";

interface Photo {
  id: string;
  src: string;
  caption: string;
}

export function PhotoGrid({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? undefined : photos[index];
  const move = (step: number) =>
    setIndex((i) => (i === null ? i : (i + step + photos.length) % photos.length));
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  };

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {photos.map((photo, i) => (
          <li key={photo.id}>
            <button
              type="button"
              className="block w-full overflow-hidden rounded-md"
              aria-label={`Open ${photo.caption}`}
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
            >
              <ResponsiveImage
                src={photo.src}
                alt=""
                width={1200}
                height={800}
                sizes="(min-width: 768px) 33vw, 50vw"
                className="aspect-[4/3] w-full object-cover"
              />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onKeyDown={onKeyDown}
        onClose={() => setIndex(null)}
        className="m-auto w-[min(60rem,96vw)] rounded-lg bg-surface p-3"
      >
        {current && (
          <figure>
            <div className="flex justify-end">
              <Button variant="ghost" onClick={() => dialog.current?.close()}>
                <X size={18} aria-hidden="true" /> Close
              </Button>
            </div>
            <ResponsiveImage
              src={current.src}
              alt={current.caption}
              width={1200}
              height={800}
              sizes="96vw"
              className="max-h-[65dvh] w-full object-contain"
            />
            <figcaption className="py-2 text-center" aria-live="polite">
              {current.caption} ({(index ?? 0) + 1} of {photos.length})
            </figcaption>
            <div className="flex justify-between">
              <Button variant="secondary" onClick={() => move(-1)}>
                <ChevronLeft size={18} aria-hidden="true" /> Previous
              </Button>
              <Button variant="secondary" onClick={() => move(1)}>
                Next <ChevronRight size={18} aria-hidden="true" />
              </Button>
            </div>
          </figure>
        )}
      </dialog>
    </>
  );
}
