import type { Metadata } from 'next';
import pagesContent from '@/data/pages.json';
import Hero from '@/components/home/Hero';
import HeritageTeaser from '@/components/home/HeritageTeaser';
import ShowcaseSection from '@/components/home/ShowcaseSection';
import RoomsTeaser from '@/components/home/RoomsTeaser';
import HallsTeaser from '@/components/home/HallsTeaser';
import DiningTeaser from '@/components/home/DiningTeaser';
import GalleryTeaser from '@/components/home/GalleryTeaser';
import TestimonialsTeaser from '@/components/home/TestimonialsTeaser';
import LocationTeaser from '@/components/home/LocationTeaser';
import NearbyLocations from '@/components/shared/NearbyLocations';
import type { PagesContent } from '@/types';

const typedPages = pagesContent as PagesContent;

export const metadata: Metadata = {
  title: {
    absolute: typedPages.seo.home.title,
  },
  description: typedPages.seo.home.description,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <HeritageTeaser />
      <ShowcaseSection />
      <RoomsTeaser />
      <HallsTeaser />
      <DiningTeaser />
      <GalleryTeaser />
      <TestimonialsTeaser />
      <LocationTeaser />
      <NearbyLocations />
    </>
  );
}
