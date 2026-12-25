'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Leaf, UtensilsCrossed } from 'lucide-react';
import hallsJson from '@/data/halls.json';
import pagesContent from '@/data/pages.json';
import SectionLabel from '@/components/shared/SectionLabel';
import HallCard from '@/components/halls/HallCard';
import HallDetailModal from '@/components/halls/HallDetailModal';
import type { HallOption, HallsData, PagesContent } from '@/types';

const typedHallsData = hallsJson as HallsData;
const typedPages = pagesContent as PagesContent;

export default function HallsPageClient() {
  const [selectedHall, setSelectedHall] = useState<HallOption | null>(null);
  const { hallsPage } = typedPages;

  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b pb-8" style={{ borderColor: 'var(--border-subtle)' }}>
          <SectionLabel
            index="03"
            label={hallsPage.eyebrow}
            accentColor="var(--accent-burgundy)"
          />
          <h1
            className="mt-4 font-display text-4xl font-semibold sm:text-5xl lg:text-6xl"
            style={{ color: 'var(--brand-prussian)' }}
          >
            {hallsPage.heading}
          </h1>
          <p
            className="mt-3 max-w-3xl text-base leading-relaxed sm:text-lg"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {hallsPage.subtitle}
          </p>

          {/* Scale Summary Strip */}
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {typedHallsData.halls.map((hall) => (
              <button
                key={`scale-${hall.id}`}
                type="button"
                onClick={() => setSelectedHall(hall)}
                className="flex cursor-pointer items-center justify-between rounded-2xl p-4 text-left transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--surface-pearl)',
                  border: '1px solid var(--border-warm)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-burgundy)' }}>
                    {hall.badge}
                  </p>
                  <p className="mt-0.5 font-display text-lg font-semibold" style={{ color: 'var(--brand-prussian)' }}>
                    {hall.name}
                  </p>
                </div>
                <span
                  className="font-display text-3xl font-semibold italic tabular-nums"
                  style={{ color: 'var(--accent-olive)' }}
                >
                  {hall.capacity}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Full Hall Cards */}
        <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {typedHallsData.halls.map((hall) => (
            <HallCard key={hall.id} hall={hall} onInspect={setSelectedHall} />
          ))}
        </div>

        {/* Pure-Veg Banquet Catering Callout */}
        <div
          className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl p-6 sm:p-8 lg:flex-row lg:items-center"
          style={{
            backgroundColor: 'var(--surface-pearl)',
            border: '1px solid var(--border-warm)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="flex items-start gap-4">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
              style={{
                backgroundColor: 'var(--surface-sage-tint)',
                color: 'var(--accent-olive)',
              }}
            >
              <Leaf size={22} aria-hidden="true" />
            </div>
            <div>
              <h2
                className="font-display text-2xl font-semibold"
                style={{ color: 'var(--brand-prussian)' }}
              >
                {hallsPage.cateringHeading}
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {typedHallsData.cateringNote}
              </p>
            </div>
          </div>

          <Link
            href="/dining"
            className="btn-prussian inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold sm:text-sm"
            style={{
              backgroundColor: 'var(--brand-prussian)',
              color: 'var(--surface-alabaster)',
            }}
          >
            <UtensilsCrossed size={15} aria-hidden="true" />
            <span>Explore Pure-Veg Menu</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <HallDetailModal hall={selectedHall} onClose={() => setSelectedHall(null)} />
    </div>
  );
}
