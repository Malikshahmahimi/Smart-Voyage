import type { Metadata, Viewport } from 'next';
import '@/styles/economy.css';
import '@/styles/hajj-offer.css';
import 'flatpickr/dist/flatpickr.min.css';
import '@/styles/economy-inline.css';
import '@/styles/icons.css';
import '@/styles/mobile-fixes.css';

export const metadata: Metadata = {
  title: 'Fly More, Pay Far Less — Cheap Flight Deals | Smart Voyage',
  description:
    'Cheap domestic and international flights — Dubai from ₹9,999, Delhi from ₹4,999. Call back with real fares in 30 minutes — or your flight is free.',
  keywords: 'cheap flights, affordable flights India, Mumbai flights, flight booking, Smart Voyage, budget travel',
  authors: [{ name: 'Smart Voyage' }],
  icons: { icon: '/images/favicon.png' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#06070b',
};

export default function EconomyLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500;1,600&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
        />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
