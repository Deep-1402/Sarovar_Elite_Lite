import type { Metadata } from 'next';
import diningJson from '@/data/dining.json';
import pagesContent from '@/data/pages.json';
import siteConfig from '@/data/site.json';
import SectionLabel from '@/components/shared/SectionLabel';
import DiningExperience from '@/components/dining/DiningExperience';
import { countCategoryDishes } from '@/lib/utils';
import type { DiningData, PagesContent, SiteConfig } from '@/types';

const typedDining = diningJson as DiningData;
const typedPages = pagesContent as PagesContent;
const typedSite = siteConfig as SiteConfig;

export const metadata: Metadata = {
  title: typedPages.seo.dining.title,
  description: typedPages.seo.dining.description,
};

export default function DiningPage() {
  const { diningPage } = typedPages;
  const totalDishes = typedDining.categories.reduce(
    (sum, cat) => sum + countCategoryDishes(cat),
    0,
  );

  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 border-b pb-8" style={{ borderColor: 'var(--border-subtle)' }}>
          <SectionLabel
            index={`${totalDishes}`}
            label={diningPage.eyebrow}
            accentColor="var(--accent-cognac)"
          />
          <h1
            className="mt-4 font-display text-4xl font-semibold sm:text-5xl lg:text-6xl"
            style={{ color: 'var(--brand-prussian)' }}
          >
            {diningPage.heading}
          </h1>
          <p
            className="mt-3 max-w-3xl text-base leading-relaxed sm:text-lg"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {diningPage.subtitle}
          </p>
          <p
            className="mt-2 font-mono text-xs uppercase tracking-[0.18em]"
            style={{ color: 'var(--accent-olive)' }}
          >
            {typedSite.pureVegLabel} · {typedDining.categories.length} Categories · {totalDishes} Dishes
          </p>
        </div>

        <DiningExperience />
      </div>
    </div>
  );
}
