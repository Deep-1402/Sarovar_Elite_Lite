'use client';

import Link from 'next/link';
import { ArrowRight, Car, Clock, ExternalLink, MapPin, MessageCircle } from 'lucide-react';
import pagesContent from '@/data/pages.json';
import siteConfig from '@/data/site.json';
import SectionLabel from '@/components/shared/SectionLabel';
import PhoneNumbersList from '@/components/shared/PhoneNumbersList';
import WhatsAppLink from '@/components/shared/WhatsAppLink';
import MapEmbed from '@/components/contact/MapEmbed';
import type { PagesContent, SiteConfig } from '@/types';

const typedPages = pagesContent as PagesContent;
const typedSite = siteConfig as SiteConfig;

export default function LocationTeaser() {
  const { location } = typedPages.home;

  return (
    <section
      className="py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor: 'var(--page-bg)' }}
      aria-labelledby="home-location-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionLabel
              index={location.sectionLabel.index}
              label={location.sectionLabel.label}
              accentColor="var(--accent-cognac)"
            />
            <h2
              id="home-location-heading"
              className="mt-3 font-display text-3xl font-semibold sm:text-4xl lg:text-5xl"
              style={{ color: 'var(--brand-prussian)' }}
            >
              {location.heading}
            </h2>
          </div>

          <Link
            href="/contact"
            className="btn-outline-prussian inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-full border px-5 py-2.5 text-xs font-semibold sm:text-sm lg:self-auto"
            style={{
              borderColor: 'var(--brand-prussian)',
              color: 'var(--brand-prussian)',
              backgroundColor: 'var(--surface-pearl)',
            }}
          >
            <span>{location.viewMapText}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <MapEmbed heightClass="h-[340px] sm:h-[420px] lg:h-full lg:min-h-[420px]" />
          </div>

          <div
            className="flex flex-col justify-between gap-6 rounded-3xl p-6 sm:p-8 lg:col-span-5"
            style={{
              backgroundColor: 'var(--surface-pearl)',
              border: '1px solid var(--border-warm)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <MapPin
                  size={20}
                  className="mt-0.5 shrink-0"
                  style={{ color: 'var(--accent-cognac)' }}
                  aria-hidden="true"
                />
                <div>
                  <h3
                    className="font-mono text-xs font-semibold uppercase tracking-[0.18em]"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {typedPages.contactPage.addressLabel}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                    {typedSite.address}
                  </p>
                </div>
              </div>

              {(typedSite.checkInTime || typedSite.checkOutTime) && (
                <div className="flex items-start gap-3">
                  <Clock
                    size={18}
                    className="mt-0.5 shrink-0"
                    style={{ color: 'var(--accent-brass)' }}
                    aria-hidden="true"
                  />
                  <div className="text-sm">
                    <p
                      className="font-mono text-xs font-semibold uppercase tracking-[0.18em]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {typedPages.roomsPage.checkInOutLabel}
                    </p>
                    <p className="mt-1" style={{ color: 'var(--ink-secondary)' }}>
                      {typedSite.checkInTime ? `Check-in ${typedSite.checkInTime}` : ''}
                      {typedSite.checkInTime && typedSite.checkOutTime ? ' · ' : ''}
                      {typedSite.checkOutTime ? `Check-out ${typedSite.checkOutTime}` : ''}
                    </p>
                  </div>
                </div>
              )}

              {typedSite.parkingNote && (
                <div className="flex items-start gap-3">
                  <Car
                    size={18}
                    className="mt-0.5 shrink-0"
                    style={{ color: 'var(--accent-olive)' }}
                    aria-hidden="true"
                  />
                  <p className="text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                    {typedSite.parkingNote}
                  </p>
                </div>
              )}

              <div className="border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                <p
                  className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-[0.18em]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {typedPages.contactPage.phoneLabel}
                </p>
                <PhoneNumbersList />
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <WhatsAppLink
                message={location.whatsappMessage}
                modalTitle={typedSite.header.whatsappModalTitle}
                className="btn-prussian inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold sm:text-sm"
                style={{
                  backgroundColor: 'var(--brand-prussian)',
                  color: 'var(--surface-alabaster)',
                }}
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>{location.whatsappButtonText}</span>
              </WhatsAppLink>

              {typedSite.googleMapsUrl && (
                <a
                  href={typedSite.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-prussian inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold sm:text-sm"
                  style={{
                    borderColor: 'var(--border-warm)',
                    color: 'var(--brand-prussian)',
                  }}
                >
                  <span>{location.directionsText}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
