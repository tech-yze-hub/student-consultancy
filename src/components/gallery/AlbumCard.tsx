import Link from "next/link";
import { ResponsiveImage } from "@/components/shared/ResponsiveImage";
import { formatDate } from "@/lib/utils";
import type { GalleryAlbum } from "@/types/gallery";

export function AlbumCard({ album }: { album: GalleryAlbum }) {
  return (
    <Link
      href={`/gallery/${album.slug}`}
      className="block overflow-hidden rounded-lg border border-border bg-surface hover:border-accent"
    >
      <ResponsiveImage
        src={album.coverImage}
        alt=""
        width={1200}
        height={800}
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
        className="aspect-[3/2] w-full object-cover"
      />
      <div className="p-4">
        <h3 className="text-xl">{album.title}</h3>
        <p className="text-sm text-muted">
          {album.category}. {album.items.length} items. {formatDate(album.date)}.
        </p>
      </div>
    </Link>
  );
}
