import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import pagesContent from '@/data/pages.json';
import type { PagesContent } from '@/types';

const typedPages = pagesContent as PagesContent;

export default function NotFound() {
  const { notFound } = typedPages;

  return (
    <div className="flex min-h-[65vh] items-center justify-center px-4 py-20">
      <div
        className="w-full max-w-lg rounded-3xl p-8 text-center sm:p-12"
        style={{
          backgroundColor: 'var(--surface-pearl)',
          border: '1px solid var(--border-warm)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <p
          className="font-display text-6xl font-semibold italic sm:text-7xl"
          style={{ color: 'var(--accent-brass)' }}
        >
          {notFound.code}
        </p>
        <h1
          className="mt-3 font-display text-3xl font-semibold"
          style={{ color: 'var(--brand-prussian)' }}
        >
          {notFound.heading}
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
          {notFound.description}
        </p>
        <Link
          href="/"
          className="btn-prussian mt-7 inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
          style={{
            backgroundColor: 'var(--brand-prussian)',
            color: 'var(--surface-alabaster)',
          }}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{notFound.homeButtonText}</span>
        </Link>
      </div>
    </div>
  );
}
