'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppLink } from '@/lib/buildWhatsAppLink';
import { getWhatsAppPhones, type WhatsAppPhone } from '@/lib/phoneContacts';
import { isWhatsAppEnquiryEnabled } from '@/lib/utils';
import {
  bottomSheetVariants,
  modalVariants,
  overlayVariants,
} from '@/lib/animationVariants';
import { useFocusTrap } from '@/lib/hooks/useFocusTrap';
import { useMediaQuery } from '@/lib/hooks/useMediaQuery';
import pagesContent from '@/data/pages.json';
import type { PagesContent } from '@/types';

const typedPages = pagesContent as PagesContent;

export interface OpenWhatsAppOptions {
  title?: string;
  onSelect?: (phone: WhatsAppPhone) => void;
}

interface PickerState {
  isOpen: boolean;
  message: string | null;
  title: string;
  onSelect?: (phone: WhatsAppPhone) => void;
}

interface WhatsAppContextValue {
  whatsappPhones: WhatsAppPhone[];
  hasWhatsApp: boolean;
  isEnabled: boolean;
  openWhatsApp: (message?: string | null, options?: OpenWhatsAppOptions) => void;
}

const WhatsAppContext = createContext<WhatsAppContextValue>({
  whatsappPhones: [],
  hasWhatsApp: false,
  isEnabled: false,
  openWhatsApp: () => {},
});

function WhatsAppBrandIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

interface PickerModalProps {
  state: PickerState;
  phones: WhatsAppPhone[];
  onClose: () => void;
}

function WhatsAppPickerModal({ state, phones, onClose }: PickerModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const shouldReduce = useReducedMotion();

  useFocusTrap(panelRef, state.isOpen, onClose);

  useEffect(() => {
    if (!state.isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [state.isOpen]);

  const handleOverlayClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose],
  );

  const handleSelectPhone = useCallback(
    (phone: WhatsAppPhone) => {
      const callback = state.onSelect;
      onClose();
      callback?.(phone);
    },
    [onClose, state.onSelect],
  );

  if (typeof document === 'undefined') return null;

  const innerContent = (
    <>
      <div
        className="flex shrink-0 items-center justify-between gap-3 px-5 py-4"
        style={{ borderBottom: '1px solid var(--border-subtle)' }}
      >
        <div className="flex min-w-0 items-center gap-3">
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
            style={{ backgroundColor: '#25D366', color: '#ffffff' }}
            aria-hidden="true"
          >
            <MessageCircle size={17} />
          </span>
          <h2
            id={titleId}
            className="font-display min-w-0 truncate text-xl font-semibold leading-snug"
            style={{ color: 'var(--brand-prussian)' }}
          >
            {state.title}
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close WhatsApp selector"
          className="-mr-1.5 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-[var(--surface-limestone)]"
          style={{ color: 'var(--ink-muted)' }}
        >
          <X size={18} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-col gap-4 p-5 sm:p-6">
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
          {typedPages.ui.whatsappPickerSubtitle}
        </p>

        <div className="flex flex-col gap-2.5">
          {phones.map((phone) => {
            const href = buildWhatsAppLink(state.message, phone.whatsappDigits);
            if (!href) return null;

            return (
              <a
                key={phone.id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleSelectPhone(phone)}
                className="group flex min-h-[64px] items-center justify-between gap-3 rounded-xl px-4 py-3 transition-all duration-200 hover:border-[var(--brand-prussian)]"
                style={{
                  backgroundColor: 'var(--surface-alabaster)',
                  border: phone.isPrimary
                    ? '1.5px solid var(--brand-prussian)'
                    : '1px solid var(--border-subtle)',
                }}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform group-hover:scale-105"
                    style={{ backgroundColor: '#25D366', color: '#ffffff' }}
                  >
                    <WhatsAppBrandIcon className="h-5 w-5" />
                  </span>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      {phone.label && (
                        <span
                          className="text-xs font-semibold uppercase tracking-wider"
                          style={{ color: 'var(--accent-cognac)' }}
                        >
                          {phone.label}
                        </span>
                      )}
                      {phone.isPrimary && (
                        <span
                          className="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                          style={{
                            backgroundColor: 'rgba(22, 40, 62, 0.08)',
                            color: 'var(--brand-prussian)',
                          }}
                        >
                          {typedPages.ui.whatsappPriorityBadge}
                        </span>
                      )}
                    </div>
                    <p
                      className="mt-0.5 font-mono text-sm font-semibold tabular-nums sm:text-base"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {phone.display}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  size={18}
                  className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: 'var(--brand-prussian)' }}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>

        {state.message && (
          <div
            className="rounded-lg px-3.5 py-2.5 text-xs leading-relaxed"
            style={{
              backgroundColor: 'var(--surface-limestone)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--ink-muted)',
            }}
          >
            <span className="font-semibold" style={{ color: 'var(--ink-primary)' }}>
              {typedPages.ui.whatsappMessagePrefix}{' '}
            </span>
            <span className="line-clamp-2">&ldquo;{state.message}&rdquo;</span>
          </div>
        )}
      </div>
    </>
  );

  const resolvedOverlay = shouldReduce
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 }, exit: { opacity: 0 } }
    : overlayVariants;

  const resolvedSheet = shouldReduce
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 }, exit: { opacity: 0 } }
    : bottomSheetVariants;

  const resolvedModal = shouldReduce
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 }, exit: { opacity: 0 } }
    : modalVariants;

  return createPortal(
    <AnimatePresence>
      {state.isOpen && (
        <>
          <motion.div
            key="whatsapp-picker-overlay"
            className="fixed inset-0 z-[1100]"
            style={{ backgroundColor: 'rgba(18, 28, 42, 0.55)', backdropFilter: 'blur(4px)' }}
            variants={resolvedOverlay}
            initial="hidden"
            animate="visible"
            exit="exit"
            aria-hidden="true"
            onClick={handleOverlayClick}
          />

          {!isDesktop ? (
            <motion.div
              key="whatsapp-picker-sheet"
              ref={panelRef}
              className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[1101] flex flex-col overflow-hidden rounded-2xl"
              style={{
                backgroundColor: 'var(--surface-pearl)',
                border: '1px solid var(--border-warm)',
                maxHeight: 'calc(100dvh - 5rem - env(safe-area-inset-top))',
                boxShadow: 'var(--shadow-modal)',
              }}
              variants={resolvedSheet}
              initial="hidden"
              animate="visible"
              exit="exit"
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
            >
              {innerContent}
            </motion.div>
          ) : (
            <div
              key="whatsapp-picker-desktop-wrapper"
              className="fixed inset-0 z-[1101] flex items-center justify-center p-6"
              onClick={handleOverlayClick}
            >
              <motion.div
                ref={panelRef}
                className="relative flex max-h-[90dvh] w-full max-w-md flex-col overflow-hidden rounded-2xl"
                style={{
                  backgroundColor: 'var(--surface-pearl)',
                  border: '1px solid var(--border-warm)',
                  boxShadow: 'var(--shadow-modal)',
                }}
                variants={resolvedModal}
                initial="hidden"
                animate="visible"
                exit="exit"
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                onClick={(e) => e.stopPropagation()}
              >
                {innerContent}
              </motion.div>
            </div>
          )}
        </>
      )}
    </AnimatePresence>,
    document.body,
  );
}

