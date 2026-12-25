import type { Metadata, Viewport } from 'next';
import { Bodoni_Moda, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/effect-creative';
import 'swiper/css/effect-cards';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import 'swiper/css/free-mode';
import 'leaflet/dist/leaflet.css';
import './globals.css';
import siteConfig from '@/data/site.json';
import pagesContent from '@/data/pages.json';
import { WhatsAppProvider } from '@/contexts/WhatsAppContext';
import PageLoader from '@/components/layout/PageLoader';
import Header from '@/components/layout/Header';
import MainContent from '@/components/layout/MainContent';
import Footer from '@/components/layout/Footer';
import FloatingActionStack from '@/components/layout/FloatingActionStack';
import type { PagesContent, SiteConfig } from '@/types';

const typedSite = siteConfig as SiteConfig;
const typedPages = pagesContent as PagesContent;

const bodoniModa = Bodoni_Moda({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-bodoni',
  display: 'swap',
  preload: true,
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-plus-jakarta',
  display: 'swap',
  preload: true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
  preload: true,
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#FAF7F1',
};

export const metadata: Metadata = {
  title: {
    default: typedPages.seo.defaultTitle,
    template: typedPages.seo.siteTitleTemplate,
  },
  description: typedPages.seo.defaultDescription,
  keywords: typedPages.seo.keywords,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: typedSite.name,
    title: typedPages.seo.defaultTitle,
    description: typedPages.seo.defaultDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodoniModa.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[3000] focus:rounded-lg focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
          style={{
            backgroundColor: 'var(--brand-prussian)',
            color: 'var(--surface-alabaster)',
          }}
        >
          Skip to main content
        </a>

        <WhatsAppProvider>
          <PageLoader />
          <Header />
          <MainContent>{children}</MainContent>
          <Footer />
          <FloatingActionStack />
          <div id="modal-root" />
        </WhatsAppProvider>
      </body>
    </html>
  );
}
