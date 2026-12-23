import { AlbumCard } from "@/components/gallery/AlbumCard";
import { Section } from "@/components/shared/Layout";
import { PageHeading } from "@/components/shared/PageHeading";
import { galleryRepository } from "@/lib/repositories";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Gallery", "Photo and video albums.", "/gallery");

export default async function GalleryPage() {
  const albums = await galleryRepository.list();
  return (
    <>
      <PageHeading
        title="Gallery"
        intro="Placeholder artwork until real photos are added."
        crumbs={[{ label: "Gallery" }]}
      />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {albums.map((a) => (
            <AlbumCard key={a.id} album={a} />
          ))}
        </div>
      </Section>
    </>
  );
}
