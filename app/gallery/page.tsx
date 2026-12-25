import type { Metadata } from 'next';
import pagesContent from '@/data/pages.json';
import GalleryPageClient from '@/components/pages/GalleryPageClient';
import type { PagesContent } from '@/types';

const typedPages = pagesContent as PagesContent;

export const metadata: Metadata = {
  title: typedPages.seo.gallery.title,
  description: typedPages.seo.gallery.description,
};

export default function GalleryPage() {
  return <GalleryPageClient />;
}
