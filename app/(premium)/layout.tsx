import SiteSchema from '@/components/shared/SiteSchema';
import { SHARE_IMAGE } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import type { Metadata, Viewport } from 'next';
import '@/styles/premium.css';
import '@/styles/hajj-offer.css';
import 'flatpickr/dist/flatpickr.min.css';
import '@/styles/icons.css';
import '@/styles/mobile-fixes.css';
import '@/styles/reels.css';
import '@/styles/popular-cities.css';
import '@/styles/deal-cards.css';
import '@/styles/mobile-compact.css';

export const metadata: Metadata = {
  title: 'Business Class Flights from India at Lower Fares | Smart Voyage',
  description:
    'Business and First Class fares below the airline\'s own price on Emirates, Qatar Airways, Singapore Airlines and more. Call back with real fares in 30 minutes — or your flight is free.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: '/apple-touch-icon.png',
  },
  applicationName: 'Smart Voyage',
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: './' }, // each page's own address, without ?query
  openGraph: { siteName: 'Smart Voyage', type: 'website', locale: 'en_IN', images: [SHARE_IMAGE.business] },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function PremiumLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <SiteSchema />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Inter:wght@300;400;500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
