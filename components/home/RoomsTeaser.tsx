'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import roomsJson from '@/data/rooms.json';
import pagesContent from '@/data/pages.json';
import SectionLabel from '@/components/shared/SectionLabel';
import RoomCard from '@/components/rooms/RoomCard';
import RoomDetailModal from '@/components/rooms/RoomDetailModal';
import type { PagesContent, RoomOption, RoomsData } from '@/types';

const typedRoomsData = roomsJson as RoomsData;
const typedPages = pagesContent as PagesContent;

export default function RoomsTeaser() {
  const [selectedRoom, setSelectedRoom] = useState<RoomOption | null>(null);
  const { rooms: sectionMeta } = typedPages.home;

  return (
    <section
      className="py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor: 'var(--page-bg-alt)' }}
      aria-labelledby="home-rooms-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionLabel
              index={sectionMeta.sectionLabel.index}
              label={sectionMeta.sectionLabel.label}
              accentColor="var(--accent-olive)"
            />
            <h2
              id="home-rooms-heading"
              className="mt-3 font-display text-3xl font-semibold sm:text-4xl lg:text-5xl"
              style={{ color: 'var(--brand-prussian)' }}
            >
              {sectionMeta.heading}
            </h2>
            <p
              className="mt-2.5 text-sm leading-relaxed sm:text-base"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {sectionMeta.subtitle}
            </p>
          </div>

          <Link
            href="/rooms"
            className="btn-outline-prussian inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-full border px-5 py-2.5 text-xs font-semibold sm:text-sm lg:self-auto"
            style={{
              borderColor: 'var(--brand-prussian)',
              color: 'var(--brand-prussian)',
              backgroundColor: 'var(--surface-pearl)',
            }}
          >
            <span>{sectionMeta.linkText}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {typedRoomsData.rooms.map((room) => (
            <RoomCard key={room.id} room={room} onInspect={setSelectedRoom} />
          ))}
        </div>
      </div>

      <RoomDetailModal room={selectedRoom} onClose={() => setSelectedRoom(null)} />
    </section>
  );
}
