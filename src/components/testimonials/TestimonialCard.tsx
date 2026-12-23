import { VideoPlayer } from "@/components/gallery/VideoPlayer";
import { ResponsiveImage } from "@/components/shared/ResponsiveImage";
import type { Testimonial } from "@/types/content";

export function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <figure className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-5">
      {item.youtubeId && (
        <VideoPlayer
          youtubeId={item.youtubeId}
          poster="/images/gallery/event.webp"
          title={`${item.name} video testimonial`}
        />
      )}
      <blockquote className="font-display text-lg">“{item.quote}”</blockquote>
      <figcaption className="mt-auto flex items-center gap-3 text-sm">
        {item.image ? (
          <ResponsiveImage
            src={item.image}
            alt=""
            width={48}
            height={48}
            className="arch size-12 object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="arch flex size-12 shrink-0 items-end justify-center bg-accent-soft pb-2 font-bold"
          >
            {item.name.at(-1)}
          </span>
        )}
        <span>
          <strong>{item.name}</strong> (fictional)
          <br />
          {item.course}, {item.university}
          <br />
          {item.intake} intake
        </span>
      </figcaption>
    </figure>
  );
}
