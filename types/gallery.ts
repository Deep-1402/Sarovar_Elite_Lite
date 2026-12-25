export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption?: string | null;
  locationTag?: string | null;
  orientation: 'landscape' | 'portrait' | 'square';
}

export interface GalleryCategory {
  id: string;
  name: string;
  description?: string | null;
  images: GalleryImage[];
}

export interface GalleryTab {
  id: string;
  label: string;
  categories: GalleryCategory[];
}
