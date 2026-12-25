'use client';

import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  MessageCircle,
  Quote,
  ShieldCheck,
  Star,
} from 'lucide-react';
import testimonialsJson from '@/data/testimonials.json';
import siteConfig from '@/data/site.json';
import pagesContent from '@/data/pages.json';
import SectionLabel from '@/components/shared/SectionLabel';
import WhatsAppLink from '@/components/shared/WhatsAppLink';
import { formatReviewDate, getInitials } from '@/lib/utils';
import type { PagesContent, SiteConfig, TestimonialsData } from '@/types';

const typedTestimonials = testimonialsJson as TestimonialsData;
const typedSite = siteConfig as SiteConfig;
const typedPages = pagesContent as PagesContent;

export default function TestimonialsPageClient() {
  const [sortBy, setSortBy] = useState<'highest' | 'newest'>('highest');
  const { testimonialsPage } = typedPages;

  const hasReviews = typedTestimonials.reviews.length > 0;
  const showGoogleRating =
    Boolean(typedSite.features?.showGoogleRating) && typedSite.googleRating !== null;

  const sortedReviews = useMemo(() => {
    const copy = [...typedTestimonials.reviews];
    if (sortBy === 'highest') {
      return copy.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    }
    return copy.sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
  }, [sortBy]);

  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Split */}
        <div className="grid grid-cols-1 items-end gap-8 border-b pb-10 lg:grid-cols-12" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="lg:col-span-7">
            <SectionLabel index={typedSite.estdYear} label={testimonialsPage.eyebrow} />
            <h1
              className="mt-4 font-display text-4xl font-semibold sm:text-5xl lg:text-6xl"
              style={{ color: 'var(--brand-prussian)' }}
            >
              {testimonialsPage.heading}
            </h1>
            <p
              className="mt-3 max-w-2xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {testimonialsPage.subtitle}
            </p>
          </div>

          {/* Google Profile Status Card */}
          <div
            className="rounded-3xl p-6 lg:col-span-5"
            style={{
              backgroundColor: 'var(--surface-pearl)',
              border: '1px solid var(--border-warm)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            {showGoogleRating && typedSite.googleRating !== null ? (
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Star
                      size={20}
                      fill="var(--accent-brass)"
                      style={{ color: 'var(--accent-brass)' }}
                      aria-hidden="true"
                    />
                    <span
                      className="font-display text-3xl font-semibold tabular-nums"
                      style={{ color: 'var(--brand-prussian)' }}
                    >
                      {typedSite.googleRating.toFixed(1)}
                    </span>
                    <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      {testimonialsPage.ratingSuffix}
                    </span>
                  </div>
                  {typeof typedSite.googleReviewCount === 'number' && (
                    <p className="mt-1 font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                      {typedSite.googleReviewCount} Verified Reviews
                    </p>
                  )}
                </div>

                {typedSite.googleReviewUrl && (
                  <a
                    href={typedSite.googleReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-prussian inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--brand-prussian)',
                      color: 'var(--surface-alabaster)',
                    }}
                  >
                    <span>{testimonialsPage.leaveReviewText}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider" style={{ backgroundColor: 'var(--surface-sage-tint)', color: 'var(--accent-olive)' }}>
                  <ShieldCheck size={13} aria-hidden="true" />
                  <span>{testimonialsPage.awaitingReviewsTitle}</span>
                </div>

                <p className="text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  {testimonialsPage.awaitingReviewsBody}
                </p>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  {typedSite.googleReviewUrl && (
                    <a
                      href={typedSite.googleReviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-prussian inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                      style={{
                        backgroundColor: 'var(--brand-prussian)',
                        color: 'var(--surface-alabaster)',
                      }}
                    >
                      <span>{testimonialsPage.leaveReviewText}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}

                  <WhatsAppLink
                    message={testimonialsPage.whatsappFeedbackMessage}
                    modalTitle={testimonialsPage.heading}
                    className="btn-outline-prussian inline-flex min-h-[42px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold"
                    style={{
                      borderColor: 'var(--brand-prussian)',
                      color: 'var(--brand-prussian)',
                    }}
                  >
                    <MessageCircle size={14} aria-hidden="true" />
                    <span>{testimonialsPage.whatsappFeedbackText}</span>
                  </WhatsAppLink>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Distinct Architectural Specification Strips (Non-Masonry!) */}
        <section className="mt-14" aria-labelledby="hospitality-pillars-heading">
          <h2
            id="hospitality-pillars-heading"
            className="font-display text-2xl font-semibold sm:text-3xl"
            style={{ color: 'var(--brand-prussian)' }}
          >
            {testimonialsPage.pillarsHeading}
          </h2>

          <div className="mt-6 space-y-4">
            {typedTestimonials.pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="grid grid-cols-1 items-center gap-4 rounded-3xl p-6 sm:p-8 lg:grid-cols-12"
                style={{
                  backgroundColor: 'var(--surface-pearl)',
                  border: '1px solid var(--border-subtle)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div className="lg:col-span-2">
                  <span
                    className="font-display text-5xl font-semibold italic leading-none"
                    style={{ color: 'var(--accent-brass)' }}
                  >
                    {pillar.number}
                  </span>
                </div>
                <div className="lg:col-span-4">
                  <h3
                    className="font-display text-2xl font-semibold"
                    style={{ color: 'var(--brand-prussian)' }}
                  >
                    {pillar.title}
                  </h3>
                </div>
                <div className="lg:col-span-6">
                  <p className="text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Published Guest Reviews Section (When reviews are populated) OR Ready Notice */}
        <section className="mt-14">
          {hasReviews ? (
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSortBy('highest')}
                    className="cursor-pointer rounded-full px-4 py-2 text-xs font-semibold"
                    style={{
                      backgroundColor:
                        sortBy === 'highest' ? 'var(--brand-prussian)' : 'var(--surface-pearl)',
                      color:
                        sortBy === 'highest' ? 'var(--surface-alabaster)' : 'var(--ink-secondary)',
                      border: '1px solid var(--border-warm)',
                    }}
                  >
                    {testimonialsPage.sortHighestLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSortBy('newest')}
                    className="cursor-pointer rounded-full px-4 py-2 text-xs font-semibold"
                    style={{
                      backgroundColor:
                        sortBy === 'newest' ? 'var(--brand-prussian)' : 'var(--surface-pearl)',
                      color:
                        sortBy === 'newest' ? 'var(--surface-alabaster)' : 'var(--ink-secondary)',
                      border: '1px solid var(--border-warm)',
                    }}
                  >
                    {testimonialsPage.sortNewestLabel}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {sortedReviews.map((review) => {
                  const formattedDate = formatReviewDate(review.date);
                  return (
                    <article
                      key={review.id}
                      className="flex flex-col justify-between rounded-3xl p-6 sm:p-7"
                      style={{
                        backgroundColor: 'var(--surface-pearl)',
                        border: '1px solid var(--border-subtle)',
                        boxShadow: 'var(--shadow-card)',
                      }}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <Quote size={24} style={{ color: 'var(--accent-brass)' }} aria-hidden="true" />
                          {review.rating !== null && (
                            <span
                              className="inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-xs font-semibold"
                              style={{
                                backgroundColor: 'var(--surface-limestone)',
                                color: 'var(--brand-prussian)',
                              }}
                            >
                              <Star size={12} fill="var(--accent-brass)" style={{ color: 'var(--accent-brass)' }} aria-hidden="true" />
                              {review.rating.toFixed(1)}
                            </span>
                          )}
                        </div>

                        <p className="mt-4 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                          &ldquo;{review.text}&rdquo;
                        </p>
                      </div>

                      <div
                        className="mt-6 flex items-center justify-between gap-3 border-t pt-4"
                        style={{ borderColor: 'var(--border-subtle)' }}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="flex h-10 w-10 items-center justify-center rounded-full font-mono text-xs font-semibold"
                            style={{
                              backgroundColor: 'var(--brand-prussian)',
                              color: 'var(--surface-alabaster)',
                            }}
                          >
                            {getInitials(review.authorName)}
                          </span>
                          <div>
                            <p className="text-sm font-semibold" style={{ color: 'var(--brand-prussian)' }}>
                              {review.authorName}
                            </p>
                            <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                              {[review.stayContext, review.authorLocation].filter(Boolean).join(' · ')}
                            </p>
                          </div>
                        </div>

                        {formattedDate && (
                          <span className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                            {formattedDate}
                          </span>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ) : (
            <div
              className="rounded-3xl p-6 text-center sm:p-8"
              style={{
                backgroundColor: 'var(--surface-limestone)',
                border: '1px solid var(--border-warm)',
              }}
            >
              {typedTestimonials.statusNotice && (
                <p className="font-medium text-sm sm:text-base" style={{ color: 'var(--brand-prussian)' }}>
                  {typedTestimonials.statusNotice}
                </p>
              )}
              <p className="mt-2 font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                {testimonialsPage.attributionText}
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
