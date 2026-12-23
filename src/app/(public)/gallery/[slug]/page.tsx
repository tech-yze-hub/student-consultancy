import { notFound } from "next/navigation";
import { PhotoGrid } from "@/components/gallery/PhotoGrid";
import { VideoPlayer } from "@/components/gallery/VideoPlayer";
import { Section } from "@/components/shared/Layout";
import { PageHeading } from "@/components/shared/PageHeading";
import { ButtonLink } from "@/components/ui/Button";
import { galleryRepository } from "@/lib/repositories";
import { pageMetadata } from "@/lib/seo";
import type { MediaItem } from "@/types/gallery";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await galleryRepository.list()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props) {
  const a = await galleryRepository.findBySlug((await params).slug);
  return a ? pageMetadata(a.title, a.description, `/gallery/${a.slug}`, a.coverImage) : {};
}

export default async function AlbumPage({ params }: Props) {
  const album = await galleryRepository.findBySlug((await params).slug);
  if (!album) notFound();
  const videos = album.items.filter(
    (i): i is Extract<MediaItem, { type: "video" }> => i.type === "video",
  );
  return (
    <>
      <PageHeading
        title={album.title}
        intro={album.description}
        crumbs={[{ label: "Gallery", href: "/gallery" }, { label: album.title }]}
      />
      <Section title="Photos">
        <PhotoGrid photos={album.items.filter((i) => i.type === "photo")} />
      </Section>
      {videos.length > 0 && (
        <Section className="bg-surface" title="Videos">
          <div className="grid gap-5 md:grid-cols-2">
            {videos.map((v) => (
              <figure key={v.id}>
                <VideoPlayer youtubeId={v.youtubeId} poster={v.src} title={v.caption} />
                <figcaption className="mt-2">{v.caption}</figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}
      <Section>
        <ButtonLink href="/gallery" variant="secondary">
          Back to all albums
        </ButtonLink>
      </Section>
    </>
  );
}
