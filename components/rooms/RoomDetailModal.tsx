'use client';

import { useState } from 'react';
import { BedDouble, Check, Clock, Maximize2, MessageCircle, Users } from 'lucide-react';
import Modal from '@/components/shared/Modal';
import CreativeSlider, { type CreativeSlideItem } from '@/components/carousels/CreativeSlider';
import LightboxModal from '@/components/carousels/LightboxModal';
import WhatsAppLink from '@/components/shared/WhatsAppLink';
import PhoneNumbersList from '@/components/shared/PhoneNumbersList';
import { formatPrice, isPortraitAsset } from '@/lib/utils';
import roomsJson from '@/data/rooms.json';
import siteConfig from '@/data/site.json';
import pagesContent from '@/data/pages.json';
import type { PagesContent, RoomOption, RoomsData, SiteConfig } from '@/types';

const typedRoomsData = roomsJson as RoomsData;
const typedSite = siteConfig as SiteConfig;
const typedPages = pagesContent as PagesContent;

interface RoomDetailModalProps {
  room: RoomOption | null;
  onClose: () => void;
}

export default function RoomDetailModal({ room, onClose }: RoomDetailModalProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!room) return null;

  const formattedPrice = formatPrice(room.pricePerNight);
  const slides: CreativeSlideItem[] = room.images.map((src, idx) => ({
    id: `${room.id}-modal-${idx}`,
    src,
    alt: `${room.name} — interior view ${idx + 1}`,
    caption: `${room.name} · Photo ${idx + 1}`,
    isPortrait: isPortraitAsset(src),
  }));

  const lightboxItems = slides.map((s) => ({
    id: s.id,
    src: s.src,
    alt: s.alt,
    caption: s.caption,
    locationTag: room.category,
  }));

  return (
    <>
      <Modal
        isOpen={Boolean(room)}
        onClose={() => {
          setLightboxIndex(null);
          onClose();
        }}
        title={room.name}
        className="max-w-4xl"
      >
        <div className="space-y-6 p-5 sm:p-6">
          {/* Interactive Gallery Carousel + Thumbs */}
          <CreativeSlider
            slides={slides}
            aspectClass="aspect-[16/10] sm:aspect-[16/9]"
            showThumbs
            onInspect={(idx) => setLightboxIndex(idx)}
          />

          {/* Metadata Header Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider"
                style={{
                  backgroundColor: 'var(--brand-prussian)',
                  color: 'var(--surface-alabaster)',
                }}
              >
                {room.category}
              </span>
              {typeof room.roomCount === 'number' && room.roomCount > 0 && (
                <span
                  className="rounded-full px-3 py-1 font-mono text-xs font-medium"
                  style={{
                    backgroundColor: 'var(--surface-limestone)',
                    color: 'var(--ink-secondary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {room.roomCount} {typedRoomsData.roomsUnitLabel}
                </span>
              )}
            </div>

            {typedSite.features?.showRoomPrices && (
              <div>
                {formattedPrice ? (
                  <p className="flex items-baseline gap-1.5">
                    <span
                      className="font-display text-3xl font-semibold tabular-nums"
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
                      className="rounded-full px-3.5 py-1 font-mono text-xs font-semibold"
                      style={{
                        backgroundColor: 'var(--surface-champagne)',
                        color: 'var(--brand-prussian)',
                      }}
                    >
                      {room.priceFallbackText}
                    </span>
                  )
                )}
              </div>
            )}
          </div>

          {room.tagline && (
            <p className="text-base font-medium" style={{ color: 'var(--accent-cognac)' }}>
              {room.tagline}
            </p>
          )}

          <p className="text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
            {room.description}
          </p>

          {/* Specs Grid */}
          {(room.maxGuests ||
            room.beds ||
            room.bedType ||
            room.sizeSqFt ||
            typedSite.checkInTime ||
            typedSite.checkOutTime) && (
            <div
              className="grid grid-cols-1 gap-3 rounded-2xl p-4 sm:grid-cols-3"
              style={{
                backgroundColor: 'var(--surface-alabaster)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {typeof room.maxGuests === 'number' && room.maxGuests > 0 && (
                <div className="flex items-center gap-2.5 text-sm">
                  <Users size={16} style={{ color: 'var(--accent-brass)' }} aria-hidden="true" />
                  <span>
                    Max {room.maxGuests}{' '}
                    {room.maxGuests === 1 ? typedRoomsData.guestLabel : typedRoomsData.guestsLabel}
                  </span>
                </div>
              )}

              {(room.bedType || (typeof room.beds === 'number' && room.beds > 0)) && (
                <div className="flex items-center gap-2.5 text-sm">
                  <BedDouble size={16} style={{ color: 'var(--accent-brass)' }} aria-hidden="true" />
                  <span>
                    {room.bedType ??
                      `${room.beds} ${room.beds === 1 ? typedRoomsData.bedLabel : typedRoomsData.bedsLabel}`}
                  </span>
                </div>
              )}

              {typeof room.sizeSqFt === 'number' && room.sizeSqFt > 0 ? (
                <div className="flex items-center gap-2.5 text-sm">
                  <Maximize2 size={15} style={{ color: 'var(--accent-brass)' }} aria-hidden="true" />
                  <span className="font-mono">{room.sizeSqFt} sq.ft</span>
                </div>
              ) : (
                (typedSite.checkInTime || typedSite.checkOutTime) && (
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                    <Clock size={15} style={{ color: 'var(--accent-brass)' }} aria-hidden="true" />
                    <span>
                      {typedSite.checkInTime ? `In ${typedSite.checkInTime}` : ''}
                      {typedSite.checkInTime && typedSite.checkOutTime ? ' · ' : ''}
                      {typedSite.checkOutTime ? `Out ${typedSite.checkOutTime}` : ''}
                    </span>
                  </div>
                )
              )}
            </div>
          )}

          {/* Amenities List */}
          <div>
            <h3
              className="font-display text-lg font-semibold"
              style={{ color: 'var(--brand-prussian)' }}
            >
              {typedPages.roomsPage.amenitiesHeading}
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {room.amenities.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium sm:text-sm"
                  style={{
                    backgroundColor: 'var(--surface-limestone)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  <Check size={14} style={{ color: 'var(--accent-olive)' }} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Modal Sticky / Footer CTA */}
          <div
            className="flex flex-col items-stretch justify-between gap-4 border-t pt-5 sm:flex-row sm:items-center"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <PhoneNumbersList />

            <WhatsAppLink
              enabledOverride={room.whatsappEnquiryEnabled}
              message={room.ctaMessage}
              modalTitle={`${typedSite.header.whatsappModalTitle} · ${room.name}`}
              className="btn-prussian inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
              style={{
                backgroundColor: 'var(--brand-prussian)',
                color: 'var(--surface-alabaster)',
              }}
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>{typedPages.roomsPage.modalBookText}</span>
            </WhatsAppLink>
          </div>
        </div>
      </Modal>

      <LightboxModal
        images={lightboxItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
