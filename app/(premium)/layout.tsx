import type { Metadata, Viewport } from 'next';
import '@/styles/premium.css';
import '@/styles/hajj-offer.css';
import 'flatpickr/dist/flatpickr.min.css';

export const metadata: Metadata = {
  title: 'Smart Voyage Premium — Business & First Class Flight Deals',
  description:
    'Smart Voyage Premium — Exclusive Business & First Class flight deals. Luxury sedan pickup, up to 25% off market prices, personalized concierge service.',
  icons: { icon: '/images/favicon.png' },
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Inter:wght@300;400;500;600;700&display=swap"
        />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
