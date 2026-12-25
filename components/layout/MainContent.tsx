'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { normalizePath } from '@/lib/utils';

type PageMood =
  | 'home'
  | 'rooms'
  | 'halls'
  | 'dining'
  | 'gallery'
  | 'about'
  | 'testimonials'
  | 'contact';

function resolvePageMood(pathname: string | null): PageMood {
  const clean = normalizePath(pathname);
  if (clean === '/') return 'home';
  if (clean.startsWith('/rooms')) return 'rooms';
  if (clean.startsWith('/halls')) return 'halls';
  if (clean.startsWith('/dining')) return 'dining';
  if (clean.startsWith('/gallery')) return 'gallery';
  if (clean.startsWith('/about')) return 'about';
  if (clean.startsWith('/testimonials')) return 'testimonials';
  return 'contact';
}

export default function MainContent({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const mood = resolvePageMood(pathname);

  return (
    <main
      id="main-content"
      data-page={mood}
      className="flex-1 pt-16 md:pt-[76px]"
      style={{ backgroundColor: 'var(--page-bg)' }}
    >
      {children}
    </main>
  );
}
