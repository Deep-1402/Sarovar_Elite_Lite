'use client';

import pagesContent from '@/data/pages.json';
import SectionLabel from '@/components/shared/SectionLabel';
import ExpandingShowcase from '@/components/carousels/ExpandingShowcase';
import type { PagesContent } from '@/types';

const typedPages = pagesContent as PagesContent;

export default function ShowcaseSection() {
  const { showcase } = typedPages.home;

  return (
    <section className="py-16 sm:py-20 lg:py-24" aria-labelledby="showcase-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionLabel
              index={showcase.sectionLabel.index}
              label={showcase.sectionLabel.label}
            />
            <h2
              id="showcase-heading"
              className="mt-3 font-display text-3xl font-semibold sm:text-4xl lg:text-5xl"
              style={{ color: 'var(--brand-prussian)' }}
            >
              {showcase.heading}
            </h2>
          </div>

          <p
            className="max-w-md text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {showcase.subtitle}
          </p>
        </div>

        <ExpandingShowcase bays={showcase.bays} exploreLabel={showcase.exploreLabel} />
      </div>
    </section>
  );
}
