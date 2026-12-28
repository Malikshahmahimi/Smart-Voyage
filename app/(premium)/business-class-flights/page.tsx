import type { Metadata } from 'next';
import '@/styles/detail-page.css';
import '@/styles/city-page.css';
import { CityHub } from '@/components/pages/CityView';
import WhatsAppFloat from '@/components/premium/WhatsAppFloat';
import { HUB_PATH } from '@/lib/cities';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata(HUB_PATH.business, 'Business Class flights by city', 'Business Class flights from Mumbai, Delhi and Bengaluru, and to Abu Dhabi, Doha and Muscat. Compare airlines and routes, then get live fares from a Mumbai travel agent.', 'business');

export default function CitiesPage() {
  return (
    <>
      <CityHub kind="business" />
      <WhatsAppFloat />
    </>
  );
}
