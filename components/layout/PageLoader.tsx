'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import siteConfig from '@/data/site.json';
import { LUXURY_EASE } from '@/lib/animationVariants';
import type { SiteConfig } from '@/types';

const typedSite = siteConfig as SiteConfig;
const SESSION_KEY = 'sarovar-elite-intro-shown';

const noopSubscribe = () => () => {};

function readIntroAlreadyShown(): boolean {
  if (!typedSite.features?.showLoaderOncePerSession) return false;
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export default function PageLoader() {
  const shouldReduce = useReducedMotion();
  const alreadyShownInSession = useSyncExternalStore(
    noopSubscribe,
    readIntroAlreadyShown,
    () => false,
  );
  const [phase, setPhase] = useState<'visible' | 'revealing' | 'done'>('visible');

  const skipLoader = Boolean(shouldReduce) || alreadyShownInSession;

  useEffect(() => {
    if (skipLoader || phase !== 'visible') return;

    let cancelled = false;
    const minDisplayMs = 1150;
    const maxSafetyMs = 2200;
    const startTime = performance.now();

    const finishReveal = () => {
      if (cancelled) return;
      try {
        if (typedSite.features?.showLoaderOncePerSession) {
          window.sessionStorage.setItem(SESSION_KEY, '1');
        }
      } catch {
        // Ignore storage restriction
      }
      setPhase('revealing');
    };

    const safetyTimer = window.setTimeout(finishReveal, maxSafetyMs);

    const fontsReady =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();

    let minTimer: number | undefined;
    fontsReady.then(() => {
      if (cancelled) return;
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, minDisplayMs - elapsed);
      minTimer = window.setTimeout(finishReveal, remaining);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
      if (minTimer !== undefined) window.clearTimeout(minTimer);
    };
  }, [skipLoader, phase]);

  useEffect(() => {
    if (phase !== 'revealing') return;
    const exitTimer = window.setTimeout(() => setPhase('done'), 700);
    return () => window.clearTimeout(exitTimer);
  }, [phase]);

  if (skipLoader || phase === 'done') return null;

  const { loader } = typedSite;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-0 z-[2500] flex flex-col items-center justify-center overflow-hidden px-6 select-none"
      style={{
        background:
          'radial-gradient(circle at 50% 42%, #1E3552 0%, #16283E 62%, #0F1D2E 100%)',
      }}
      initial={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
      animate={
        phase === 'revealing'
          ? {
              clipPath: 'inset(0 0 100% 0)',
              transition: { duration: 0.72, ease: LUXURY_EASE },
            }
          : { clipPath: 'inset(0 0 0% 0)', opacity: 1 }
      }
    >
      {/* Subtle architectural hairline border inset */}
      <div
        className="pointer-events-none absolute inset-4 rounded-2xl sm:inset-8"
        style={{ border: '1px solid rgba(198, 155, 75, 0.22)' }}
      />

      <div className="relative flex max-w-xl flex-col items-center text-center">
        <motion.p
          className="font-mono text-[11px] font-medium uppercase tracking-[0.28em]"
          style={{ color: 'var(--accent-brass-bright)' }}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: LUXURY_EASE }}
        >
          {loader.eyebrow}
        </motion.p>

        {/* Masked display wordmark (typographic only — zero logo SVG) */}
        <div className="mt-4 flex flex-wrap items-baseline justify-center gap-x-3.5 sm:gap-x-5">
          <div className="overflow-hidden py-1">
            <motion.span
              className="font-display block text-4xl font-semibold tracking-[0.06em] sm:text-6xl"
              style={{ color: 'var(--surface-alabaster)' }}
              initial={{ y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.62, delay: 0.1, ease: LUXURY_EASE }}
            >
              {loader.words[0]}
            </motion.span>
          </div>
          <div className="overflow-hidden py-1">
            <motion.span
              className="font-display block text-4xl font-semibold italic tracking-[0.04em] sm:text-6xl"
              style={{ color: 'var(--accent-brass-bright)' }}
              initial={{ y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.62, delay: 0.22, ease: LUXURY_EASE }}
            >
              {loader.words[1]}
            </motion.span>
          </div>
        </div>

        {/* Center-out expanding brass rule */}
        <motion.div
          className="my-5 h-px w-40 sm:w-56"
          style={{
            background:
              'linear-gradient(90deg, transparent, var(--accent-brass-bright), transparent)',
          }}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.34, ease: LUXURY_EASE }}
        />

        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 text-xs"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.46, ease: LUXURY_EASE }}
        >
          <span
            className="font-mono font-medium uppercase tracking-[0.22em]"
            style={{ color: 'rgba(250, 247, 241, 0.86)' }}
          >
            {loader.estdStamp}
          </span>
          <span style={{ color: 'var(--accent-brass-bright)' }} aria-hidden="true">
            ·
          </span>
          <span
            className="font-sans text-[11px] uppercase tracking-[0.2em]"
            style={{ color: 'rgba(250, 247, 241, 0.7)' }}
          >
            {loader.tagline}
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}
