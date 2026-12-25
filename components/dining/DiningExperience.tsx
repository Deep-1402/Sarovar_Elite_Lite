'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import {
  ChefHat,
  Expand,
  GlassWater,
  Leaf,
  MessageCircle,
  Search,
  SlidersHorizontal,
  Sparkles,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import diningJson from '@/data/dining.json';
import siteConfig from '@/data/site.json';
import pagesContent from '@/data/pages.json';
import { countCategoryDishes, formatPrice, isPortraitAsset } from '@/lib/utils';
import WhatsAppLink from '@/components/shared/WhatsAppLink';
import SectionLabel from '@/components/shared/SectionLabel';
import CreativeSlider, { type CreativeSlideItem } from '@/components/carousels/CreativeSlider';
import LightboxModal, { type LightboxImageItem } from '@/components/carousels/LightboxModal';
import type {
  CuisineCategory,
  DiningData,
  DishItem,
  PagesContent,
  SiteConfig,
} from '@/types';

const typedDining = diningJson as DiningData;
const typedSite = siteConfig as SiteConfig;
const typedPages = pagesContent as PagesContent;

function PureVegMark({ label }: { label: string }) {
  return (
    <span
      title={label}
      aria-label={label}
      className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border-[1.5px]"
      style={{ borderColor: 'var(--accent-olive)' }}
    >
      <span
        className="h-2 w-2 rounded-full"
        style={{ backgroundColor: 'var(--accent-olive)' }}
      />
    </span>
  );
}

