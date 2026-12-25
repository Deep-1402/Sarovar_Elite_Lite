import type { Metadata } from 'next';
import pagesContent from '@/data/pages.json';
import siteConfig from '@/data/site.json';
import SectionLabel from '@/components/shared/SectionLabel';
import type { PagesContent, SiteConfig } from '@/types';

const typedPages = pagesContent as PagesContent;
const typedSite = siteConfig as SiteConfig;

export const metadata: Metadata = {
  title: typedPages.seo.terms.title,
  description: typedPages.seo.terms.description,
};

export default function TermsPage() {
  const { legal } = typedPages;

  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionLabel index={typedSite.estdYear} label={typedSite.name} />
        <h1
          className="mt-4 font-display text-4xl font-semibold sm:text-5xl"
          style={{ color: 'var(--brand-prussian)' }}
        >
          {legal.termsTitle}
        </h1>
        <p className="mt-2 font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
          {legal.termsUpdated}
        </p>

        <div className="mt-10 space-y-6">
          {legal.termsSections.map((sec) => (
            <section
              key={sec.heading}
              className="rounded-2xl p-6"
              style={{
                backgroundColor: 'var(--surface-pearl)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <h2
                className="font-display text-xl font-semibold"
                style={{ color: 'var(--brand-prussian)' }}
              >
                {sec.heading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                {sec.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
