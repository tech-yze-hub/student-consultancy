import { AlbumCard } from "@/components/gallery/AlbumCard";
import { Section } from "@/components/shared/Layout";
import { ButtonLink } from "@/components/ui/Button";
import { galleryRepository } from "@/lib/repositories";

export async function GalleryPreview() {
  const albums = (await galleryRepository.list()).slice(0, 3);
  return (
    <Section
      title="From the gallery"
      action={
        <ButtonLink href="/gallery" variant="secondary">
          Open gallery
        </ButtonLink>
      }
    >
      <div className="grid gap-5 sm:grid-cols-3">
        {albums.map((a) => (
          <AlbumCard key={a.id} album={a} />
        ))}
      </div>
    </Section>
  );
}
