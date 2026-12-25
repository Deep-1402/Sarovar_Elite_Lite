'use client';

import { useState } from 'react';
import { Clock } from 'lucide-react';
import roomsJson from '@/data/rooms.json';
import siteConfig from '@/data/site.json';
import pagesContent from '@/data/pages.json';
import SectionLabel from '@/components/shared/SectionLabel';
import RoomCard from '@/components/rooms/RoomCard';
import RoomDetailModal from '@/components/rooms/RoomDetailModal';
import type { PagesContent, RoomCategoryId, RoomOption, RoomsData, SiteConfig } from '@/types';

const typedRoomsData = roomsJson as RoomsData;
const typedSite = siteConfig as SiteConfig;
const typedPages = pagesContent as PagesContent;

export default function RoomsPageClient() {
  const [activeCategory, setActiveCategory] = useState<'all' | RoomCategoryId>('all');
  const [selectedRoom, setSelectedRoom] = useState<RoomOption | null>(null);

  const { roomsPage } = typedPages;

  const filteredRooms =
    activeCategory === 'all'
      ? typedRoomsData.rooms
      : typedRoomsData.rooms.filter((r) => r.category === activeCategory);

  const activeCategoryMeta =
    activeCategory === 'all'
      ? null
      : typedRoomsData.categories.find((c) => c.id === activeCategory) ?? null;

  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Band */}
        <div className="flex flex-col justify-between gap-6 border-b pb-8 lg:flex-row lg:items-end" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="max-w-3xl">
            <SectionLabel
              index={String(typedRoomsData.totalRooms)}
              label={roomsPage.eyebrow}
              accentColor="var(--accent-olive)"
            />
            <h1
              className="mt-4 font-display text-4xl font-semibold sm:text-5xl lg:text-6xl"
              style={{ color: 'var(--brand-prussian)' }}
            >
              {roomsPage.heading}
            </h1>
            <p
              className="mt-3 text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {roomsPage.subtitle}
            </p>
          </div>

          {(typedSite.checkInTime || typedSite.checkOutTime) && (
            <div
              className="inline-flex shrink-0 items-center gap-3 self-start rounded-2xl px-4 py-3 text-xs sm:text-sm lg:self-auto"
              style={{
                backgroundColor: 'var(--surface-pearl)',
                border: '1px solid var(--border-warm)',
                color: 'var(--brand-prussian)',
              }}
            >
              <Clock size={16} style={{ color: 'var(--accent-brass)' }} aria-hidden="true" />
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                  {roomsPage.checkInOutLabel}
                </p>
                <p className="font-medium">
                  {typedSite.checkInTime ? `Check-in ${typedSite.checkInTime}` : ''}
                  {typedSite.checkInTime && typedSite.checkOutTime ? ' · ' : ''}
                  {typedSite.checkOutTime ? `Check-out ${typedSite.checkOutTime}` : ''}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className="min-h-[42px] cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm"
            style={{
              backgroundColor:
                activeCategory === 'all' ? 'var(--brand-prussian)' : 'var(--surface-pearl)',
              color:
                activeCategory === 'all' ? 'var(--surface-alabaster)' : 'var(--ink-secondary)',
              border:
                activeCategory === 'all'
                  ? '1px solid var(--brand-prussian)'
                  : '1px solid var(--border-warm)',
            }}
          >
            {roomsPage.filterAllLabel}
          </button>

          {typedRoomsData.categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className="min-h-[42px] cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm"
                style={{
                  backgroundColor: isSelected ? 'var(--brand-prussian)' : 'var(--surface-pearl)',
                  color: isSelected ? 'var(--surface-alabaster)' : 'var(--ink-secondary)',
                  border: isSelected
                    ? '1px solid var(--brand-prussian)'
                    : '1px solid var(--border-warm)',
                }}
              >
                {cat.badgeText}
              </button>
            );
          })}
        </div>

        {/* Selected Category Editorial Summary */}
        {activeCategoryMeta && (
          <div
            className="mt-5 rounded-2xl p-4 sm:p-5"
            style={{
              backgroundColor: 'var(--surface-limestone)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <h2
              className="font-display text-xl font-semibold"
              style={{ color: 'var(--brand-prussian)' }}
            >
              {activeCategoryMeta.title}
            </h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {activeCategoryMeta.subtitle}
            </p>
          </div>
        )}

        {/* Rooms Grid */}
        <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2">
          {filteredRooms.map((room) => (
            <RoomCard key={room.id} room={room} onInspect={setSelectedRoom} />
          ))}
        </div>
      </div>

      <RoomDetailModal room={selectedRoom} onClose={() => setSelectedRoom(null)} />
    </div>
  );
}
