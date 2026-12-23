// Artwork is placeholder illustration. Replace `youtubeId` with your own video IDs.
import type { GalleryAlbum, MediaItem } from "@/types/gallery";

const img = (n: string) => `/images/gallery/${n}.webp`;
/** Blender Foundation's open film "Big Buck Bunny", used to demonstrate click-to-play. */
const SAMPLE_VIDEO = "aqz-KE-bpKQ";

const album = (
  slug: string,
  title: string,
  category: string,
  date: string,
  art: string[],
  video = false,
): GalleryAlbum => {
  const items: MediaItem[] = art.map((n, i) => ({
    id: `${slug}-${i}`,
    type: "photo",
    src: img(n),
    caption: `${title}: placeholder image ${i + 1}`,
  }));
  if (video)
    items.push({
      id: `${slug}-video`,
      type: "video",
      src: img("coast"),
      caption: "Sample video (replace with your own)",
      youtubeId: SAMPLE_VIDEO,
    });
  return {
    id: slug,
    slug,
    title,
    category,
    date,
    coverImage: img(art[0] ?? "coast"),
    items,
    description: `Demonstration album for ${category.toLowerCase()}.`,
  };
};

export const galleryAlbums: GalleryAlbum[] = [
  album(
    "university-visits",
    "University visits",
    "University visits",
    "2026-11-18",
    ["campus", "library", "city", "coast"],
    true,
  ),
  album("student-events", "Student events", "Student events", "2026-10-30", [
    "event",
    "campus",
    "city",
  ]),
  album(
    "counselling-sessions",
    "Counselling sessions",
    "Counselling",
    "2026-10-12",
    ["library", "event", "campus"],
    true,
  ),
  album("departure-day", "Departure day", "Departure events", "2026-09-21", [
    "departure",
    "coast",
    "city",
  ]),
  album("student-success", "Student milestones", "Student success", "2026-09-02", [
    "event",
    "campus",
    "departure",
  ]),
  album("around-cyprus", "Around Cyprus", "Destination", "2026-08-15", [
    "coast",
    "city",
    "departure",
    "campus",
  ]),
];
