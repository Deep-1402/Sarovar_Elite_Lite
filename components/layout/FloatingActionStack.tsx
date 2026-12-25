'use client';

import { useState, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Star, X } from 'lucide-react';
import siteConfig from '@/data/site.json';
import { useWhatsAppPicker } from '@/contexts/WhatsAppContext';
import { useFocusTrap } from '@/lib/hooks/useFocusTrap';
import WhatsAppLink from '@/components/shared/WhatsAppLink';
import type { SiteConfig } from '@/types';

const typedSite = siteConfig as SiteConfig;

function WhatsAppIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function FloatingActionStack() {
  const shouldReduce = useReducedMotion();
  const { isEnabled: whatsappActive, whatsappPhones } = useWhatsAppPicker();
  const [reviewOpen, setReviewOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useFocusTrap(popoverRef, reviewOpen, () => setReviewOpen(false));

  const showGoogleBadge =
    Boolean(typedSite.features?.showGoogleRating) &&
    (typedSite.googleRating !== null || Boolean(typedSite.googleReviewUrl));
  const hasWhatsAppFab = whatsappActive && whatsappPhones.length > 0;

  if (!showGoogleBadge && !hasWhatsAppFab) return null;

  const { floatingActions } = typedSite;

  return (
    <div
      className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      {/* Review Popover */}
      <AnimatePresence>
        {reviewOpen && showGoogleBadge && (
          <motion.div
            ref={popoverRef}
            role="dialog"
            aria-label={floatingActions.reviewTitle}
            className="w-72 rounded-2xl p-4 shadow-xl"
            style={{
              backgroundColor: 'var(--surface-pearl)',
              border: '1px solid var(--border-warm)',
              boxShadow: 'var(--shadow-modal)',
            }}
            initial={shouldReduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
            animate={shouldReduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <Star
                  size={16}
                  fill="var(--accent-brass)"
                  style={{ color: 'var(--accent-brass)' }}
                  aria-hidden="true"
                />
                <h3
                  className="font-display text-base font-semibold"
                  style={{ color: 'var(--brand-prussian)' }}
                >
                  {floatingActions.reviewTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setReviewOpen(false)}
                aria-label="Close review card"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full hover:bg-[var(--surface-limestone)]"
                style={{ color: 'var(--ink-muted)' }}
              >
                <X size={15} aria-hidden="true" />
              </button>
            </div>

            {typedSite.googleRating !== null && (
              <p className="mt-2 font-mono text-xs font-semibold" style={{ color: 'var(--brand-prussian)' }}>
                {typedSite.googleRating.toFixed(1)} ★ on Google
              </p>
            )}

            <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {floatingActions.reviewDescription}
            </p>

            {typedSite.googleReviewUrl ? (
              <a
                href={typedSite.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-prussian mt-3 inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--brand-prussian)',
                  color: 'var(--surface-alabaster)',
                }}
              >
                <span>{floatingActions.reviewButtonText}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ) : (
              <p
                className="mt-3 rounded-lg px-3 py-2 text-center font-mono text-[11px]"
                style={{
                  backgroundColor: 'var(--surface-limestone)',
                  color: 'var(--ink-muted)',
                }}
              >
                {floatingActions.reviewUnavailableText}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Google Rating Trigger Pill */}
      {showGoogleBadge && (
        <button
          type="button"
          onClick={() => setReviewOpen((v) => !v)}
          aria-label={floatingActions.reviewAriaLabel}
          aria-expanded={reviewOpen}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-transform hover:-translate-y-0.5"
          style={{
            backgroundColor: 'var(--surface-pearl)',
            color: 'var(--brand-prussian)',
            border: '1px solid var(--border-warm)',
            boxShadow: 'var(--shadow-elevated)',
          }}
        >
          <Star
            size={14}
            fill="var(--accent-brass)"
            style={{ color: 'var(--accent-brass)' }}
            aria-hidden="true"
          />
          {typedSite.googleRating !== null && (
            <span className="font-mono">{typedSite.googleRating.toFixed(1)}</span>
          )}
        </button>
      )}

      {/* Primary WhatsApp FAB */}
      {hasWhatsAppFab && (
        <WhatsAppLink
          message={floatingActions.whatsappMessage}
          modalTitle={floatingActions.whatsappModalTitle}
          aria-label={floatingActions.whatsappAriaLabel}
          title={floatingActions.whatsappAriaLabel}
          className="relative flex h-13 w-13 items-center justify-center rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95 sm:h-14 sm:w-14"
          style={{
            backgroundColor: '#1E7A4B',
            color: '#FFFFFF',
            border: '2px solid rgba(255,255,255,0.85)',
            boxShadow: '0 10px 28px -6px rgba(30, 122, 75, 0.45)',
          }}
        >
          {!shouldReduce && (
            <span
              className="pointer-events-none absolute inset-0 animate-ping rounded-full opacity-20"
              style={{ backgroundColor: '#1E7A4B' }}
              aria-hidden="true"
            />
          )}
          <WhatsAppIcon className="relative h-6 w-6 sm:h-7 sm:w-7" />
        </WhatsAppLink>
      )}
    </div>
  );
}
