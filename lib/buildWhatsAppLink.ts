import { getPrimaryWhatsAppPhone } from '@/lib/phoneContacts';

/**
 * Builds a clean `https://wa.me/...` deep link from `data/site.json` phone entries.
 * Returns empty string if no valid WhatsApp number is configured.
 */
export function buildWhatsAppLink(
  message?: string | null,
  whatsappNumber?: string | null,
): string {
  const rawDigits =
    typeof whatsappNumber === 'string'
      ? whatsappNumber.replace(/\D/g, '')
      : (getPrimaryWhatsAppPhone()?.whatsappDigits ?? '');

  if (!rawDigits) return '';

  const base = `https://wa.me/${rawDigits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
