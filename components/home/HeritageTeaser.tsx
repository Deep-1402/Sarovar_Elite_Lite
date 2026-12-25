'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import pagesContent from '@/data/pages.json';
import SectionLabel from '@/components/shared/SectionLabel';
import { fadeUpVariants } from '@/lib/animationVariants';
import type { PagesContent } from '@/types';

const typedPages = pagesContent as PagesContent;

export default function HeritageTeaser() {
  const shouldReduce = useReducedMotion();
  const { heritage } = typedPages.home;

  return (
    <section
      className="py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor: 'var(--page-bg-alt)' }}
      aria-labelledby="heritage-teaser-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Portrait Architectural Image Frame (Strict Portrait Container) */}
          <motion.div
            className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
            variants={shouldReduce ? undefined : fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          >
            <div
              className="aspect-[2/3] overflow-hidden rounded-3xl p-2"
              style={{
                backgroundColor: 'var(--surface-pearl)',
                border: '1px solid var(--border-warm)',
                boxShadow: 'var(--shadow-elevated)',
              }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-2xl">
                <Image
                  src={heritage.image}
                  alt={heritage.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 38vw, 90vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Heritage Stamp Badge */}
            <div
              className="absolute -bottom-4 right-4 rounded-2xl px-5 py-3.5 shadow-lg sm:right-6"
              style={{
                backgroundColor: 'var(--brand-prussian)',
                color: 'var(--surface-alabaster)',
                border: '1px solid var(--accent-brass)',
              }}
            >
              <p
                className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em]"
                style={{ color: 'var(--accent-brass-bright)' }}
              >
                ESTD
              </p>
              <p className="font-display text-3xl font-semibold italic leading-none">
                {heritage.badgeYear}
              </p>
              <p
                className="mt-1 text-[11px]"
                style={{ color: 'rgba(250, 247, 241, 0.78)' }}
              >
                {heritage.badgeCaption}
              </p>
            </div>
          </motion.div>

          {/* Editorial Copy */}
          <motion.div
            className="space-y-6 lg:col-span-7"
            variants={shouldReduce ? undefined : fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          >
            <SectionLabel
              index={heritage.sectionLabel.index}
              label={heritage.sectionLabel.label}
              accentColor="var(--accent-cognac)"
            />

            <h2
              id="heritage-teaser-heading"
              className="font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl"
              style={{ color: 'var(--brand-prussian)' }}
            >
              {heritage.heading}
            </h2>

            <div className="space-y-4">
              {heritage.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed sm:text-lg"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {p}
                </p>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href={heritage.linkUrl}
                className="btn-outline-prussian inline-flex min-h-[46px] items-center gap-2 rounded-full border px-6 py-2.5 text-sm font-semibold transition-all hover:gap-3"
                style={{
                  borderColor: 'var(--brand-prussian)',
                  color: 'var(--brand-prussian)',
                  backgroundColor: 'var(--surface-pearl)',
                }}
              >
                <span>{heritage.linkText}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
