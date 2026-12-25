'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Expand, MapPin } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Keyboard, Pagination } from 'swiper/modules';
import type { Swiper as SwiperClass } from 'swiper/types';
import CustomCursorZone from '@/components/shared/CustomCursorPill';
import pagesContent from '@/data/pages.json';
import type { GalleryImage, PagesContent } from '@/types';

const typedPages = pagesContent as PagesContent;

interface CoverflowCinemaProps {
  images: GalleryImage[];
  onImageClick?: (index: number) => void;
  className?: string;
}

export default function CoverflowCinema({
  images,
  onImageClick,
  className = '',
}: CoverflowCinemaProps) {
  const swiperRef = useRef<SwiperClass | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images.length) return null;

  const safeIndex = Math.min(activeIndex, images.length - 1);
  const activeItem = images[safeIndex];

  return (
    <div className={`w-full ${className}`.trim()}>
      <CustomCursorZone label={typedPages.ui.cursorDragLabel}>
        <Swiper
          key={images.map((i) => i.id).join(',')}
          effect="coverflow"
          grabCursor
          centeredSlides
          slidesPerView="auto"
          rewind
          keyboard={{ enabled: true }}
          pagination={{ clickable: true }}
          coverflowEffect={{
            rotate: 16,
            stretch: 0,
            depth: 140,
            modifier: 1.25,
            slideShadows: true,
          }}
          modules={[EffectCoverflow, Pagination, Keyboard]}
          onSwiper={(instance) => {
            swiperRef.current = instance;
            setActiveIndex(instance.realIndex ?? 0);
          }}
          onSlideChange={(instance) => {
            setActiveIndex(instance.realIndex ?? instance.activeIndex ?? 0);
          }}
          className="sarovar-swiper sarovar-coverflow !pb-12 !pt-4"
        >
          {images.map((img, idx) => {
            const isPortrait = img.orientation === 'portrait';

            return (
              <SwiperSlide
                key={img.id}
                className="!w-[270px] sm:!w-[360px] lg:!w-[430px]"
              >
                <div
                  className="group relative h-[340px] w-full overflow-hidden rounded-3xl transition-shadow sm:h-[390px] lg:h-[430px]"
                  style={{
                    backgroundColor: isPortrait ? '#16283E' : 'var(--surface-limestone)',
                    border: '1px solid var(--border-warm)',
                    boxShadow: 'var(--shadow-elevated)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => onImageClick?.(idx)}
                    aria-label={`Open fullscreen view of ${img.caption || img.alt}`}
                    className="relative h-full w-full cursor-pointer text-left focus-visible:outline-none"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 1024px) 430px, (min-width: 640px) 360px, 270px"
                      draggable={false}
                      className={
                        isPortrait
                          ? 'object-contain p-2.5 sm:p-3.5 transition-transform duration-500 group-hover:scale-[1.02]'
                          : 'object-cover transition-transform duration-500 group-hover:scale-[1.03]'
                      }
                    />

                    {/* Subtle Gradient Overlay */}
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(22, 40, 62, 0.88) 0%, rgba(22, 40, 62, 0.36) 55%, transparent 100%)',
                      }}
                    />

                    {/* Top Expand Pill */}
                    {onImageClick && (
                      <span
                        aria-hidden="true"
                        className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full opacity-90 transition-transform group-hover:scale-105"
                        style={{
                          backgroundColor: 'rgba(22, 40, 62, 0.78)',
                          color: 'var(--surface-alabaster)',
                          border: '1px solid rgba(198, 155, 75, 0.5)',
                        }}
                      >
                        <Expand size={15} />
                      </span>
                    )}

                    {/* Bottom Metadata */}
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                      {img.locationTag && (
                        <span
                          className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em]"
                          style={{ color: 'var(--accent-brass-bright)' }}
                        >
                          <MapPin size={11} aria-hidden="true" />
                          {img.locationTag}
                        </span>
                      )}
                      {img.caption && (
                        <p
                          className="mt-1 font-display text-base font-medium leading-snug sm:text-lg"
                          style={{ color: 'var(--surface-alabaster)' }}
                        >
                          {img.caption}
                        </p>
                      )}
                    </div>
                  </button>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </CustomCursorZone>

      {/* Architectural Control Footer */}
      <div className="mx-auto mt-2 flex max-w-2xl items-center justify-between gap-4 px-2">
        <div className="min-w-0">
          <p className="font-mono text-xs font-medium tabular-nums" style={{ color: 'var(--accent-brass)' }}>
            {String(safeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </p>
          {activeItem?.caption && (
            <p className="truncate text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {activeItem.caption}
            </p>
          )}
        </div>

        {images.length > 1 && (
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous slide"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-[var(--brand-prussian)] hover:text-white"
              style={{
                backgroundColor: 'var(--surface-pearl)',
                borderColor: 'var(--border-warm)',
                color: 'var(--brand-prussian)',
              }}
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next slide"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-[var(--brand-prussian)] hover:text-white"
              style={{
                backgroundColor: 'var(--surface-pearl)',
                borderColor: 'var(--border-warm)',
                color: 'var(--brand-prussian)',
              }}
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
