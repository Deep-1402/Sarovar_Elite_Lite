'use client';

import { getCallablePhones } from '@/lib/phoneContacts';

interface PhoneNumbersListProps {
  showLabels?: boolean;
  darkSurface?: boolean;
  className?: string;
  linkClassName?: string;
}

export default function PhoneNumbersList({
  showLabels = true,
  darkSurface = false,
  className = '',
  linkClassName = '',
}: PhoneNumbersListProps) {
  const phones = getCallablePhones();
  if (phones.length === 0) return null;

  return (
    <div className={`flex flex-col gap-1 ${className}`.trim()}>
      {phones.map((phone) => (
        <a
          key={phone.id}
          href={phone.telHref}
          className={`inline-flex min-h-[40px] flex-wrap items-center gap-x-2 gap-y-0.5 text-sm tabular-nums transition-colors hover:underline ${linkClassName}`.trim()}
          style={{
            color: darkSurface ? 'rgba(250, 247, 241, 0.85)' : 'var(--ink-secondary)',
          }}
        >
          {showLabels && phone.label && (
            <span
              className="text-xs font-semibold uppercase tracking-wider"
              style={{
                color: darkSurface ? 'var(--accent-brass-bright)' : 'var(--accent-cognac)',
              }}
            >
              {phone.label}:
            </span>
          )}
          <span className="font-mono font-medium">{phone.display}</span>
        </a>
      ))}
    </div>
  );
}
