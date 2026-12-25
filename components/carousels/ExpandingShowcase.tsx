'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCards, Pagination } from 'swiper/modules';
import CustomCursorZone from '@/components/shared/CustomCursorPill';
import pagesContent from '@/data/pages.json';
import type { PagesContent, ShowcaseBay } from '@/types';

const typedPages = pagesContent as PagesContent;

interface ExpandingShowcaseProps {
  bays: ShowcaseBay[];
  exploreLabel: string;
}

export default function ExpandingShowcase({
  bays,
  exploreLabel,
}: ExpandingShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!bays.length) return null;

  return (
    <>
      {/* Desktop: Architectural Horizontal Expanding Accordion Bays */}
      <CustomCursorZone label={typedPages.ui.cursorViewLabel} className="hidden lg:block">
        <div
          className="flex h-[520px] w-full gap-3 overflow-hidden rounded-3xl p-3 xl:h-[580px]"
          style={{
            backgroundColor: 'var(--surface-limestone)',
            border: '1px solid var(--border-warm)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          {bays.map((bay, idx) => {
            const isActive = activeIndex === idx;

            return (
              <div
                key={bay.id}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocusCapture={() => setActiveIndex(idx)}
                className="group relative flex h-full min-w-[78px] overflow-hidden rounded-2xl transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  flexGrow: isActive ? 3.4 : 0.72,
                  flexShrink: 1,
                  flexBasis: 0,
                  border: isActive
                    ? '1px solid var(--accent-brass)'
                    : '1px solid var(--border-subtle)',
                }}
              >
                <Image
                  src={bay.image}
                  alt={bay.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 55vw, 90vw"
                  className="object-cover transition-transform duration-700 ease-out"
                  style={{
                    transform: isActive ? 'scale(1.03)' : 'scale(1.0)',
                    filter: isActive ? 'none' : 'brightness(0.76) saturate(0.82)',
                  }}
                />

                {/* Contrast Veil */}
                <div
                  className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                  style={{
                    background: isActive
                      ? 'linear-gradient(to top, rgba(22, 40, 62, 0.9) 0%, rgba(22, 40, 62, 0.35) 48%, rgba(22, 40, 62, 0.08) 100%)'
                      : 'linear-gradient(to top, rgba(22, 40, 62, 0.85) 0%, rgba(22, 40, 62, 0.48) 100%)',
                  }}
                />

                {/* Collapsed Spine Overlay */}
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={isActive}
                  aria-label={`${bay.title} — ${bay.category}`}
                  className={`relative z-10 flex h-full w-full cursor-pointer flex-col justify-between p-5 text-left transition-opacity duration-300 ${
                    isActive ? 'pointer-events-none opacity-0' : 'opacity-100'
                  }`}
                >
                  <span
                    className="font-mono text-xs font-semibold tracking-widest"
                    style={{ color: 'var(--accent-brass-bright)' }}
                  >
                    {bay.index}
                  </span>

                  <div className="origin-bottom-left">
                    <span
                      className="block font-mono text-[10px] uppercase tracking-[0.2em]"
                      style={{ color: 'rgba(250, 247, 241, 0.72)' }}
                    >
                      {bay.category}
                    </span>
                    <span
                      className="mt-1.5 block font-display text-lg font-medium leading-tight"
                      style={{ color: 'var(--surface-alabaster)' }}
                    >
                      {bay.title}
                    </span>
                  </div>
                </button>

                {/* Active Expanded Content */}
                <div
                  className={`absolute inset-x-0 bottom-0 z-20 flex flex-col justify-end p-6 transition-all duration-500 xl:p-8 ${
                    isActive
                      ? 'translate-y-0 opacity-100'
                      : 'pointer-events-none translate-y-4 opacity-0'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className="font-mono rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-widest"
                      style={{
                        backgroundColor: 'rgba(198, 155, 75, 0.2)',
                        color: 'var(--accent-brass-bright)',
                        border: '1px solid rgba(198, 155, 75, 0.45)',
                      }}
                    >
                      {bay.index} · {bay.category}
                    </span>
                  </div>

                  <h3
                    className="mt-3 font-display text-2xl font-semibold leading-tight xl:text-3xl"
                    style={{ color: 'var(--surface-alabaster)' }}
                  >
                    {bay.title}
                  </h3>

                  <p
                    className="mt-2 max-w-md text-sm leading-relaxed"
                    style={{ color: 'rgba(250, 247, 241, 0.85)' }}
                  >
                    {bay.subtitle}
                  </p>

                  <div className="mt-4">
                    <Link
                      href={bay.href}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-transform hover:translate-x-1"
                      style={{
                        backgroundColor: 'var(--surface-alabaster)',
                        color: 'var(--brand-prussian)',
                      }}
                    >
                      <span>{exploreLabel}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CustomCursorZone>

      {/* Mobile & Tablet: Interactive EffectCards Swipe Deck */}
      <div className="overflow-hidden px-5 py-2 lg:hidden">
        <Swiper
          effect="cards"
          grabCursor
          modules={[EffectCards, Pagination]}
          pagination={{ clickable: true }}
          cardsEffect={{
            perSlideOffset: 7,
            perSlideRotate: 1.8,
            slideShadows: false,
          }}
          className="sarovar-swiper mx-auto max-w-sm !pb-10"
        >
          {bays.map((bay) => (
            <SwiperSlide key={bay.id}>
              <div
                className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl"
                style={{
                  border: '1px solid var(--border-warm)',
                  boxShadow: 'var(--shadow-elevated)',
                  backgroundColor: 'var(--brand-prussian)',
                }}
              >
                <Image
                  src={bay.image}
                  alt={bay.imageAlt}
                  fill
                  sizes="90vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(22, 40, 62, 0.92) 0%, rgba(22, 40, 62, 0.35) 50%, transparent 100%)',
                  }}
                />

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex items-center gap-2">
                    <Compass size={13} style={{ color: 'var(--accent-brass-bright)' }} aria-hidden="true" />
                    <span
                      className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em]"
                      style={{ color: 'var(--accent-brass-bright)' }}
                    >
                      {bay.index} · {bay.category}
                    </span>
                  </div>

                  <h3
                    className="mt-1.5 font-display text-2xl font-semibold"
                    style={{ color: 'var(--surface-alabaster)' }}
                  >
                    {bay.title}
                  </h3>
                  <p
                    className="mt-1 text-xs leading-relaxed"
                    style={{ color: 'rgba(250, 247, 241, 0.85)' }}
                  >
                    {bay.subtitle}
                  </p>

                  <Link
                    href={bay.href}
                    className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--surface-alabaster)',
                      color: 'var(--brand-prussian)',
                    }}
                  >
                    <span>{exploreLabel}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}
