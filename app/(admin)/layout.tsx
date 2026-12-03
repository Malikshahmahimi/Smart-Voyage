import type { Metadata, Viewport } from 'next';
import '@/styles/admin.css';
import '@/styles/admin-offers.css';

export const metadata: Metadata = {
  title: 'Smart Voyage — Admin Console',
  robots: { index: false, follow: false },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: '/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Before the first paint: if this tab already has a valid admin session, skip the login screen (no flash) */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{var t=sessionStorage.getItem('sv_admin_token');if(t&&Number(t.split('.')[0])>Date.now())document.documentElement.classList.add('has-session')}catch(e){}",
          }}
        />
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
