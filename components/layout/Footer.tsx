'use client';

import Link from 'next/link';
import {
  ArrowUpRight,
  Clock,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import SocialIcon from '@/components/shared/SocialIcon';
import navigationItems from '@/data/navigation.json';
import siteConfig from '@/data/site.json';
import { getCallablePhones } from '@/lib/phoneContacts';
import { isWhatsAppEnquiryEnabled } from '@/lib/utils';
import WhatsAppLink from '@/components/shared/WhatsAppLink';
import PhoneNumbersList from '@/components/shared/PhoneNumbersList';
import type { NavItem, SiteConfig } from '@/types';

const typedNav = navigationItems as NavItem[];
const typedSite = siteConfig as SiteConfig;

export default function Footer() {
  const year = new Date().getFullYear();
  const whatsappEnabled = isWhatsAppEnquiryEnabled();
  const activeSocials = (typedSite.socials ?? []).filter(
    (s) => typeof s.url === 'string' && s.url.trim().length > 0,
  );
  const primaryCallable = getCallablePhones()[0] ?? null;

  return (
    <footer
      style={{
        backgroundColor: 'var(--brand-prussian)',
        color: 'var(--ink-on-dark)',
        borderTop: '2px solid var(--accent-brass)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em]"
                style={{
                  backgroundColor: 'rgba(176, 131, 53, 0.16)',
                  color: 'var(--accent-brass-bright)',
                  border: '1px solid rgba(198, 155, 75, 0.35)',
                }}
              >
                {typedSite.estdLabel}
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em]"
                style={{
                  backgroundColor: 'rgba(74, 93, 35, 0.32)',
                  color: '#D5E2B8',
                  border: '1px solid rgba(145, 175, 85, 0.35)',
                }}
              >
                <Leaf size={11} aria-hidden="true" />
                {typedSite.pureVegLabel}
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-display text-3xl font-semibold uppercase tracking-[0.1em]">
                {typedSite.loader.words[0]}
              </span>
              <span
                className="font-display text-3xl font-semibold italic"
                style={{ color: 'var(--accent-brass-bright)' }}
              >
                {typedSite.loader.words[1]}
              </span>
            </div>

            <p
              className="mt-3 max-w-sm text-sm leading-relaxed"
              style={{ color: 'rgba(250, 247, 241, 0.78)' }}
            >
              {typedSite.footer.description}
            </p>

            {(typedSite.checkInTime || typedSite.checkOutTime) && (
              <div
                className="mt-5 inline-flex flex-wrap items-center gap-3 rounded-xl px-3.5 py-2 text-xs"
                style={{
                  backgroundColor: 'rgba(250, 247, 241, 0.06)',
                  border: '1px solid rgba(250, 247, 241, 0.14)',
                  color: 'rgba(250, 247, 241, 0.85)',
                }}
              >
                <Clock size={14} style={{ color: 'var(--accent-brass-bright)' }} aria-hidden="true" />
                {typedSite.checkInTime && (
                  <span>
                    Check-in: <strong className="font-mono">{typedSite.checkInTime}</strong>
                  </span>
                )}
                {typedSite.checkInTime && typedSite.checkOutTime && (
                  <span aria-hidden="true">·</span>
                )}
                {typedSite.checkOutTime && (
                  <span>
                    Check-out: <strong className="font-mono">{typedSite.checkOutTime}</strong>
                  </span>
                )}
              </div>
            )}

            {activeSocials.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2.5">
                {activeSocials.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium transition-colors hover:bg-white/15"
                    style={{
                      backgroundColor: 'rgba(250, 247, 241, 0.08)',
                      border: '1px solid rgba(250, 247, 241, 0.18)',
                      color: 'var(--surface-alabaster)',
                    }}
                  >
                    <SocialIcon platform={social.platform} className="h-3.5 w-3.5 text-[var(--accent-brass-bright)]" />
                    <span>{social.label ?? social.platform}</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2
              className="font-mono text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: 'var(--accent-brass-bright)' }}
            >
              {typedSite.footer.quickLinksTitle}
            </h2>
            <ul className="mt-4 space-y-1.5">
              {typedNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[36px] items-center text-sm transition-colors hover:underline"
                    style={{ color: 'rgba(250, 247, 241, 0.82)' }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Call */}
          <div className="lg:col-span-3">
            <h2
              className="font-mono text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: 'var(--accent-brass-bright)' }}
            >
              {typedSite.footer.contactTitle}
            </h2>

            <div className="mt-4 space-y-4">
              <div className="flex items-start gap-2.5">
                <MapPin
                  size={16}
                  className="mt-0.5 shrink-0"
                  style={{ color: 'var(--accent-brass-bright)' }}
                  aria-hidden="true"
                />
                {typedSite.googleMapsUrl ? (
                  <a
                    href={typedSite.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm leading-relaxed transition-colors hover:underline"
                    style={{ color: 'rgba(250, 247, 241, 0.84)' }}
                  >
                    {typedSite.address}
                  </a>
                ) : (
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'rgba(250, 247, 241, 0.84)' }}
                  >
                    {typedSite.address}
                  </p>
                )}
              </div>

              <PhoneNumbersList darkSurface />

              {typedSite.email && (
                <a
                  href={`mailto:${typedSite.email}`}
                  className="inline-flex items-center gap-2 text-sm hover:underline"
                  style={{ color: 'rgba(250, 247, 241, 0.84)' }}
                >
                  <Mail size={15} style={{ color: 'var(--accent-brass-bright)' }} aria-hidden="true" />
                  <span>{typedSite.email}</span>
                </a>
              )}
            </div>
          </div>

          {/* Direct Reservations */}
          <div className="lg:col-span-3">
            <h2
              className="font-mono text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: 'var(--accent-brass-bright)' }}
            >
              {typedSite.footer.enquiryTitle}
            </h2>
            <p
              className="mt-4 text-sm leading-relaxed"
              style={{ color: 'rgba(250, 247, 241, 0.78)' }}
            >
              {typedSite.footer.enquiryDescription}
            </p>

            <div className="mt-5 flex flex-col gap-3">
              {whatsappEnabled ? (
                <WhatsAppLink
                  message={typedSite.footer.whatsappMessage}
                  modalTitle={typedSite.footer.whatsappModalTitle}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--accent-brass-bright)',
                    color: 'var(--brand-prussian)',
                  }}
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>{typedSite.footer.whatsappButtonText}</span>
                </WhatsAppLink>
              ) : (
                primaryCallable && (
                  <a
                    href={primaryCallable.telHref}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                    style={{
                      backgroundColor: 'var(--accent-brass-bright)',
                      color: 'var(--brand-prussian)',
                    }}
                  >
                    <Phone size={15} aria-hidden="true" />
                    <span>{typedSite.footer.callFallbackText}</span>
                  </a>
                )
              )}
            </div>
          </div>
        </div>

        {/* Bottom Legal Rule */}
        <div
          className="mt-12 flex flex-col items-start justify-between gap-4 pt-6 text-xs sm:flex-row sm:items-center"
          style={{
            borderTop: '1px solid rgba(250, 247, 241, 0.14)',
            color: 'rgba(250, 247, 241, 0.68)',
          }}
        >
          <p>
            © {year} {typedSite.name}. {typedSite.footer.copyrightSuffix}
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <span className="font-mono text-[11px] uppercase tracking-wider">
              {typedSite.footer.locationLabel}
            </span>
            {typedSite.footer.legalLinks.map((legal) => (
              <Link
                key={legal.href}
                href={legal.href}
                className="transition-colors hover:text-white hover:underline"
              >
                {legal.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
