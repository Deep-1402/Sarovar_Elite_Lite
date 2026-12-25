'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Quote, ShieldCheck, Star } from 'lucide-react';
import testimonialsJson from '@/data/testimonials.json';
import pagesContent from '@/data/pages.json';
import siteConfig from '@/data/site.json';
import SectionLabel from '@/components/shared/SectionLabel';
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from '@/lib/animationVariants';
import type { PagesContent, SiteConfig, TestimonialsData } from '@/types';

const typedTestimonials = testimonialsJson as TestimonialsData;
const typedPages = pagesContent as PagesContent;
const typedSite = siteConfig as SiteConfig;

export default function TestimonialsTeaser() {
  const shouldReduce = useReducedMotion();
  const { testimonials: sectionMeta } = typedPages.home;
  const hasGoogleRating =
    Boolean(typedSite.features?.showGoogleRating) && typedSite.googleRating !== null;

  return (
    <section className="py-16 sm:py-20 lg:py-24" aria-labelledby="home-testimonials-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
          variants={shouldReduce ? undefined : fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          <div className="max-w-2xl">
            <SectionLabel
              index={sectionMeta.sectionLabel.index}
              label={sectionMeta.sectionLabel.label}
            />
            <h2
              id="home-testimonials-heading"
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

          <div className="flex flex-wrap items-center gap-3">
            {hasGoogleRating && typedSite.googleRating !== null ? (
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--surface-limestone)',
                  border: '1px solid var(--border-warm)',
                  color: 'var(--brand-prussian)',
                }}
              >
                <Star
                  size={15}
                  fill="var(--accent-brass)"
                  style={{ color: 'var(--accent-brass)' }}
                  aria-hidden="true"
                />
                <span className="font-mono">{typedSite.googleRating.toFixed(1)}</span>
                <span>{sectionMeta.badgeText}</span>
              </div>
            ) : (
              <span
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px]"
                style={{
                  backgroundColor: 'var(--surface-limestone)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--ink-muted)',
                }}
              >
                <ShieldCheck size={14} style={{ color: 'var(--accent-olive)' }} aria-hidden="true" />
                {sectionMeta.googlePlaceholderTag}
              </span>
            )}

            <Link
              href="/testimonials"
              className="btn-outline-prussian inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold sm:text-sm"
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
        </motion.div>

        {/* Three Hospitality Promise Pillars OR Published Guest Reviews */}
        {typedTestimonials.reviews.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {typedTestimonials.reviews.slice(0, 3).map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-3xl p-6"
                style={{
                  backgroundColor: 'var(--surface-pearl)',
                  border: '1px solid var(--border-subtle)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div>
                  <Quote size={24} style={{ color: 'var(--accent-brass)' }} aria-hidden="true" />
                  <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>
                <div
                  className="mt-5 flex items-center justify-between border-t pt-4 text-xs"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div>
                    <p className="font-semibold" style={{ color: 'var(--brand-prussian)' }}>
                      {review.authorName}
                    </p>
                    {review.stayContext && (
                      <p style={{ color: 'var(--ink-muted)' }}>{review.stayContext}</p>
                    )}
                  </div>
                  {review.rating !== null && (
                    <span className="inline-flex items-center gap-1 font-mono font-semibold">
                      <Star size={12} fill="var(--accent-brass)" style={{ color: 'var(--accent-brass)' }} aria-hidden="true" />
                      {review.rating.toFixed(1)}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 gap-6 md:grid-cols-3"
            variants={shouldReduce ? undefined : staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          >
            {typedTestimonials.pillars.map((pillar) => (
              <motion.article
                key={pillar.number}
                variants={shouldReduce ? undefined : staggerItemVariants}
                className="rounded-3xl p-6 sm:p-7"
                style={{
                  backgroundColor: 'var(--surface-pearl)',
                  border: '1px solid var(--border-subtle)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <span
                  className="font-display text-4xl font-semibold italic leading-none"
                  style={{ color: 'var(--accent-brass)' }}
                >
                  {pillar.number}
                </span>
                <h3
                  className="mt-3 font-display text-xl font-semibold sm:text-2xl"
                  style={{ color: 'var(--brand-prussian)' }}
                >
                  {pillar.title}
                </h3>
                <p
                  className="mt-2.5 text-sm leading-relaxed"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {pillar.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
