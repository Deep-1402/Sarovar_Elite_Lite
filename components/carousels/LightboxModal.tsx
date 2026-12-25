'use client';

import { useEffect, useId, useRef } from 'react';
import Image from 'next/image';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
import { useFocusTrap } from '@/lib/hooks/useFocusTrap';
import { useSwipe } from '@/lib/hooks/useSwipe';
import { LUXURY_EASE } from '@/lib/animationVariants';
import pagesContent from '@/data/pages.json';
import type { PagesContent } from '@/types';

const typedPages = pagesContent as PagesContent;

export interface LightboxImageItem {
  id: string;
  src: string;
  alt: string;
  caption?: string | null;
  locationTag?: string | null;
}

interface LightboxModalProps {
  images: LightboxImageItem[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (newIndex: number) => void;
}

export default function LightboxModal({
  images,
  currentIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const isOpen = currentIndex !== null && images.length > 0 && Boolean(images[currentIndex]);
  const containerRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const shouldReduce = useReducedMotion();

  useFocusTrap(containerRef, isOpen, onClose);

  const safeIndex =
    currentIndex !== null && currentIndex >= 0 && currentIndex < images.length
      ? currentIndex
      : 0;

  const goPrev = () => {
    if (images.length <= 1) return;
    onChangeIndex((safeIndex - 1 + images.length) % images.length);
  };

  const goNext = () => {
    if (images.length <= 1) return;
    onChangeIndex((safeIndex + 1) % images.length);
  };

  const swipeHandlers = useSwipe({
    onSwipeLeft: goNext,
    onSwipeRight: goPrev,
    threshold: 40,
  });

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, safeIndex, images.length]);

  if (typeof document === 'undefined' || !isOpen) return null;

  const activeImage = images[safeIndex];

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={containerRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-0 z-[2200] flex flex-col justify-between p-4 sm:p-6"
          style={{
            backgroundColor: 'rgba(13, 24, 38, 0.94)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          {/* Top Bar */}
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <span
                className="font-mono shrink-0 rounded-full px-3 py-1 text-xs font-semibold tabular-nums"
                style={{
                  backgroundColor: 'rgba(198, 155, 75, 0.16)',
                  color: 'var(--accent-brass-bright)',
                  border: '1px solid rgba(198, 155, 75, 0.35)',
                }}
              >
                {String(safeIndex + 1).padStart(2, '0')} /{' '}
                {String(images.length).padStart(2, '0')}
              </span>
              {activeImage.locationTag && (
                <span
                  className="hidden items-center gap-1.5 truncate text-xs font-medium sm:inline-flex"
                  style={{ color: 'rgba(250, 247, 241, 0.78)' }}
                >
                  <MapPin size={13} style={{ color: 'var(--accent-brass-bright)' }} aria-hidden="true" />
                  {activeImage.locationTag}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox view"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-white/15"
              style={{
                borderColor: 'rgba(250, 247, 241, 0.25)',
                color: 'var(--surface-alabaster)',
                backgroundColor: 'rgba(250, 247, 241, 0.08)',
              }}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          {/* Center Image Stage (strict object-contain so portrait & landscape show 100% uncropped) */}
          <div
            className="relative mx-auto my-3 flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center"
            {...swipeHandlers}
          >
            {images.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="absolute left-1 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border transition-transform hover:scale-105 sm:left-3 sm:h-12 sm:w-12"
                style={{
                  backgroundColor: 'rgba(22, 40, 62, 0.85)',
                  borderColor: 'rgba(198, 155, 75, 0.45)',
                  color: 'var(--surface-alabaster)',
                }}
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
            )}

            <motion.div
              key={activeImage.id}
              initial={shouldReduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              animate={shouldReduce ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.28, ease: LUXURY_EASE }}
              className="relative h-[74vh] w-[min(90vw,1100px)] overflow-hidden rounded-2xl"
            >
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="90vw"
                className="rounded-xl object-contain shadow-2xl select-none"
                draggable={false}
              />
            </motion.div>

            {images.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="absolute right-1 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border transition-transform hover:scale-105 sm:right-3 sm:h-12 sm:w-12"
                style={{
                  backgroundColor: 'rgba(22, 40, 62, 0.85)',
                  borderColor: 'rgba(198, 155, 75, 0.45)',
                  color: 'var(--surface-alabaster)',
                }}
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Caption Bar */}
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
            <h2
              id={titleId}
              className="font-display text-lg font-medium sm:text-xl"
              style={{ color: 'var(--surface-alabaster)' }}
            >
              {activeImage.caption || activeImage.alt}
            </h2>
            <p className="font-mono text-[11px]" style={{ color: 'rgba(250, 247, 241, 0.6)' }}>
              {typedPages.galleryPage.lightboxHint}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
