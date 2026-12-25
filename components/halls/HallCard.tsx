'use client';

import { Check, Eye, Maximize2, MessageCircle, Sparkles, Users } from 'lucide-react';
import CreativeSlider, { type CreativeSlideItem } from '@/components/carousels/CreativeSlider';
import WhatsAppLink from '@/components/shared/WhatsAppLink';
import { formatPrice, isPortraitAsset } from '@/lib/utils';
import siteConfig from '@/data/site.json';
import pagesContent from '@/data/pages.json';
import type { HallOption, PagesContent, SiteConfig } from '@/types';

const typedSite = siteConfig as SiteConfig;
const typedPages = pagesContent as PagesContent;

interface HallCardProps {
  hall: HallOption;
  onInspect: (hall: HallOption) => void;
}

export default function HallCard({ hall, onInspect }: HallCardProps) {
  const formattedPrice = formatPrice(hall.priceStarting);
  const showPrice = Boolean(typedSite.features?.showHallPrices);

  const slides: CreativeSlideItem[] = hall.images.map((src, idx) => ({
    id: `${hall.id}-slide-${idx}`,
    src,
    alt: `${hall.name} — view ${idx + 1}`,
    isPortrait: isPortraitAsset(src),
  }));

  return (
    <article
      className="flex flex-col overflow-hidden rounded-3xl transition-transform duration-300 hover:-translate-y-1"
      style={{
        backgroundColor: 'var(--surface-pearl)',
        border: '1px solid var(--border-subtle)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      <div className="relative p-3 pb-0">
        <CreativeSlider slides={slides} aspectClass="aspect-[4/3]" showCursor={false} />

        {hall.badge && (
          <span
            className="pointer-events-none absolute bottom-3 left-6 z-20 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.15em]"
            style={{
              backgroundColor: 'rgba(116, 36, 52, 0.9)',
              color: 'var(--surface-alabaster)',
              border: '1px solid rgba(198, 155, 75, 0.45)',
            }}
          >
            {hall.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3
          className="font-display text-2xl font-semibold leading-tight"
          style={{ color: 'var(--brand-prussian)' }}
        >
          {hall.name}
        </h3>

        <p className="mt-1 text-xs font-medium leading-snug" style={{ color: 'var(--accent-burgundy)' }}>
          {hall.tagline}
        </p>

        {/* Capacity & Area Spec Row */}
        <div
          className="mt-4 flex flex-wrap items-center gap-4 border-y py-2.5 text-xs"
          style={{
            borderColor: 'var(--border-subtle)',
            color: 'var(--ink-secondary)',
          }}
        >
          <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: 'var(--brand-prussian)' }}>
            <Users size={15} style={{ color: 'var(--accent-olive)' }} aria-hidden="true" />
            <span>{hall.capacityLabel}</span>
          </span>

          {typeof hall.areaSqFt === 'number' && hall.areaSqFt > 0 && (
            <span className="inline-flex items-center gap-1.5 font-mono">
              <Maximize2 size={13} style={{ color: 'var(--accent-brass)' }} aria-hidden="true" />
              <span>{hall.areaSqFt} sq.ft</span>
            </span>
          )}
        </div>

        <p className="mt-3.5 line-clamp-3 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          {hall.description}
        </p>

        {/* Seating Layout Mini Matrix */}
        {hall.seatingLayouts && hall.seatingLayouts.length > 0 && (
          <div className="mt-4 grid grid-cols-3 gap-2">
            {hall.seatingLayouts.slice(0, 3).map((layout) => (
              <div
                key={layout.style}
                className="rounded-xl p-2 text-center"
                style={{ backgroundColor: 'var(--surface-limestone)' }}
              >
                <p
                  className="font-display text-lg font-semibold tabular-nums leading-none"
                  style={{ color: 'var(--brand-prussian)' }}
                >
                  {layout.capacity}
                </p>
                <p className="mt-1 truncate text-[10px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                  {layout.style}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Ideal Occasions Pills */}
        {hall.idealFor.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {hall.idealFor.slice(0, 3).map((occ) => (
              <span
                key={occ}
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium"
                style={{
                  backgroundColor: 'var(--surface-sage-tint)',
                  color: 'var(--accent-olive)',
                }}
              >
                <Sparkles size={10} aria-hidden="true" />
                <span>{occ}</span>
              </span>
            ))}
          </div>
        )}

        <ul className="mt-3 space-y-1">
          {hall.amenities.slice(0, 3).map((amenity) => (
            <li key={amenity} className="flex items-center gap-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
              <Check size={12} style={{ color: 'var(--accent-olive)' }} aria-hidden="true" />
              <span>{amenity}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          {showPrice && (
            <div className="mb-3">
              {formattedPrice ? (
                <p className="flex items-baseline gap-1.5">
                  <span className="font-display text-2xl font-semibold" style={{ color: 'var(--brand-prussian)' }}>
                    {formattedPrice}
                  </span>
                  {hall.priceUnit && (
                    <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                      {hall.priceUnit}
                    </span>
                  )}
                </p>
              ) : (
                hall.priceFallbackText && (
                  <span
                    className="inline-block rounded-full px-3 py-1 font-mono text-[11px] font-medium"
                    style={{
                      backgroundColor: 'var(--surface-limestone)',
                      color: 'var(--brand-prussian)',
                    }}
                  >
                    {hall.priceFallbackText}
                  </span>
                )
              )}
            </div>
          )}

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onInspect(hall)}
              className="btn-outline-prussian inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors"
              style={{
                borderColor: 'var(--brand-prussian)',
                color: 'var(--brand-prussian)',
              }}
            >
              <Eye size={14} aria-hidden="true" />
              <span>{typedPages.hallsPage.viewDetailsText}</span>
            </button>

            <WhatsAppLink
              enabledOverride={hall.whatsappEnquiryEnabled}
              message={hall.ctaMessage}
              modalTitle={`${typedSite.header.whatsappModalTitle} · ${hall.name}`}
              className="btn-prussian inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--brand-prussian)',
                color: 'var(--surface-alabaster)',
              }}
            >
              <MessageCircle size={14} aria-hidden="true" />
              <span>{typedPages.home.halls.enquireText}</span>
            </WhatsAppLink>
          </div>
        </div>
      </div>
    </article>
  );
}
