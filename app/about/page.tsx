import type { Metadata } from 'next';
import pagesContent from '@/data/pages.json';
import AboutClient from '@/components/pages/AboutClient';
import type { PagesContent } from '@/types';

const typedPages = pagesContent as PagesContent;

export const metadata: Metadata = {
  title: typedPages.seo.about.title,
  description: typedPages.seo.about.description,
};

export default function AboutPage() {
  return <AboutClient />;
}
