'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import navigationItems from '@/data/navigation.json';
import siteConfig from '@/data/site.json';
import { drawerVariants } from '@/lib/animationVariants';
import { getCallablePhones } from '@/lib/phoneContacts';
import { useFocusTrap } from '@/lib/hooks/useFocusTrap';
import { isWhatsAppEnquiryEnabled, normalizePath } from '@/lib/utils';
import WhatsAppLink from '@/components/shared/WhatsAppLink';
import PhoneNumbersList from '@/components/shared/PhoneNumbersList';
import type { NavItem, SiteConfig } from '@/types';

const typedNav = navigationItems as NavItem[];
const typedSite = siteConfig as SiteConfig;

export default function Header() {
  const pathname = usePathname();
  const shouldReduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [openedForPath, setOpenedForPath] = useState<string | null>(null);
  const mobileOpen = openedForPath === pathname;
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const whatsappEnabled = isWhatsAppEnquiryEnabled();
  const callablePhones = getCallablePhones();
  const primaryPhone = callablePhones[0] ?? null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  useFocusTrap(drawerRef, mobileOpen, () => setOpenedForPath(null));

  const currentPath = normalizePath(pathname);

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled
            ? 'rgba(250, 247, 241, 0.96)'
            : 'rgba(250, 247, 241, 0.88)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderBottom: scrolled
            ? '1px solid var(--border-warm)'
            : '1px solid rgba(228, 218, 201, 0.72)',
          boxShadow: scrolled ? 'var(--shadow-card)' : 'none',
        }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:h-[76px] lg:px-8">
          {/* Editorial Typographic Wordmark (zero SVG crest) */}
          <Link
            href="/"
            aria-label={typedSite.header.homeAriaLabel}
            className="group flex shrink-0 flex-col leading-none focus-visible:rounded"
          >
            <div className="flex items-baseline gap-1.5">
              <span
                className="font-display text-lg font-semibold uppercase tracking-[0.14em] sm:text-xl"
                style={{ color: 'var(--brand-prussian)' }}
              >
                {typedSite.loader.words[0]}
              </span>
              <span
                className="font-display text-xl font-semibold italic sm:text-[22px]"
                style={{ color: 'var(--accent-brass)' }}
              >
                {typedSite.loader.words[1]}
              </span>
            </div>
            <span
              className="mt-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.22em]"
              style={{ color: 'var(--ink-muted)' }}
            >
              {typedSite.estdLabel} · {typedSite.pureVegLabel}
            </span>
          </Link>

          {/* Desktop Center Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-4 lg:flex xl:gap-6"
          >
            {typedNav.map((item) => {
              const itemPath = normalizePath(item.href);
              const isActive =
                itemPath === '/'
                  ? currentPath === '/'
                  : currentPath === itemPath || currentPath.startsWith(`${itemPath}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className="relative whitespace-nowrap py-2 text-[13px] font-medium tracking-[0.02em] transition-colors"
                  style={{
                    color: isActive ? 'var(--brand-prussian)' : 'var(--ink-secondary)',
                  }}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="sarovar-nav-underline"
                      className="absolute inset-x-0 bottom-0.5 h-[2px] rounded-full"
                      style={{ backgroundColor: 'var(--accent-brass)' }}
                      transition={
                        shouldReduce
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 420, damping: 32 }
                      }
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="flex shrink-0 items-center gap-2.5">
            {whatsappEnabled ? (
              <WhatsAppLink
                message={typedSite.header.whatsappMessage}
                modalTitle={typedSite.header.whatsappModalTitle}
                className="btn-prussian hidden items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-semibold tracking-wide transition-colors sm:inline-flex xl:px-5"
                style={{
                  backgroundColor: 'var(--brand-prussian)',
                  color: 'var(--surface-alabaster)',
                }}
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>{typedSite.header.whatsappCtaText}</span>
              </WhatsAppLink>
            ) : (
              primaryPhone && (
                <a
                  href={primaryPhone.telHref}
                  className="btn-prussian hidden items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-semibold tracking-wide transition-colors sm:inline-flex"
                  style={{
                    backgroundColor: 'var(--brand-prussian)',
                    color: 'var(--surface-alabaster)',
                  }}
                >
                  <Phone size={14} aria-hidden="true" />
                  <span>{typedSite.footer.callFallbackText}</span>
                </a>
              )
            )}

            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setOpenedForPath(pathname)}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-colors lg:hidden"
              style={{
                borderColor: 'var(--border-warm)',
                backgroundColor: 'var(--surface-pearl)',
                color: 'var(--brand-prussian)',
              }}
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label={typedSite.header.mobileMenuTitle}
            className="fixed inset-0 z-[1050] flex flex-col justify-between overflow-y-auto px-6 pb-8 pt-5 lg:hidden"
            style={{ backgroundColor: 'var(--surface-alabaster)' }}
            variants={
              shouldReduce
                ? { hidden: { opacity: 0 }, visible: { opacity: 1 }, exit: { opacity: 0 } }
                : drawerVariants
            }
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div>
              <div
                className="flex items-center justify-between pb-4"
                style={{ borderBottom: '1px solid var(--border-subtle)' }}
              >
                <div>
                  <span
                    className="font-mono text-[10px] font-medium uppercase tracking-[0.22em]"
                    style={{ color: 'var(--accent-brass)' }}
                  >
                    {typedSite.estdLabel} · {typedSite.pureVegLabel}
                  </span>
                  <p
                    className="font-display text-2xl font-semibold"
                    style={{ color: 'var(--brand-prussian)' }}
                  >
                    {typedSite.name}
                  </p>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setOpenedForPath(null)}
                  aria-label="Close navigation menu"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border"
                  style={{
                    borderColor: 'var(--border-warm)',
                    backgroundColor: 'var(--surface-pearl)',
                    color: 'var(--brand-prussian)',
                  }}
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1">
                {typedNav.map((item, idx) => {
                  const itemPath = normalizePath(item.href);
                  const isActive =
                    itemPath === '/'
                      ? currentPath === '/'
                      : currentPath === itemPath || currentPath.startsWith(`${itemPath}/`);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenedForPath(null)}
                      aria-current={isActive ? 'page' : undefined}
                      className="flex min-h-[48px] items-baseline justify-between rounded-xl px-3 py-2.5 transition-colors"
                      style={{
                        backgroundColor: isActive
                          ? 'var(--surface-limestone)'
                          : 'transparent',
                      }}
                    >
                      <span
                        className="font-display text-2xl font-medium"
                        style={{
                          color: isActive ? 'var(--brand-prussian)' : 'var(--ink-primary)',
                        }}
                      >
                        {item.label}
                      </span>
                      <span
                        className="font-mono text-xs"
                        style={{
                          color: isActive ? 'var(--accent-brass)' : 'var(--ink-muted)',
                        }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div
              className="mt-8 space-y-4 pt-5"
              style={{ borderTop: '1px solid var(--border-subtle)' }}
            >
              <PhoneNumbersList />

              {whatsappEnabled && (
                <WhatsAppLink
                  message={typedSite.header.whatsappMessage}
                  modalTitle={typedSite.header.whatsappModalTitle}
                  className="btn-prussian flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full px-5 py-3 text-sm font-semibold"
                  style={{
                    backgroundColor: 'var(--brand-prussian)',
                    color: 'var(--surface-alabaster)',
                  }}
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>{typedSite.header.whatsappCtaText}</span>
                </WhatsAppLink>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
