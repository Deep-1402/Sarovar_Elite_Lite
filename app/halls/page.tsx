import type { Metadata } from 'next';
import pagesContent from '@/data/pages.json';
import HallsPageClient from '@/components/pages/HallsPageClient';
import type { PagesContent } from '@/types';

const typedPages = pagesContent as PagesContent;

export const metadata: Metadata = {
  title: typedPages.seo.halls.title,
  description: typedPages.seo.halls.description,
};

export default function HallsPage() {
  return <HallsPageClient />;
}
