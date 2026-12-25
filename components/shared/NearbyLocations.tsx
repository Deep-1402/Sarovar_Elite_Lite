'use client';

import { motion, useReducedMotion } from 'framer-motion';
import {
  Train,
  GraduationCap,
  Wheat,
  Umbrella,
  Plane,
  Bus,
  Building2,
  Navigation,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import siteConfig from '@/data/site.json';
import SectionLabel from '@/components/shared/SectionLabel';
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from '@/lib/animationVariants';
import type { NearbyLocation, SiteConfig } from '@/types';

const typedSite = siteConfig as SiteConfig;

const ICON_MAP: Record<string, LucideIcon> = {
  train: Train,
  graduationCap: GraduationCap,
  wheat: Wheat,
  umbrella: Umbrella,
  plane: Plane,
  bus: Bus,
  building: Building2,
  navigation: Navigation,
};

function NearbyCard({
  location,
  shouldReduce,
}: {
  location: NearbyLocation;
  shouldReduce: boolean | null;
}) {
  const Icon = ICON_MAP[location.icon] ?? Building2;

  return (
    <motion.div
      variants={shouldReduce ? undefined : staggerItemVariants}
      className="flex flex-col items-center gap-2.5 rounded-2xl p-5 text-center transition-transform duration-200 hover:-translate-y-1"
      style={{
        backgroundColor: 'var(--surface-pearl)',
        border: location.highlight
          ? '1px solid var(--border-warm)'
          : '1px solid var(--border-subtle)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      <div
        className="flex h-11 w-11 items-center justify-center rounded-full"
        style={{
          backgroundColor: 'var(--surface-limestone)',
          border: '1px solid var(--border-subtle)',
          color: 'var(--brand-prussian)',
        }}
      >
        <Icon size={19} aria-hidden="true" />
      </div>

      <p
        className="font-display text-2xl font-semibold italic leading-none sm:text-3xl"
        style={{ color: 'var(--brand-prussian)' }}
      >
        {location.value}
      </p>

      <p className="text-xs font-medium leading-snug" style={{ color: 'var(--ink-muted)' }}>
        {location.label}
      </p>
    </motion.div>
  );
}

export default function NearbyLocations({ isAbout = false }: { isAbout?: boolean }) {
  const shouldReduce = useReducedMotion();
  const { nearbyLocations } = typedSite;

  if (!nearbyLocations?.locations?.length) return null;

  return (
    <section
      className="py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor: 'var(--surface-limestone)' }}
      aria-labelledby="nearby-locations-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-10 text-center sm:mb-12"
          variants={shouldReduce ? undefined : fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {!isAbout && (
            <SectionLabel
              index={nearbyLocations.sectionLabel.index}
              label={nearbyLocations.sectionLabel.label}
              className="mb-4 justify-center"
            />
          )}
          <h2
            id="nearby-locations-heading"
            className="font-display mb-4 text-3xl font-semibold sm:text-4xl lg:text-5xl"
            style={{ color: 'var(--brand-prussian)' }}
          >
            {nearbyLocations.heading}
          </h2>
          <p
            className="mx-auto max-w-2xl text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--ink-muted)' }}
          >
            {nearbyLocations.description}
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6"
          variants={shouldReduce ? undefined : staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {nearbyLocations.locations.map((location) => (
            <NearbyCard
              key={location.label}
              location={location}
              shouldReduce={shouldReduce}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
