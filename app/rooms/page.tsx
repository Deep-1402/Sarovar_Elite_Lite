import type { Metadata } from 'next';
import pagesContent from '@/data/pages.json';
import RoomsPageClient from '@/components/pages/RoomsPageClient';
import type { PagesContent } from '@/types';

const typedPages = pagesContent as PagesContent;

export const metadata: Metadata = {
  title: typedPages.seo.rooms.title,
  description: typedPages.seo.rooms.description,
};

export default function RoomsPage() {
  return <RoomsPageClient />;
}
