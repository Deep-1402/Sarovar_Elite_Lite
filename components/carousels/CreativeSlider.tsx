'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCreative, FreeMode, Keyboard, Pagination, Thumbs } from 'swiper/modules';
import type { Swiper as SwiperClass } from 'swiper/types';
import CustomCursorZone from '@/components/shared/CustomCursorPill';
import pagesContent from '@/data/pages.json';
import type { PagesContent } from '@/types';

const typedPages = pagesContent as PagesContent;

export interface CreativeSlideItem {
  id: string;
  src: string;
  alt: string;
  caption?: string | null;
  badge?: string | null;
  isPortrait?: boolean;
}

interface CreativeSliderProps {
  slides: CreativeSlideItem[];
  aspectClass?: string;
  showThumbs?: boolean;
  showCursor?: boolean;
  onInspect?: (index: number) => void;
  className?: string;
}

export default function CreativeSlider({
  slides,
  aspectClass = 'aspect-[4/3]',
  showThumbs = false,
  showCursor = true,
  onInspect,
  className = '',
}: CreativeSliderProps) {
  const mainSwiperRef = useRef<SwiperClass | null>(null);
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!slides.length) return null;

  const content = (
    <div className="relative overflow-hidden rounded-2xl">
      <Swiper
        effect="creative"
        grabCursor={slides.length > 1}
        rewind
        keyboard={{ enabled: true }}
        pagination={slides.length > 1 ? { clickable: true } : false}
        thumbs={
          showThumbs && slides.length > 1 && thumbsSwiper && !thumbsSwiper.destroyed
            ? { swiper: thumbsSwiper }
            : undefined
        }
        creativeEffect={{
          prev: {
            shadow: true,
            translate: ['-18%', 0, -120],
            opacity: 0.45,
          },
          next: {
            translate: ['100%', 0, 0],
          },
        }}
        modules={[EffectCreative, Pagination, Keyboard, Thumbs, FreeMode]}
        onSwiper={(s) => {
          mainSwiperRef.current = s;
          setActiveIndex(s.realIndex ?? 0);
        }}
        onSlideChange={(s) => {
          setActiveIndex(s.realIndex ?? s.activeIndex ?? 0);
        }}
        className="sarovar-swiper"
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={slide.id}>
            <div
              className={`relative w-full overflow-hidden ${aspectClass}`}
              style={{
                backgroundColor: slide.isPortrait
                  ? 'var(--brand-prussian)'
                  : 'var(--surface-limestone)',
              }}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="(min-width: 1024px) 60vw, 95vw"
                draggable={false}
                className={
                  slide.isPortrait
                    ? 'object-contain p-2 select-none'
                    : 'object-cover select-none'
                }
              />

              {(slide.badge || slide.caption) && (
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 p-4 pt-12"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(22, 40, 62, 0.85) 0%, rgba(22, 40, 62, 0.25) 60%, transparent 100%)',
                  }}
                >
                  {slide.badge && (
                    <span
                      className="inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider"
                      style={{
                        backgroundColor: 'rgba(198, 155, 75, 0.24)',
                        color: 'var(--accent-brass-bright)',
                        border: '1px solid rgba(198, 155, 75, 0.45)',
                      }}
                    >
                      {slide.badge}
                    </span>
                  )}
                  {slide.caption && (
                    <p
                      className="mt-1 font-display text-base font-medium leading-snug sm:text-lg"
                      style={{ color: 'var(--surface-alabaster)' }}
                    >
                      {slide.caption}
                    </p>
                  )}
                </div>
              )}

              {onInspect && (
                <button
                  type="button"
                  onClick={() => onInspect(idx)}
                  aria-label={`Fullscreen view of ${slide.alt}`}
                  className="absolute right-3 top-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-105"
                  style={{
                    backgroundColor: 'rgba(22, 40, 62, 0.78)',
                    color: 'var(--surface-alabaster)',
                    border: '1px solid rgba(198, 155, 75, 0.45)',
                  }}
                >
                  <Expand size={15} aria-hidden="true" />
                </button>
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Top Left Index Pill */}
      {slides.length > 1 && (
        <div
          className="pointer-events-none absolute left-3 top-3 z-20 rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold tabular-nums"
          style={{
            backgroundColor: 'rgba(22, 40, 62, 0.78)',
            color: 'var(--surface-alabaster)',
            border: '1px solid rgba(250, 247, 241, 0.2)',
          }}
        >
          {String(activeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </div>
      )}

      {/* Compact Prev/Next Arrow Controls */}
      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => mainSwiperRef.current?.slidePrev()}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-105"
            style={{
              backgroundColor: 'rgba(250, 247, 241, 0.9)',
              color: 'var(--brand-prussian)',
              border: '1px solid var(--border-warm)',
            }}
          >
            <ChevronLeft size={17} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => mainSwiperRef.current?.slideNext()}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-105"
            style={{
              backgroundColor: 'rgba(250, 247, 241, 0.9)',
              color: 'var(--brand-prussian)',
              border: '1px solid var(--border-warm)',
            }}
          >
            <ChevronRight size={17} aria-hidden="true" />
          </button>
        </>
      )}
    </div>
  );

  return (
    <div className={className}>
      {showCursor && slides.length > 1 ? (
        <CustomCursorZone label={typedPages.ui.cursorDragLabel}>
          {content}
        </CustomCursorZone>
      ) : (
        content
      )}

      {/* Optional Interactive Thumbnail Rail */}
      {showThumbs && slides.length > 1 && (
        <div className="mt-3">
          <Swiper
            onSwiper={setThumbsSwiper}
            spaceBetween={8}
            slidesPerView="auto"
            freeMode
            watchSlidesProgress
            modules={[FreeMode, Thumbs]}
          >
            {slides.map((slide, idx) => {
              const isSelected = activeIndex === idx;
              return (
                <SwiperSlide key={`thumb-${slide.id}`} className="!w-20 sm:!w-24">
                  <button
                    type="button"
                    onClick={() => mainSwiperRef.current?.slideTo(idx)}
                    aria-label={`View slide ${idx + 1}`}
                    className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-lg transition-all"
                    style={{
                      border: isSelected
                        ? '2px solid var(--brand-prussian)'
                        : '1px solid var(--border-warm)',
                      opacity: isSelected ? 1 : 0.65,
                    }}
                  >
                    <Image
                      src={slide.src}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </button>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      )}
    </div>
  );
}
