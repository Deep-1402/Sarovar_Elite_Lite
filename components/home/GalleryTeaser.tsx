'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import galleryJson from '@/data/gallery.json';
import pagesContent from '@/data/pages.json';
import SectionLabel from '@/components/shared/SectionLabel';
import CoverflowCinema from '@/components/carousels/CoverflowCinema';
import LightboxModal from '@/components/carousels/LightboxModal';
import type { GalleryImage, GalleryTab, PagesContent } from '@/types';

const typedGallery = galleryJson as GalleryTab[];
const typedPages = pagesContent as PagesContent;

export default function GalleryTeaser() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const { gallery: sectionMeta } = typedPages.home;

  const curatedImages = useMemo<GalleryImage[]>(() => {
    const categories = typedGallery[0]?.categories ?? [];
    // Pick up to 3 balanced highlights per category for the Home 3D Coverflow reel
    return categories.flatMap((cat) => cat.images.slice(0, 3));
  }, []);

  return (
    <section
      className="py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor: 'var(--page-bg-alt)' }}
      aria-labelledby="home-gallery-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionLabel
              index={sectionMeta.sectionLabel.index}
              label={sectionMeta.sectionLabel.label}
            />
            <h2
              id="home-gallery-heading"
              className="mt-3 font-display text-3xl font-semibold sm:text-4xl lg:text-5xl"
              style={{ color: 'var(--brand-prussian)' }}
            >
              {sectionMeta.heading}
            </h2>
            <p
              className="mt-2.5 text-sm leading-relaxed sm:text-base"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {sectionMeta.subtitle}
            </p>
          </div>

          <Link
            href="/gallery"
            className="btn-outline-prussian inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-full border px-5 py-2.5 text-xs font-semibold sm:text-sm lg:self-auto"
            style={{
              borderColor: 'var(--brand-prussian)',
              color: 'var(--brand-prussian)',
              backgroundColor: 'var(--surface-pearl)',
            }}
          >
            <span>{sectionMeta.linkText}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <CoverflowCinema
          images={curatedImages}
          onImageClick={(idx) => setLightboxIdx(idx)}
        />
      </div>

      <LightboxModal
        images={curatedImages}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </section>
  );
}
