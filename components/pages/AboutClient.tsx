'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Heart,
  Leaf,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import pagesContent from '@/data/pages.json';
import siteConfig from '@/data/site.json';
import SectionLabel from '@/components/shared/SectionLabel';
import NearbyLocations from '@/components/shared/NearbyLocations';
import WhatsAppLink from '@/components/shared/WhatsAppLink';
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from '@/lib/animationVariants';
import type { PagesContent, SiteConfig } from '@/types';

const typedPages = pagesContent as PagesContent;
const typedSite = siteConfig as SiteConfig;

const VALUE_ICON_MAP: Record<string, LucideIcon> = {
  leaf: Leaf,
  building: Building2,
  sparkles: Sparkles,
  heart: Heart,
};

export default function AboutClient() {
  const shouldReduce = useReducedMotion();
  const { about } = typedPages;

  return (
    <div>
      {/* Page Hero */}
      <section className="py-12 sm:py-16 lg:py-20" style={{ backgroundColor: 'var(--page-bg)' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionLabel index={typedSite.estdYear} label={about.eyebrow} accentColor="var(--accent-cognac)" />
          <h1
            className="mt-4 max-w-3xl font-display text-4xl font-semibold sm:text-5xl lg:text-6xl"
            style={{ color: 'var(--brand-prussian)' }}
          >
            {about.heading}
          </h1>
          <p
            className="mt-4 max-w-2xl text-base leading-relaxed sm:text-lg"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {about.subtitle}
          </p>
        </div>
      </section>

      {/* Story Split (Strict Portrait Atrium Container) */}
      <section className="py-12 sm:py-16" style={{ backgroundColor: 'var(--page-bg-alt)' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <motion.div
              className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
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
                    src={about.storyImage}
                    alt={about.storyImageAlt}
                    fill
                    sizes="(min-width: 1024px) 38vw, 90vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              className="space-y-5 lg:col-span-7"
              variants={shouldReduce ? undefined : fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
            >
              <SectionLabel index="01" label={about.storyEyebrow} accentColor="var(--accent-olive)" />
              <h2
                className="font-display text-3xl font-semibold sm:text-4xl"
                style={{ color: 'var(--brand-prussian)' }}
              >
                {about.storyHeading}
              </h2>
              <div className="space-y-4">
                {about.storyParagraphs.map((paragraph, i) => (
                  <p key={i} className="text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Four Values */}
      <section className="py-14 sm:py-20" style={{ backgroundColor: 'var(--page-bg)' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <SectionLabel index="02" label={about.valuesEyebrow} accentColor="var(--accent-cognac)" />
            <h2
              className="mt-3 font-display text-3xl font-semibold sm:text-4xl"
              style={{ color: 'var(--brand-prussian)' }}
            >
              {about.valuesHeading}
            </h2>
          </div>

          <motion.div
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
            variants={shouldReduce ? undefined : staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          >
            {about.values.map((item) => {
              const Icon = VALUE_ICON_MAP[item.icon] ?? Sparkles;
              return (
                <motion.article
                  key={item.title}
                  variants={shouldReduce ? undefined : staggerItemVariants}
                  className="rounded-3xl p-6"
                  style={{
                    backgroundColor: 'var(--surface-pearl)',
                    border: '1px solid var(--border-subtle)',
                    boxShadow: 'var(--shadow-card)',
                  }}
                >
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: 'var(--surface-limestone)',
                      color: 'var(--brand-prussian)',
                    }}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3
                    className="mt-4 font-display text-xl font-semibold"
                    style={{ color: 'var(--brand-prussian)' }}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {item.description}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Stay · Dine · Celebrate Wing Split */}
      <section className="py-14 sm:py-20" style={{ backgroundColor: 'var(--page-bg-alt)' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-6">
              <SectionLabel index="03" label={about.spacesEyebrow} accentColor="var(--accent-olive)" />
              <h2
                className="font-display text-3xl font-semibold sm:text-4xl"
                style={{ color: 'var(--brand-prussian)' }}
              >
                {about.spacesHeading}
              </h2>
              <div className="space-y-4">
                {about.spacesParagraphs.map((p, i) => (
                  <p key={i} className="text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {p}
                  </p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                className="aspect-[15/14] overflow-hidden rounded-3xl p-2"
                style={{
                  backgroundColor: 'var(--surface-pearl)',
                  border: '1px solid var(--border-warm)',
                  boxShadow: 'var(--shadow-elevated)',
                }}
              >
                <div className="relative h-full w-full overflow-hidden rounded-2xl">
                  <Image
                    src={about.spacesImage}
                    alt={about.spacesImageAlt}
                    fill
                    sizes="(min-width: 1024px) 45vw, 92vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Heritage Milestones Timeline */}
      <section className="py-14 sm:py-20" style={{ backgroundColor: 'var(--page-bg)' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <SectionLabel index="04" label={about.timelineEyebrow} accentColor="var(--accent-brass)" />
            <h2
              className="mt-3 font-display text-3xl font-semibold sm:text-4xl"
              style={{ color: 'var(--brand-prussian)' }}
            >
              {about.timelineHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {about.milestones.map((m) => (
              <div
                key={m.year}
                className="rounded-3xl p-6 sm:p-7"
                style={{
                  backgroundColor: 'var(--surface-pearl)',
                  border: '1px solid var(--border-warm)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <p
                  className="font-display text-4xl font-semibold italic"
                  style={{ color: 'var(--accent-cognac)' }}
                >
                  {m.year}
                </p>
                <h3
                  className="mt-3 font-display text-xl font-semibold"
                  style={{ color: 'var(--brand-prussian)' }}
                >
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {m.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NearbyLocations isAbout />

      {/* Closing CTA */}
      <section className="py-14 sm:py-20" style={{ backgroundColor: 'var(--page-bg)' }}>
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div
            className="rounded-3xl p-8 text-center sm:p-12"
            style={{
              backgroundColor: 'var(--brand-prussian)',
              color: 'var(--surface-alabaster)',
              border: '1px solid var(--accent-brass)',
              boxShadow: 'var(--shadow-elevated)',
            }}
          >
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">
              {about.ctaHeading}
            </h2>
            <p
              className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed sm:text-base"
              style={{ color: 'rgba(250, 247, 241, 0.82)' }}
            >
              {about.ctaDescription}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <WhatsAppLink
                message={about.ctaWhatsappMessage}
                modalTitle={typedSite.header.whatsappModalTitle}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold sm:text-sm"
                style={{
                  backgroundColor: 'var(--accent-brass-bright)',
                  color: 'var(--brand-prussian)',
                }}
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>{about.ctaWhatsappText}</span>
              </WhatsAppLink>

              <Link
                href={about.ctaBrowseHref}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border px-6 py-2.5 text-xs font-semibold transition-colors hover:bg-white/10 sm:text-sm"
                style={{
                  borderColor: 'rgba(250, 247, 241, 0.35)',
                  color: 'var(--surface-alabaster)',
                }}
              >
                <span>{about.ctaBrowseText}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
