'use client';

import React, { useEffect, useId, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import {
  overlayVariants,
  modalVariants,
  bottomSheetVariants,
} from '@/lib/animationVariants';
import { useMediaQuery } from '@/lib/hooks/useMediaQuery';
import { useFocusTrap } from '@/lib/hooks/useFocusTrap';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  className?: string;
}

export default function Modal({
  isOpen,
  onClose,
  children,
  title,
  className = '',
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const shouldReduce = useReducedMotion();

  useFocusTrap(panelRef, isOpen, onClose);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const handleOverlayClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose],
  );

  if (typeof document === 'undefined') return null;

  const resolvedOverlay = shouldReduce
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 }, exit: { opacity: 0 } }
    : overlayVariants;

  const resolvedSheet = shouldReduce
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 }, exit: { opacity: 0 } }
    : bottomSheetVariants;

  const resolvedModal = shouldReduce
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 }, exit: { opacity: 0 } }
    : modalVariants;

  const inner = (
    <>
      <div
        className="flex shrink-0 items-center justify-between gap-3 px-5 py-3.5 sm:px-6 sm:py-4"
        style={{ borderBottom: '1px solid var(--border-subtle)' }}
      >
        {title ? (
          <h2
            id={titleId}
            className="font-display min-w-0 truncate text-xl font-semibold leading-snug sm:text-2xl"
            style={{ color: 'var(--brand-prussian)' }}
          >
            {title}
          </h2>
        ) : (
          <span aria-hidden="true" />
        )}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="-mr-1.5 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-[var(--surface-limestone)]"
          style={{ color: 'var(--ink-muted)' }}
        >
          <X size={19} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        {children}
      </div>
    </>
  );

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="modal-overlay"
            className="fixed inset-0 z-[900]"
            style={{ backgroundColor: 'rgba(18, 28, 42, 0.56)', backdropFilter: 'blur(4px)' }}
            variants={resolvedOverlay}
            initial="hidden"
            animate="visible"
            exit="exit"
            aria-hidden="true"
            onClick={handleOverlayClick}
          />

          {!isDesktop ? (
            <motion.div
              key="modal-sheet"
              ref={panelRef}
              className={`fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[901] flex flex-col overflow-hidden rounded-2xl ${className}`}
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
              aria-labelledby={title ? titleId : undefined}
            >
              {inner}
            </motion.div>
          ) : (
            <div
              key="modal-desktop-wrapper"
              className="fixed inset-0 z-[901] flex items-center justify-center p-6"
              onClick={handleOverlayClick}
            >
              <motion.div
                ref={panelRef}
                className={`relative flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl ${className}`}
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
                aria-labelledby={title ? titleId : undefined}
                onClick={(e) => e.stopPropagation()}
              >
                {inner}
              </motion.div>
            </div>
          )}
        </>
      )}
    </AnimatePresence>,
    document.body,
  );
}
