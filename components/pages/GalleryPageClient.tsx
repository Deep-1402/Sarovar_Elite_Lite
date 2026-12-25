'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { Expand } from 'lucide-react';
import galleryJson from '@/data/gallery.json';
import pagesContent from '@/data/pages.json';
import SectionLabel from '@/components/shared/SectionLabel';
import CoverflowCinema from '@/components/carousels/CoverflowCinema';
import LightboxModal from '@/components/carousels/LightboxModal';
import type { GalleryTab, PagesContent } from '@/types';

const typedGallery = galleryJson as GalleryTab[];
const typedPages = pagesContent as PagesContent;

export default function GalleryPageClient() {
  const categories = useMemo(() => typedGallery[0]?.categories ?? [], []);
  const [selectedCatId, setSelectedCatId] = useState<string>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const { galleryPage } = typedPages;

  const allImages = useMemo(
    () => categories.flatMap((cat) => cat.images),
    [categories],
  );

  const activeCategory =
    selectedCatId === 'all'
      ? null
      : categories.find((c) => c.id === selectedCatId) ?? null;

  const activeImages = activeCategory ? activeCategory.images : allImages;

  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b pb-8" style={{ borderColor: 'var(--border-subtle)' }}>
          <SectionLabel index={String(allImages.length)} label={galleryPage.eyebrow} />
          <h1
            className="mt-4 font-display text-4xl font-semibold sm:text-5xl lg:text-6xl"
            style={{ color: 'var(--brand-prussian)' }}
          >
            {galleryPage.heading}
          </h1>
          <p
            className="mt-3 max-w-2xl text-base leading-relaxed sm:text-lg"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {galleryPage.subtitle}
          </p>

          {/* Wing Selector Tabs */}
          <div className="mt-7 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setLightboxIdx(null);
                setSelectedCatId('all');
              }}
              className="min-h-[42px] cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm"
              style={{
                backgroundColor:
                  selectedCatId === 'all' ? 'var(--brand-prussian)' : 'var(--surface-pearl)',
                color:
                  selectedCatId === 'all' ? 'var(--surface-alabaster)' : 'var(--ink-secondary)',
                border:
                  selectedCatId === 'all'
                    ? '1px solid var(--brand-prussian)'
                    : '1px solid var(--border-warm)',
              }}
            >
              {typedGallery[0]?.label ?? 'All Spaces'} ({allImages.length})
            </button>

            {categories.map((cat) => {
              const isSelected = selectedCatId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setLightboxIdx(null);
                    setSelectedCatId(cat.id);
                  }}
                  className="min-h-[42px] cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm"
                  style={{
                    backgroundColor: isSelected ? 'var(--brand-prussian)' : 'var(--surface-pearl)',
                    color: isSelected ? 'var(--surface-alabaster)' : 'var(--ink-secondary)',
                    border: isSelected
                      ? '1px solid var(--brand-prussian)'
                      : '1px solid var(--border-warm)',
                  }}
                >
                  {cat.name} ({cat.images.length})
                </button>
              );
            })}
          </div>

          {activeCategory?.description && (
            <p className="mt-4 text-sm" style={{ color: 'var(--ink-muted)' }}>
              {activeCategory.description}
            </p>
          )}
        </div>

        {/* 3D Perspective Stage */}
        {activeImages.length === 0 ? (
          <p className="py-16 text-center text-sm" style={{ color: 'var(--ink-muted)' }}>
            {galleryPage.emptyText}
          </p>
        ) : (
          <div className="mt-8 space-y-10">
            <CoverflowCinema
              images={activeImages}
              onImageClick={(idx) => setLightboxIdx(idx)}
            />

            {/* Architectural Filmstrip Bar (Click any frame to inspect fullscreen) */}
            <div
              className="rounded-3xl p-4 sm:p-5"
              style={{
                backgroundColor: 'var(--surface-pearl)',
                border: '1px solid var(--border-subtle)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <p
                className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em]"
                style={{ color: 'var(--ink-muted)' }}
              >
                Filmstrip Index · {activeImages.length} Frames
              </p>

              <div className="scrollbar-hide flex gap-3 overflow-x-auto pb-1">
                {activeImages.map((img, idx) => (
                  <button
                    key={`strip-${img.id}`}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={`Fullscreen view: ${img.caption || img.alt}`}
                    className="group relative h-20 w-28 shrink-0 cursor-pointer overflow-hidden rounded-xl border transition-transform hover:scale-[1.03] sm:h-24 sm:w-32"
                    style={{
                      borderColor: 'var(--border-warm)',
                      backgroundColor:
                        img.orientation === 'portrait'
                          ? 'var(--brand-prussian)'
                          : 'var(--surface-limestone)',
                    }}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="140px"
                      className={
                        img.orientation === 'portrait'
                          ? 'object-contain p-1'
                          : 'object-cover'
                      }
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 transition-opacity group-hover:opacity-100"
                    >
                      <Expand size={15} color="#FFFFFF" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <LightboxModal
        images={activeImages}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
}
