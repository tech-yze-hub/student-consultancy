export type MediaItem =
  | { id: string; type: "photo"; src: string; caption: string }
  | { id: string; type: "video"; src: string; caption: string; youtubeId: string };

export interface GalleryAlbum {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  coverImage: string;
  date: string;
  items: MediaItem[];
}