function DishRow({
  dish,
  showPrice,
  customisableText,
  onInspectImage,
}: {
  dish: DishItem;
  showPrice: boolean;
  customisableText: string;
  onInspectImage?: (dish: DishItem) => void;
}) {
  const formattedPrice = showPrice ? formatPrice(dish.price) : null;
  const enquiryMessage = typedPages.diningPage.orderWhatsappTemplate.replace(
    '{{DISH}}',
    dish.name,
  );

  return (
    <div
      className="flex items-start justify-between gap-3 rounded-2xl p-3.5 transition-colors hover:bg-[var(--surface-alabaster)] sm:p-4"
      style={{
        backgroundColor: 'var(--surface-pearl)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <PureVegMark label={typedDining.pureVegLabel} />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h4
              className="text-sm font-semibold leading-snug sm:text-[15px]"
              style={{ color: 'var(--ink-primary)' }}
            >
              {dish.name}
            </h4>

            {dish.isChefSpecial && (
              <span
                className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider"
                style={{
                  backgroundColor: 'rgba(176, 131, 53, 0.16)',
                  color: 'var(--accent-cognac)',
                }}
              >
                <Sparkles size={10} aria-hidden="true" />
                Chef&apos;s Special
              </span>
            )}

            {dish.isCustomisable && (
              <span
                className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-medium"
                style={{
                  backgroundColor: 'var(--surface-limestone)',
                  color: 'var(--ink-muted)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <SlidersHorizontal size={10} aria-hidden="true" />
                {customisableText}
              </span>
            )}
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            {dish.quantity && (
              <span className="font-mono" style={{ color: 'var(--ink-muted)' }}>
                {dish.quantity}
              </span>
            )}
            {dish.description && (
              <span style={{ color: 'var(--ink-secondary)' }}>{dish.description}</span>
            )}
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        {dish.image && onInspectImage && (
          <button
            type="button"
            onClick={() => onInspectImage(dish)}
            aria-label={`Inspect photo of ${dish.name}`}
            className="group relative h-11 w-11 shrink-0 cursor-pointer overflow-hidden rounded-xl border transition-transform hover:scale-105"
            style={{ borderColor: 'var(--border-warm)' }}
          >
            <Image
              src={dish.image}
              alt={dish.name}
              fill
              sizes="44px"
              className="object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 transition-opacity group-hover:opacity-100"
            >
              <Expand size={12} color="#FFFFFF" />
            </span>
          </button>
        )}

        {formattedPrice && (
          <span
            className="font-mono min-w-[3.4rem] text-right text-sm font-semibold tabular-nums sm:text-base"
            style={{ color: 'var(--brand-prussian)' }}
          >
            {formattedPrice}
          </span>
        )}

        <WhatsAppLink
          message={enquiryMessage}
          modalTitle={`${typedSite.header.whatsappModalTitle} · ${dish.name}`}
          aria-label={`Enquire about ${dish.name} on WhatsApp`}
          title={typedPages.diningPage.orderWhatsappText}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-[var(--surface-limestone)]"
          style={{ color: 'var(--accent-olive)' }}
        >
          <MessageCircle size={15} aria-hidden="true" />
        </WhatsAppLink>
      </div>
    </div>
  );
}

export default function DiningExperience() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [lightboxItems, setLightboxItems] = useState<LightboxImageItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const showPrices = Boolean(typedSite.features?.showDiningPrices);

  const totalDishCount = useMemo(
    () => typedDining.categories.reduce((sum, cat) => sum + countCategoryDishes(cat), 0),
    [],
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Filtered categories when searching globally across all 240 dishes vs active category tab
  const displayedCategories = useMemo(() => {
    if (normalizedQuery) {
      return typedDining.categories
        .map((cat): CuisineCategory | null => {
          const directItems = (cat.items ?? []).filter((d) =>
            d.name.toLowerCase().includes(normalizedQuery),
          );
          const subcats = (cat.subcategories ?? [])
            .map((sub) => ({
              ...sub,
              items: sub.items.filter((d) => d.name.toLowerCase().includes(normalizedQuery)),
            }))
            .filter((sub) => sub.items.length > 0);

          if (directItems.length === 0 && subcats.length === 0) return null;

          return {
            ...cat,
            items: directItems.length > 0 ? directItems : undefined,
            subcategories: subcats.length > 0 ? subcats : undefined,
          };
        })
        .filter((c): c is CuisineCategory => Boolean(c));
    }

    if (selectedCategoryId === 'all') return typedDining.categories;

    const single = typedDining.categories.find((c) => c.id === selectedCategoryId);
    if (!single) return typedDining.categories;

    if (
      selectedSubcategoryId !== 'all' &&
      single.subcategories &&
      single.subcategories.some((s) => s.id === selectedSubcategoryId)
    ) {
      return [
        {
          ...single,
          subcategories: single.subcategories.filter((s) => s.id === selectedSubcategoryId),
        },
      ];
    }

    return [single];
  }, [normalizedQuery, selectedCategoryId, selectedSubcategoryId]);

  const matchedCount = useMemo(
    () => displayedCategories.reduce((sum, cat) => sum + countCategoryDishes(cat), 0),
    [displayedCategories],
  );

  const activeCategoryObj = useMemo(
    () => typedDining.categories.find((c) => c.id === selectedCategoryId) ?? null,
    [selectedCategoryId],
  );

  const spotlightSlides: CreativeSlideItem[] = useMemo(
    () =>
      typedDining.spotlights.map((spot) => ({
        id: spot.id,
        src: spot.image,
        alt: spot.title,
        caption: `${spot.title} — ${spot.subtitle}`,
        badge: spot.badge,
        isPortrait: Boolean(spot.isPortrait) || isPortraitAsset(spot.image),
      })),
    [],
  );

  const openSingleImageLightbox = (item: LightboxImageItem) => {
    setLightboxItems([item]);
    setLightboxIndex(0);
  };

  const openSpotlightLightbox = (idx: number) => {
    setLightboxItems(
      typedDining.spotlights.map((spot) => ({
        id: spot.id,
        src: spot.image,
        alt: spot.title,
        caption: `${spot.title} — ${spot.subtitle}`,
        locationTag: spot.badge,
      })),
    );
    setLightboxIndex(idx);
  };

  const openMocktailLightbox = (idx: number) => {
    setLightboxItems(
      typedDining.mocktailCounter.highlights.map((hl) => ({
        id: hl.id,
        src: hl.image,
        alt: hl.title,
        caption: `${hl.title} — ${hl.subtitle}`,
        locationTag: typedDining.mocktailCounter.heading,
      })),
    );
    setLightboxIndex(idx);
  };

  const handleSelectCategory = (catId: string) => {
    setSelectedCategoryId(catId);
    setSelectedSubcategoryId('all');
  };

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* 1. Chef's Visual Spotlight Carousel */}
      <section aria-labelledby="culinary-spotlight-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold" style={{ backgroundColor: 'var(--surface-sage-tint)', color: 'var(--accent-olive)' }}>
              <Leaf size={13} aria-hidden="true" />
              <span>{typedDining.pureVegLabel}</span>
            </div>
            <h2
              id="culinary-spotlight-heading"
              className="mt-2 font-display text-2xl font-semibold sm:text-3xl"
              style={{ color: 'var(--brand-prussian)' }}
            >
              {typedPages.diningPage.spotlightHeading}
            </h2>
          </div>

          {typedDining.timings && (
            <p className="font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
              {typedDining.timings}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <CreativeSlider
              slides={spotlightSlides}
              aspectClass="aspect-[16/10]"
              showThumbs
              onInspect={openSpotlightLightbox}
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {typedDining.spotlights.slice(0, 4).map((spot, idx) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => {
                  if (spot.categoryId) {
                    setSearchQuery('');
                    handleSelectCategory(spot.categoryId);
                    document
                      .getElementById('menu-explorer')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    openSpotlightLightbox(idx);
                  }
                }}
                className="flex cursor-pointer items-center gap-3.5 rounded-2xl p-3 text-left transition-all hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--surface-pearl)',
                  border: '1px solid var(--border-subtle)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl">
                  <Image
                    src={spot.image}
                    alt={spot.title}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span
                    className="font-mono text-[10px] font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--accent-cognac)' }}
                  >
                    {spot.badge}
                  </span>
                  <h3
                    className="mt-0.5 truncate font-display text-lg font-semibold"
                    style={{ color: 'var(--brand-prussian)' }}
                  >
                    {spot.title}
                  </h3>
                  <p className="line-clamp-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {spot.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Signature Mocktail Counter Showcase */}
      <section
        aria-labelledby="mocktail-counter-heading"
        className="overflow-hidden rounded-3xl p-6 sm:p-10"
        style={{
          backgroundColor: 'var(--brand-prussian)',
          color: 'var(--surface-alabaster)',
          border: '1px solid rgba(198, 155, 75, 0.35)',
          boxShadow: 'var(--shadow-elevated)',
        }}
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <SectionLabel
              index={typedDining.mocktailCounter.sectionLabel.index}
              label={typedDining.mocktailCounter.sectionLabel.label}
              accentColor="var(--accent-brass-bright)"
              darkSurface
            />

            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]"
              style={{
                backgroundColor: 'rgba(198, 155, 75, 0.16)',
                color: 'var(--accent-brass-bright)',
                border: '1px solid rgba(198, 155, 75, 0.38)',
              }}
            >
              <GlassWater size={12} aria-hidden="true" />
              {typedDining.mocktailCounter.badge}
            </span>

            <h2
              id="mocktail-counter-heading"
              className="font-display text-3xl font-semibold leading-tight sm:text-4xl"
              style={{ color: 'var(--surface-alabaster)' }}
            >
              {typedDining.mocktailCounter.heading}
            </h2>

            <p
              className="text-sm leading-relaxed sm:text-base"
              style={{ color: 'rgba(250, 247, 241, 0.82)' }}
            >
              {typedDining.mocktailCounter.description}
            </p>

            {typedDining.mocktailCounter.note && (
              <p className="font-mono text-xs" style={{ color: 'var(--accent-brass-bright)' }}>
                {typedDining.mocktailCounter.note}
              </p>
            )}

            <div className="pt-2">
              <WhatsAppLink
                message={typedDining.mocktailCounter.whatsappMessage}
                modalTitle={typedDining.mocktailCounter.heading}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold transition-transform hover:-translate-y-0.5 sm:text-sm"
                style={{
                  backgroundColor: 'var(--accent-brass-bright)',
                  color: 'var(--brand-prussian)',
                }}
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>{typedDining.mocktailCounter.ctaText}</span>
              </WhatsAppLink>
            </div>
          </div>

          {/* 3-Card Photo Grid with Portrait-Safe Framing */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
            {typedDining.mocktailCounter.highlights.map((hl, idx) => (
              <button
                key={hl.id}
                type="button"
                onClick={() => openMocktailLightbox(idx)}
                className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl text-left transition-transform hover:-translate-y-1"
                style={{
                  backgroundColor: 'rgba(250, 247, 241, 0.06)',
                  border: '1px solid rgba(198, 155, 75, 0.32)',
                }}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={hl.image}
                    alt={hl.title}
                    fill
                    sizes="(min-width: 640px) 220px, 85vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(16, 28, 44, 0.88) 0%, rgba(16, 28, 44, 0.15) 55%, transparent 100%)',
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3.5">
                    <h3
                      className="font-display text-base font-semibold"
                      style={{ color: 'var(--surface-alabaster)' }}
                    >
                      {hl.title}
                    </h3>
                    <p
                      className="mt-0.5 line-clamp-2 text-[11px]"
                      style={{ color: 'rgba(250, 247, 241, 0.78)' }}
                    >
                      {hl.subtitle}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Complete 240-Dish 13-Category Pure-Veg Menu Explorer */}
      <section
        id="menu-explorer"
        aria-labelledby="full-menu-heading"
        className="rounded-3xl p-4 sm:p-8"
        style={{
          backgroundColor: 'var(--surface-pearl)',
          border: '1px solid var(--border-warm)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        {/* Top Controls: Search + Total Counter */}
        <div className="flex flex-col justify-between gap-4 border-b pb-6 lg:flex-row lg:items-end" style={{ borderColor: 'var(--border-subtle)' }}>
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--accent-cognac)' }}>
              <UtensilsCrossed size={14} aria-hidden="true" />
              <span>
                {typedDining.categories.length} Categories · {totalDishCount}{' '}
                {typedPages.diningPage.dishCountLabel}
              </span>
            </div>
            <h2
              id="full-menu-heading"
              className="mt-1.5 font-display text-3xl font-semibold sm:text-4xl"
              style={{ color: 'var(--brand-prussian)' }}
            >
              {typedDining.restaurantName}
            </h2>
          </div>

          <div className="relative w-full lg:max-w-md">
            <Search
              size={17}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--ink-muted)' }}
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={typedPages.diningPage.searchPlaceholder}
              aria-label={typedPages.diningPage.searchPlaceholder}
              className="min-h-[46px] w-full rounded-full border py-2.5 pl-10 pr-10 text-base outline-none transition-colors focus:border-[var(--brand-prussian)] sm:text-sm"
              style={{
                backgroundColor: 'var(--surface-alabaster)',
                borderColor: 'var(--border-warm)',
                color: 'var(--ink-primary)',
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full hover:bg-[var(--surface-limestone)]"
                style={{ color: 'var(--ink-muted)' }}
              >
                <X size={15} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs (Hidden/Secondary banner during search) */}
        {!normalizedQuery && (
          <div className="mt-5">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleSelectCategory('all')}
                className="min-h-[40px] cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all"
                style={{
                  backgroundColor:
                    selectedCategoryId === 'all'
                      ? 'var(--brand-prussian)'
                      : 'var(--surface-limestone)',
                  color:
                    selectedCategoryId === 'all'
                      ? 'var(--surface-alabaster)'
                      : 'var(--ink-secondary)',
                  border:
                    selectedCategoryId === 'all'
                      ? '1px solid var(--brand-prussian)'
                      : '1px solid var(--border-subtle)',
                }}
              >
                All Categories ({totalDishCount})
              </button>

              {typedDining.categories.map((cat) => {
                const isActive = selectedCategoryId === cat.id;
                const count = countCategoryDishes(cat);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleSelectCategory(cat.id)}
                    className="min-h-[40px] cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all"
                    style={{
                      backgroundColor: isActive
                        ? 'var(--brand-prussian)'
                        : 'var(--surface-limestone)',
                      color: isActive
                        ? 'var(--surface-alabaster)'
                        : 'var(--ink-secondary)',
                      border: isActive
                        ? '1px solid var(--brand-prussian)'
                        : '1px solid var(--border-subtle)',
                    }}
                  >
                    {cat.name}{' '}
                    <span className="font-mono opacity-80">({count})</span>
                  </button>
                );
              })}
            </div>

            {/* Subcategory Filter Pills when single multi-section category is selected */}
            {activeCategoryObj?.subcategories &&
              activeCategoryObj.subcategories.length > 1 && (
                <div
                  className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl p-3"
                  style={{ backgroundColor: 'var(--surface-alabaster)' }}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedSubcategoryId('all')}
                    className="cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors"
                    style={{
                      backgroundColor:
                        selectedSubcategoryId === 'all'
                          ? 'var(--accent-cognac)'
                          : 'var(--surface-pearl)',
                      color:
                        selectedSubcategoryId === 'all'
                          ? '#FFFFFF'
                          : 'var(--ink-secondary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {typedPages.diningPage.allSubcategoriesLabel}
                  </button>
                  {activeCategoryObj.subcategories.map((sub) => {
                    const subActive = selectedSubcategoryId === sub.id;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => setSelectedSubcategoryId(sub.id)}
                        className="cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors"
                        style={{
                          backgroundColor: subActive
                            ? 'var(--accent-cognac)'
                            : 'var(--surface-pearl)',
                          color: subActive ? '#FFFFFF' : 'var(--ink-secondary)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        {sub.name} ({sub.items.length})
                      </button>
                    );
                  })}
                </div>
              )}
          </div>
        )}

        {/* Active Search Banner */}
        {normalizedQuery && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl px-4 py-2.5" style={{ backgroundColor: 'var(--surface-limestone)' }}>
            <p className="text-xs font-medium sm:text-sm" style={{ color: 'var(--brand-prussian)' }}>
              Showing <strong className="font-mono">{matchedCount}</strong> matching{' '}
              {matchedCount === 1 ? 'dish' : typedPages.diningPage.dishCountLabel} for &ldquo;
              {searchQuery.trim()}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="cursor-pointer text-xs font-semibold underline"
              style={{ color: 'var(--accent-cognac)' }}
            >
              {typedPages.diningPage.emptySearchResetText}
            </button>
          </div>
        )}

        {/* Dish Results */}
        {displayedCategories.length === 0 ? (
          <div className="py-16 text-center">
            <ChefHat
              size={34}
              className="mx-auto opacity-50"
              style={{ color: 'var(--accent-cognac)' }}
              aria-hidden="true"
            />
            <p
              className="mt-3 font-display text-2xl font-semibold"
              style={{ color: 'var(--brand-prussian)' }}
            >
              {typedPages.diningPage.emptySearchTitle}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                handleSelectCategory('all');
              }}
              className="btn-prussian mt-4 inline-flex min-h-[42px] cursor-pointer items-center rounded-full px-5 py-2 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--brand-prussian)',
                color: 'var(--surface-alabaster)',
              }}
            >
              {typedPages.diningPage.emptySearchResetText}
            </button>
          </div>
        ) : (
          <div className="mt-7 space-y-10">
            {displayedCategories.map((category) => (
              <div key={category.id} className="space-y-4">
                <div className="border-b pb-2.5" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3
                      className="font-display text-2xl font-semibold sm:text-3xl"
                      style={{ color: 'var(--brand-prussian)' }}
                    >
                      {category.name}
                    </h3>
                    <span
                      className="font-mono text-xs font-medium"
                      style={{ color: 'var(--accent-brass)' }}
                    >
                      {countCategoryDishes(category)} {typedPages.diningPage.dishCountLabel}
                    </span>
                  </div>
                  {category.description && (
                    <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--ink-muted)' }}>
                      {category.description}
                    </p>
                  )}
                </div>

                {/* Direct Category Items */}
                {category.items && category.items.length > 0 && (
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {category.items.map((dish) => (
                      <DishRow
                        key={dish.id}
                        dish={dish}
                        showPrice={showPrices}
                        customisableText={typedDining.customisableBadgeText}
                        onInspectImage={(d) =>
                          openSingleImageLightbox({
                            id: d.id,
                            src: d.image!,
                            alt: d.name,
                            caption: `${d.name}${formatPrice(d.price) ? ` · ${formatPrice(d.price)}` : ''}`,
                            locationTag: category.name,
                          })
                        }
                      />
                    ))}
                  </div>
                )}

                {/* Subcategory Sections */}
                {category.subcategories &&
                  category.subcategories.map((sub) => (
                    <div key={sub.id} className="space-y-3 pt-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4
                          className="font-display text-lg font-semibold italic sm:text-xl"
                          style={{ color: 'var(--accent-cognac)' }}
                        >
                          {sub.name}
                        </h4>
                        <span className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                          {sub.items.length} {typedPages.diningPage.dishCountLabel}
                        </span>
                      </div>

                      {sub.note && (
                        <p className="text-xs italic" style={{ color: 'var(--ink-muted)' }}>
                          {sub.note}
                        </p>
                      )}

                      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        {sub.items.map((dish) => (
                          <DishRow
                            key={dish.id}
                            dish={dish}
                            showPrice={showPrices}
                            customisableText={typedDining.customisableBadgeText}
                            onInspectImage={(d) =>
                              openSingleImageLightbox({
                                id: d.id,
                                src: d.image!,
                                alt: d.name,
                                caption: `${d.name}${formatPrice(d.price) ? ` · ${formatPrice(d.price)}` : ''}`,
                                locationTag: `${category.name} · ${sub.name}`,
                              })
                            }
                          />
                        ))}
                      </div>
                    </div>
                  ))}
              </div>
            ))}
          </div>
        )}
      </section>

      <LightboxModal
        images={lightboxItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
