'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Leaf, MessageCircle } from 'lucide-react';
import pagesContent from '@/data/pages.json';
import siteConfig from '@/data/site.json';
import SectionLabel from '@/components/shared/SectionLabel';
import WhatsAppLink from '@/components/shared/WhatsAppLink';
import { fadeUpVariants, LUXURY_EASE } from '@/lib/animationVariants';
import type { PagesContent, SiteConfig } from '@/types';

const typedPages = pagesContent as PagesContent;
const typedSite = siteConfig as SiteConfig;

export default function Hero() {
  const shouldReduce = useReducedMotion();
  const { hero } = typedPages.home;

  return (
    <section
      className="relative overflow-hidden py-10 sm:py-16 lg:py-20"
      aria-labelledby="home-hero-heading"
    >
      {/* Subtle Architectural Radial Warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(176, 131, 53, 0.22) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Stack */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <SectionLabel index={hero.sectionLabel.index} label={hero.sectionLabel.label} />
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
                style={{
                  backgroundColor: 'var(--surface-sage-tint)',
                  color: 'var(--accent-olive)',
                  border: '1px solid rgba(74, 93, 35, 0.24)',
                }}
              >
                <Leaf size={11} aria-hidden="true" />
                {typedSite.pureVegLabel}
              </span>
            </div>

            <motion.h1
              id="home-hero-heading"
              className="mt-5 font-display text-5xl font-semibold leading-[1.03] sm:text-6xl xl:text-7xl"
              style={{ color: 'var(--brand-prussian)' }}
              initial={shouldReduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: LUXURY_EASE }}
            >
              {hero.headlineLines.map((line, idx) => {
                const isAccent = line === hero.accentLine;
                return (
                  <span
                    key={line}
                    className={`block ${isAccent ? 'italic' : ''}`}
                    style={isAccent ? { color: 'var(--accent-cognac)' } : undefined}
                  >
                    {line}
                    {idx < hero.headlineLines.length - 1 ? ' ' : ''}
                  </span>
                );
              })}
            </motion.h1>

            <motion.p
              className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--ink-secondary)' }}
              variants={shouldReduce ? undefined : fadeUpVariants}
              initial="hidden"
              animate="visible"
            >
              {hero.subtitle}
            </motion.p>

            {/* Primary Action Cluster */}
            <motion.div
              className="mt-8 flex flex-wrap items-center gap-3.5"
              variants={shouldReduce ? undefined : fadeUpVariants}
              initial="hidden"
              animate="visible"
            >
              <WhatsAppLink
                message={hero.primaryCtaMessage}
                modalTitle={typedSite.header.whatsappModalTitle}
                className="btn-prussian inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold shadow-md transition-all hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--brand-prussian)',
                  color: 'var(--surface-alabaster)',
                }}
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>{hero.primaryCtaText}</span>
              </WhatsAppLink>

              <Link
                href={hero.secondaryCtaHref}
                className="btn-outline-prussian inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5"
                style={{
                  borderColor: 'var(--brand-prussian)',
                  color: 'var(--brand-prussian)',
                  backgroundColor: 'var(--surface-pearl)',
                }}
              >
                <span>{hero.secondaryCtaText}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </motion.div>

            {/* Three Key Architectural Metrics */}
            <div
              className="mt-10 grid grid-cols-3 gap-4 border-t pt-6 sm:gap-6"
              style={{ borderColor: 'var(--border-warm)' }}
            >
              {hero.metrics.map((metric) => (
                <div key={metric.label}>
                  <p
                    className="font-display text-2xl font-semibold tabular-nums sm:text-3xl"
                    style={{ color: 'var(--brand-prussian)' }}
                  >
                    {metric.value}
                  </p>
                  <p
                    className="mt-1 text-[11px] font-medium uppercase tracking-[0.08em] sm:text-xs"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Dual Exterior + Chandelier Composition */}
          <motion.div
            className="relative lg:col-span-6"
            initial={shouldReduce ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.1, ease: LUXURY_EASE }}
          >
            <div className="relative pb-6 pl-0 sm:pb-10 sm:pl-12">
              {/* Main Daylight Facade Photo */}
              <div
                className="relative aspect-[15/13] overflow-hidden rounded-3xl"
                style={{
                  border: '1px solid var(--border-warm)',
                  boxShadow: 'var(--shadow-elevated)',
                  backgroundColor: 'var(--surface-limestone)',
                }}
              >
                <Image
                  src={hero.primaryImage}
                  alt={hero.primaryImageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 46vw, 94vw"
                  className="object-cover"
                />
              </div>

              {/* Overlapping Portrait Inset: Brass Wave Chandelier & Reception */}
              <div
                className="absolute bottom-0 left-0 hidden aspect-[2/3] w-40 overflow-hidden rounded-2xl p-1.5 sm:block sm:w-44 md:w-48 lg:-bottom-2 lg:left-0"
                style={{
                  backgroundColor: 'var(--surface-pearl)',
                  border: '1px solid var(--accent-brass)',
                  boxShadow: 'var(--shadow-modal)',
                }}
              >
                <div className="relative h-full w-full overflow-hidden rounded-xl">
                  <Image
                    src={hero.secondaryImage}
                    alt={hero.secondaryImageAlt}
                    fill
                    priority
                    sizes="200px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
