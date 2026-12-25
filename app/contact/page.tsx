import type { Metadata } from 'next';
import pagesContent from '@/data/pages.json';
import ContactPageClient from '@/components/pages/ContactPageClient';
import type { PagesContent } from '@/types';

const typedPages = pagesContent as PagesContent;

export const metadata: Metadata = {
  title: typedPages.seo.contact.title,
  description: typedPages.seo.contact.description,
};

export default function ContactPage() {
  return <ContactPageClient />;
}
