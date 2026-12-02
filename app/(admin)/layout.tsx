import type { Metadata, Viewport } from 'next';
import '@/styles/admin.css';

export const metadata: Metadata = {
  title: 'Smart Voyage 2.0 — Admin CRM & Command Center',
  robots: { index: false, follow: false },
  icons: { icon: '/images/favicon.png' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:wght@600;700&display=swap"
        />
      </head>
      {/* "locked" hides the dashboard until the admin logs in */}
      <body className="locked">{children}</body>
    </html>
  );
}
