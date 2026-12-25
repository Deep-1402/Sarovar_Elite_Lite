'use client';

import { useState } from 'react';
import { Check, Leaf, MessageCircle, Sparkles, Users } from 'lucide-react';
import Modal from '@/components/shared/Modal';
import CreativeSlider, { type CreativeSlideItem } from '@/components/carousels/CreativeSlider';
import LightboxModal from '@/components/carousels/LightboxModal';
import WhatsAppLink from '@/components/shared/WhatsAppLink';
import PhoneNumbersList from '@/components/shared/PhoneNumbersList';
import { formatPrice, isPortraitAsset } from '@/lib/utils';
import hallsJson from '@/data/halls.json';
import siteConfig from '@/data/site.json';
import pagesContent from '@/data/pages.json';
import type { HallOption, HallsData, PagesContent, SiteConfig } from '@/types';

const typedHallsData = hallsJson as HallsData;
const typedSite = siteConfig as SiteConfig;
const typedPages = pagesContent as PagesContent;

interface HallDetailModalProps {
  hall: HallOption | null;
  onClose: () => void;
}

export default function HallDetailModal({ hall, onClose }: HallDetailModalProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!hall) return null;

  const formattedPrice = formatPrice(hall.priceStarting);
  const slides: CreativeSlideItem[] = hall.images.map((src, idx) => ({
    id: `${hall.id}-modal-${idx}`,
    src,
    alt: `${hall.name} — view ${idx + 1}`,
    caption: `${hall.name} · Photo ${idx + 1}`,
    isPortrait: isPortraitAsset(src),
  }));

  const lightboxItems = slides.map((s) => ({
    id: s.id,
    src: s.src,
    alt: s.alt,
    caption: s.caption,
    locationTag: hall.capacityLabel,
  }));

  return (
    <>
      <Modal
        isOpen={Boolean(hall)}
        onClose={() => {
          setLightboxIndex(null);
          onClose();
        }}
        title={hall.name}
        className="max-w-4xl"
      >
        <div className="space-y-6 p-5 sm:p-6">
          <CreativeSlider
            slides={slides}
            aspectClass="aspect-[16/10] sm:aspect-[16/9]"
            showThumbs={slides.length > 1}
            onInspect={(idx) => setLightboxIndex(idx)}
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {hall.badge && (
                <span
                  className="rounded-full px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider"
                  style={{
                    backgroundColor: 'var(--accent-burgundy)',
                    color: 'var(--surface-alabaster)',
                  }}
                >
                  {hall.badge}
                </span>
              )}
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium"
                style={{
                  backgroundColor: 'var(--surface-sage-tint)',
                  color: 'var(--accent-olive)',
                }}
              >
                <Users size={13} aria-hidden="true" />
                {hall.capacityLabel}
              </span>
            </div>

            {typedSite.features?.showHallPrices && (
              <div>
                {formattedPrice ? (
                  <p className="font-display text-2xl font-semibold" style={{ color: 'var(--brand-prussian)' }}>
                    {formattedPrice} {hall.priceUnit ?? ''}
                  </p>
                ) : (
                  hall.priceFallbackText && (
                    <span
                      className="rounded-full px-3 py-1 font-mono text-xs"
                      style={{ backgroundColor: 'var(--surface-limestone)', color: 'var(--brand-prussian)' }}
                    >
                      {hall.priceFallbackText}
                    </span>
                  )
                )}
              </div>
            )}
          </div>

          <p className="text-base font-medium" style={{ color: 'var(--accent-cognac)' }}>
            {hall.tagline}
          </p>

          <p className="text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
            {hall.description}
          </p>

          {/* Seating Matrix */}
          {hall.seatingLayouts && hall.seatingLayouts.length > 0 && (
            <div>
              <h3
                className="font-display text-lg font-semibold"
                style={{ color: 'var(--brand-prussian)' }}
              >
                {typedPages.hallsPage.seatingHeading}
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {hall.seatingLayouts.map((layout) => (
                  <div
                    key={layout.style}
                    className="rounded-2xl p-4"
                    style={{
                      backgroundColor: 'var(--surface-alabaster)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <p
                      className="font-display text-2xl font-semibold tabular-nums"
                      style={{ color: 'var(--brand-prussian)' }}
                    >
                      {layout.capacity}
                    </p>
                    <p className="mt-1 text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      {layout.style}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Ideal Occasions */}
          {hall.idealFor.length > 0 && (
            <div>
              <h3
                className="font-display text-lg font-semibold"
                style={{ color: 'var(--brand-prussian)' }}
              >
                {typedPages.hallsPage.idealForHeading}
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {hall.idealFor.map((occ) => (
                  <span
                    key={occ}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium"
                    style={{
                      backgroundColor: 'var(--surface-sage-tint)',
                      color: 'var(--accent-olive)',
                    }}
                  >
                    <Sparkles size={12} aria-hidden="true" />
                    {occ}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Amenities */}
          <div>
            <h3
              className="font-display text-lg font-semibold"
              style={{ color: 'var(--brand-prussian)' }}
            >
              {typedPages.hallsPage.amenitiesHeading}
            </h3>
            <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {hall.amenities.map((amenity) => (
                <li
                  key={amenity}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium sm:text-sm"
                  style={{ backgroundColor: 'var(--surface-limestone)' }}
                >
                  <Check size={14} style={{ color: 'var(--accent-olive)' }} aria-hidden="true" />
                  <span>{amenity}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Catering Note */}
          <div
            className="flex items-start gap-3 rounded-2xl p-4"
            style={{
              backgroundColor: 'var(--surface-sage-tint)',
              border: '1px solid rgba(74, 93, 35, 0.25)',
            }}
          >
            <Leaf size={18} className="mt-0.5 shrink-0" style={{ color: 'var(--accent-olive)' }} aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-olive)' }}>
                {typedPages.hallsPage.cateringHeading}
              </p>
              <p className="mt-1 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {typedHallsData.cateringNote}
              </p>
            </div>
          </div>

          <div
            className="flex flex-col items-stretch justify-between gap-4 border-t pt-5 sm:flex-row sm:items-center"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <PhoneNumbersList />

            <WhatsAppLink
              enabledOverride={hall.whatsappEnquiryEnabled}
              message={hall.ctaMessage}
              modalTitle={`${typedSite.header.whatsappModalTitle} · ${hall.name}`}
              className="btn-prussian inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
              style={{
                backgroundColor: 'var(--brand-prussian)',
                color: 'var(--surface-alabaster)',
              }}
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>{typedPages.hallsPage.enquireButtonText}</span>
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
