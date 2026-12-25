import siteConfig from '@/data/site.json';
import type { PhoneContact, SiteConfig } from '@/types';

const typedSiteConfig = siteConfig as SiteConfig;

export interface CallablePhone {
  id: string;
  label: string | null;
  display: string;
  telHref: string;
  isPrimary: boolean;
}

export interface WhatsAppPhone {
  id: string;
  label: string | null;
  display: string;
  whatsappDigits: string;
  isPrimary: boolean;
}

function formatWhatsAppDigits(digits: string): string {
  const clean = digits.replace(/\D/g, '');
  if (clean.length === 12 && clean.startsWith('91')) {
    return `+91 ${clean.slice(2, 7)} ${clean.slice(7)}`;
  }
  return clean ? `+${clean}` : '';
}

export function getSortedPhones(): PhoneContact[] {
  const list = Array.isArray(typedSiteConfig.phones) ? typedSiteConfig.phones : [];
  return [...list].sort(
    (a, b) => Number(Boolean(b.isPrimary)) - Number(Boolean(a.isPrimary)),
  );
}

/** Returns phone entries enabled for voice calling (`tel:` links), omitting null entries cleanly. */
export function getCallablePhones(): CallablePhone[] {
  const result: CallablePhone[] = [];

  for (const entry of getSortedPhones()) {
    const rawDisplay = typeof entry.display === 'string' ? entry.display.trim() : '';
    if (entry.tel === null || entry.tel === '') continue;

    const rawTel =
      typeof entry.tel === 'string'
        ? entry.tel.replace(/[^\d+]/g, '')
        : rawDisplay.replace(/[^\d+]/g, '');

    if (!rawTel || !rawDisplay) continue;

    const label =
      typeof entry.label === 'string' && entry.label.trim() ? entry.label.trim() : null;

    result.push({
      id: entry.id,
      label,
      display: rawDisplay,
      telHref: `tel:${rawTel}`,
      isPrimary: Boolean(entry.isPrimary),
    });
  }

  return result;
}

/** Returns phone entries enabled for WhatsApp (`wa.me`), omitting entries where whatsappNumber is null. */
export function getWhatsAppPhones(): WhatsAppPhone[] {
  const result: WhatsAppPhone[] = [];

  for (const entry of getSortedPhones()) {
    const rawDigits =
      typeof entry.whatsappNumber === 'string'
        ? entry.whatsappNumber.replace(/\D/g, '')
        : '';
    if (!rawDigits) continue;

    const rawDisplay = typeof entry.display === 'string' ? entry.display.trim() : '';
    const display = rawDisplay || formatWhatsAppDigits(rawDigits);
    const label =
      typeof entry.label === 'string' && entry.label.trim() ? entry.label.trim() : null;

    result.push({
      id: entry.id,
      label,
      display,
      whatsappDigits: rawDigits,
      isPrimary: Boolean(entry.isPrimary),
    });
  }

  return result;
}

export function getPrimaryWhatsAppPhone(): WhatsAppPhone | null {
  return getWhatsAppPhones()[0] ?? null;
}
