'use client';

import { BedDouble, Check, Eye, Maximize2, MessageCircle, Users } from 'lucide-react';
import CreativeSlider, { type CreativeSlideItem } from '@/components/carousels/CreativeSlider';
import WhatsAppLink from '@/components/shared/WhatsAppLink';
import { formatPrice, isPortraitAsset } from '@/lib/utils';
import roomsJson from '@/data/rooms.json';
import siteConfig from '@/data/site.json';
import pagesContent from '@/data/pages.json';
import type { PagesContent, RoomOption, RoomsData, SiteConfig } from '@/types';

const typedRoomsData = roomsJson as RoomsData;
const typedSite = siteConfig as SiteConfig;
const typedPages = pagesContent as PagesContent;

interface RoomCardProps {
  room: RoomOption;
  onInspect: (room: RoomOption) => void;
}

export default function RoomCard({ room, onInspect }: RoomCardProps) {
  const formattedPrice = formatPrice(room.pricePerNight);
  const showPriceSection = Boolean(typedSite.features?.showRoomPrices);

  const slides: CreativeSlideItem[] = room.images.map((src, idx) => ({
    id: `${room.id}-slide-${idx}`,
    src,
    alt: `${room.name} — view ${idx + 1}`,
    isPortrait: isPortraitAsset(src),
  }));

  const countBadge =
    typeof room.roomCount === 'number' && room.roomCount > 0
      ? `${room.roomCount} ${typedRoomsData.roomsUnitLabel}`
      : null;

  return (
    <article
      className="flex flex-col overflow-hidden rounded-3xl transition-transform duration-300 hover:-translate-y-1"
      style={{
        backgroundColor: 'var(--surface-pearl)',
        border: '1px solid var(--border-subtle)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      {/* Top Media Slider */}
      <div className="relative p-3 pb-0">
        <CreativeSlider slides={slides} aspectClass="aspect-[4/3]" showCursor={false} />

        {/* Category + Inventory Pill */}
        <div className="pointer-events-none absolute bottom-3 left-6 z-20 flex flex-wrap gap-2">
          <span
            className="rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] shadow-sm"
            style={{
              backgroundColor: 'rgba(22, 40, 62, 0.88)',
              color: 'var(--surface-alabaster)',
              border: '1px solid rgba(198, 155, 75, 0.45)',
            }}
          >
            {room.category}
            {countBadge ? ` · ${countBadge}` : ''}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3
              className="font-display text-2xl font-semibold leading-tight"
              style={{ color: 'var(--brand-prussian)' }}
            >
              {room.name}
            </h3>
            {room.tagline && (
              <p className="mt-1 text-xs font-medium leading-snug" style={{ color: 'var(--accent-cognac)' }}>
                {room.tagline}
              </p>
            )}
          </div>
        </div>

        {/* Guarded Specs Row */}
        {(room.maxGuests || room.beds || room.bedType || room.sizeSqFt) && (
          <div
            className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-y py-2.5 text-xs"
            style={{
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-secondary)',
            }}
          >
            {typeof room.maxGuests === 'number' && room.maxGuests > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <Users size={14} style={{ color: 'var(--accent-brass)' }} aria-hidden="true" />
                <span>
                  {room.maxGuests}{' '}
                  {room.maxGuests === 1 ? typedRoomsData.guestLabel : typedRoomsData.guestsLabel}
                </span>
              </span>
            )}

            {(room.bedType || (typeof room.beds === 'number' && room.beds > 0)) && (
              <span className="inline-flex items-center gap-1.5">
                <BedDouble size={14} style={{ color: 'var(--accent-brass)' }} aria-hidden="true" />
                <span>
                  {room.bedType ??
                    `${room.beds} ${room.beds === 1 ? typedRoomsData.bedLabel : typedRoomsData.bedsLabel}`}
                </span>
              </span>
            )}

            {typeof room.sizeSqFt === 'number' && room.sizeSqFt > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <Maximize2 size={13} style={{ color: 'var(--accent-brass)' }} aria-hidden="true" />
                <span className="font-mono">{room.sizeSqFt} sq.ft</span>
              </span>
            )}
          </div>
        )}

        <p className="mt-3.5 line-clamp-3 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          {room.description}
        </p>

        {/* Highlighted Amenities */}
        {room.amenities.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {room.amenities.slice(0, 4).map((amenity) => (
              <li
                key={amenity}
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium"
                style={{
                  backgroundColor: 'var(--surface-limestone)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <Check size={11} style={{ color: 'var(--accent-olive)' }} aria-hidden="true" />
                <span>{amenity}</span>
              </li>
            ))}
            {room.amenities.length > 4 && (
              <li
                className="inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[11px]"
                style={{
                  backgroundColor: 'var(--surface-champagne)',
                  color: 'var(--brand-prussian)',
                }}
              >
                +{room.amenities.length - 4}
              </li>
            )}
          </ul>
        )}

        {/* Tariff + Actions */}
        <div
          className="mt-auto pt-5"
        >
          {showPriceSection && (
            <div className="mb-4 flex items-baseline justify-between gap-2">
              {formattedPrice ? (
                <p className="flex items-baseline gap-1.5">
                  <span
                    className="font-display text-2xl font-semibold tabular-nums"
                    style={{ color: 'var(--brand-prussian)' }}
                  >
                    {formattedPrice}
                  </span>
                  {room.priceUnit && (
                    <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                      {room.priceUnit}
                    </span>
                  )}
                </p>
              ) : (
                room.priceFallbackText && (
                  <span
                    className="inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-medium"
                    style={{
                      backgroundColor: 'var(--surface-limestone)',
                      color: 'var(--brand-prussian)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {room.priceFallbackText}
                  </span>
                )
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onInspect(room)}
              className="btn-outline-prussian inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors"
              style={{
                borderColor: 'var(--brand-prussian)',
                color: 'var(--brand-prussian)',
                backgroundColor: 'transparent',
              }}
            >
              <Eye size={14} aria-hidden="true" />
              <span>{typedPages.roomsPage.viewDetailsText}</span>
            </button>

            <WhatsAppLink
              enabledOverride={room.whatsappEnquiryEnabled}
              message={room.ctaMessage}
              modalTitle={`${typedSite.header.whatsappModalTitle} · ${room.name}`}
              className="btn-prussian inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: 'var(--brand-prussian)',
                color: 'var(--surface-alabaster)',
              }}
            >
              <MessageCircle size={14} aria-hidden="true" />
              <span>{typedPages.roomsPage.bookText}</span>
            </WhatsAppLink>
          </div>
        </div>
      </div>
    </article>
  );
}
