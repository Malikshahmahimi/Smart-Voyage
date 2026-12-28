import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';

/** Business details used in structured data. Keep them the same as the Google Business Profile. */
export const BUSINESS = {
  phone: '+91 77388 36277',
  email: 'smartvoyageofficial@gmail.com',
  street: 'Pearl Platinum, Ajit Glass, Oshiwara Garden Road, Jogeshwari (West)',
  city: 'Mumbai',
  region: 'Maharashtra',
  postalCode: '400102',
};

/** 1200 x 630 pictures shown when a link is shared on WhatsApp, Facebook, etc. */
export const SHARE_IMAGE = {
  business: { url: '/images/share-business.jpg', width: 1200, height: 630 },
  economy: { url: '/images/share-economy.jpg', width: 1200, height: 630 },
};

export function pageMetadata(path: string, title: string, description: string, kind: 'business' | 'economy'): Metadata {
  const full = `${title} | Smart Voyage`;
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: 'Smart Voyage', type: 'website', locale: 'en_IN', images: [SHARE_IMAGE[kind]] },
    twitter: { card: 'summary_large_image', title: full, description, images: [SHARE_IMAGE[kind].url] },
  };
}

/** "Home > … > this page" trail for search results. */
export const breadcrumbs = (items: [name: string, path: string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE_URL}${path}` })),
});