const WHATSAPP_PHONES = getWhatsAppPhones();
const EMPTY_SUBSCRIBE = () => () => {};

export function WhatsAppProvider({ children }: { children: ReactNode }) {
  const isClient = useSyncExternalStore(
    EMPTY_SUBSCRIBE,
    () => true,
    () => false,
  );
  const featureEnabled = isWhatsAppEnquiryEnabled();

  const [pickerState, setPickerState] = useState<PickerState>({
    isOpen: false,
    message: null,
    title: typedPages.ui.whatsappPickerDefaultTitle,
  });

  const closePicker = useCallback(() => {
    setPickerState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const openWhatsApp = useCallback(
    (message?: string | null, options?: OpenWhatsAppOptions) => {
      if (!featureEnabled || WHATSAPP_PHONES.length === 0) return;

      if (WHATSAPP_PHONES.length === 1) {
        const single = WHATSAPP_PHONES[0];
        const url = buildWhatsAppLink(message, single.whatsappDigits);
        if (url) {
          window.open(url, '_blank', 'noopener,noreferrer');
          options?.onSelect?.(single);
        }
        return;
      }

      setPickerState({
        isOpen: true,
        message: message ?? null,
        title: options?.title?.trim() || typedPages.ui.whatsappPickerDefaultTitle,
        onSelect: options?.onSelect,
      });
    },
    [featureEnabled],
  );

  return (
    <WhatsAppContext.Provider
      value={{
        whatsappPhones: WHATSAPP_PHONES,
        hasWhatsApp: featureEnabled && WHATSAPP_PHONES.length > 0,
        isEnabled: featureEnabled,
        openWhatsApp,
      }}
    >
      {children}
      {isClient && featureEnabled && (
        <WhatsAppPickerModal
          state={pickerState}
          phones={WHATSAPP_PHONES}
          onClose={closePicker}
        />
      )}
    </WhatsAppContext.Provider>
  );
}

export function useWhatsAppPicker(): WhatsAppContextValue {
  return useContext(WhatsAppContext);
}
