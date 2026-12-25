'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, GlassWater, Leaf, UtensilsCrossed } from 'lucide-react';
import diningJson from '@/data/dining.json';
import pagesContent from '@/data/pages.json';
import siteConfig from '@/data/site.json';
import { countCategoryDishes, formatPrice, getCategoryDishes, isPortraitAsset } from '@/lib/utils';
import SectionLabel from '@/components/shared/SectionLabel';
import CreativeSlider, { type CreativeSlideItem } from '@/components/carousels/CreativeSlider';
import LightboxModal, { type LightboxImageItem } from '@/components/carousels/LightboxModal';
import type { DiningData, PagesContent, SiteConfig } from '@/types';

const typedDining = diningJson as DiningData;
const typedPages = pagesContent as PagesContent;
const typedSite = siteConfig as SiteConfig;

export default function DiningTeaser() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const { dining: sectionMeta } = typedPages.home;

  const menuStats = useMemo(() => {
    const categoryCount = typedDining.categories.length;
    const dishCount = typedDining.categories.reduce(
      (sum, cat) => sum + countCategoryDishes(cat),
      0,
    );
    const prices = typedDining.categories
      .flatMap((cat) => getCategoryDishes(cat))
      .map((d) => d.price)
      .filter((p): p is number => typeof p === 'number' && Number.isFinite(p));

    const minPrice = prices.length ? formatPrice(Math.min(...prices)) : null;
    const maxPrice = prices.length ? formatPrice(Math.max(...prices)) : null;

    return { categoryCount, dishCount, minPrice, maxPrice };
  }, []);

  const slides: CreativeSlideItem[] = useMemo(() => {
    const mocktailFirst = typedDining.mocktailCounter.highlights[0];
    const combined = [
      ...typedDining.spotlights.map((s) => ({
        id: s.id,
        src: s.image,
        alt: s.title,
        caption: `${s.title} — ${s.subtitle}`,
        badge: s.badge,
        isPortrait: Boolean(s.isPortrait) || isPortraitAsset(s.image),
      })),
      ...(mocktailFirst
        ? [
            {
              id: `teaser-${mocktailFirst.id}`,
              src: mocktailFirst.image,
              alt: mocktailFirst.title,
              caption: `${mocktailFirst.title} — ${mocktailFirst.subtitle}`,
              badge: typedDining.mocktailCounter.badge,
              isPortrait: Boolean(mocktailFirst.isPortrait) || isPortraitAsset(mocktailFirst.image),
            },
          ]
        : []),
    ];
    return combined;
  }, []);

  const lightboxItems: LightboxImageItem[] = slides.map((s) => ({
    id: s.id,
    src: s.src,
    alt: s.alt,
    caption: s.caption,
    locationTag: s.badge,
  }));

  return (
    <section className="py-16 sm:py-20 lg:py-24" aria-labelledby="home-dining-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Culinary Narrative */}
          <div className="space-y-6 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3">
              <SectionLabel
                index={sectionMeta.sectionLabel.index}
                label={sectionMeta.sectionLabel.label}
                accentColor="var(--accent-cognac)"
              />
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider"
                style={{
                  backgroundColor: 'var(--surface-sage-tint)',
                  color: 'var(--accent-olive)',
                  border: '1px solid rgba(74, 93, 35, 0.25)',
                }}
              >
                <Leaf size={11} aria-hidden="true" />
                {sectionMeta.dishBadgeText}
              </span>
            </div>

            <h2
              id="home-dining-heading"
              className="font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl"
              style={{ color: 'var(--brand-prussian)' }}
            >
              {sectionMeta.heading}
            </h2>

            <p
              className="text-base leading-relaxed"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {sectionMeta.description}
            </p>

            {/* Live Computed Menu Telemetry */}
            <div
              className="grid grid-cols-2 gap-3 rounded-2xl p-4 sm:grid-cols-3"
              style={{
                backgroundColor: 'var(--surface-limestone)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div>
                <p
                  className="font-display text-2xl font-semibold tabular-nums"
                  style={{ color: 'var(--brand-prussian)' }}
                >
                  {menuStats.dishCount}
                </p>
                <p className="text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                  {typedPages.diningPage.dishCountLabel}
                </p>
              </div>
              <div>
                <p
                  className="font-display text-2xl font-semibold tabular-nums"
                  style={{ color: 'var(--brand-prussian)' }}
                >
                  {menuStats.categoryCount}
                </p>
                <p className="text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                  Categories
                </p>
              </div>
              {typedSite.features?.showDiningPrices && menuStats.minPrice && menuStats.maxPrice && (
                <div className="col-span-2 sm:col-span-1">
                  <p
                    className="font-display text-xl font-semibold tabular-nums sm:text-2xl"
                    style={{ color: 'var(--accent-cognac)' }}
                  >
                    {menuStats.minPrice}–{menuStats.maxPrice}
                  </p>
                  <p className="text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                    Menu Range
                  </p>
                </div>
              )}
            </div>

            {/* Category Quick Chips + Mocktail Callout */}
            <div className="flex flex-wrap items-center gap-2">
              {typedDining.categories.slice(0, 6).map((cat) => (
                <span
                  key={cat.id}
                  className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium"
                  style={{
                    backgroundColor: 'var(--surface-pearl)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <UtensilsCrossed size={11} style={{ color: 'var(--accent-cognac)' }} aria-hidden="true" />
                  {cat.name}
                </span>
              ))}
              <span
                className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--brand-prussian)',
                  color: 'var(--accent-brass-bright)',
                }}
              >
                <GlassWater size={11} aria-hidden="true" />
                Mocktail Counter
              </span>
            </div>

            <div className="pt-1">
              <Link
                href="/dining"
                className="btn-prussian inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-sm transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--brand-prussian)',
                  color: 'var(--surface-alabaster)',
                }}
              >
                <span>{sectionMeta.linkText}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Interactive Creative Culinary Slider */}
          <div className="lg:col-span-7">
            <CreativeSlider
              slides={slides}
              aspectClass="aspect-[4/3]"
              showThumbs
              onInspect={(idx) => setLightboxIdx(idx)}
            />
          </div>
        </div>
      </div>

      <LightboxModal
        images={lightboxItems}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </section>
  );
}
