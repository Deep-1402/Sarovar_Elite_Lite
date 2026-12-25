import type { Metadata } from 'next';
import pagesContent from '@/data/pages.json';
import TestimonialsPageClient from '@/components/pages/TestimonialsPageClient';
import type { PagesContent } from '@/types';

const typedPages = pagesContent as PagesContent;

export const metadata: Metadata = {
  title: typedPages.seo.testimonials.title,
  description: typedPages.seo.testimonials.description,
};

export default function TestimonialsPage() {
  return <TestimonialsPageClient />;
}
