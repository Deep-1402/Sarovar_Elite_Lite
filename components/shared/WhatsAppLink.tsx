'use client';

import React, { type CSSProperties, type ReactNode } from 'react';
import { buildWhatsAppLink } from '@/lib/buildWhatsAppLink';
import { useWhatsAppPicker } from '@/contexts/WhatsAppContext';
import type { WhatsAppPhone } from '@/lib/phoneContacts';

interface WhatsAppLinkProps {
  message?: string | null;
  modalTitle?: string;
  onSelect?: (phone: WhatsAppPhone) => void;
  /** Optional item-level boolean toggle overriding global site.features.enableWhatsAppEnquiry */
  enabledOverride?: boolean | null;
  hideWhenUnavailable?: boolean;
  className?: string;
  style?: CSSProperties;
  'aria-label'?: string;
  title?: string;
  children: ReactNode;
}

export default function WhatsAppLink({
  message,
  modalTitle,
  onSelect,
  enabledOverride = null,
  hideWhenUnavailable = true,
  className = '',
  style,
  'aria-label': ariaLabel,
  title,
  children,
}: WhatsAppLinkProps) {
  const { whatsappPhones, isEnabled, openWhatsApp } = useWhatsAppPicker();
  const active = isEnabled && (typeof enabledOverride === 'boolean' ? enabledOverride : true);

  if (!active || whatsappPhones.length === 0) {
    if (hideWhenUnavailable) return null;
    return (
      <button
        type="button"
        disabled
        aria-label={ariaLabel}
        title={title ?? 'WhatsApp enquiry disabled'}
        className={`cursor-not-allowed opacity-50 ${className}`.trim()}
        style={style}
      >
        {children}
      </button>
    );
  }

  if (whatsappPhones.length === 1) {
    const single = whatsappPhones[0];
    const href = buildWhatsAppLink(message, single.whatsappDigits);
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        title={title}
        onClick={() => onSelect?.(single)}
        className={className}
        style={style}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={ariaLabel}
      title={title}
      onClick={() => openWhatsApp(message, { title: modalTitle, onSelect })}
      className={`cursor-pointer ${className}`.trim()}
      style={style}
    >
      {children}
    </button>
  );
}
