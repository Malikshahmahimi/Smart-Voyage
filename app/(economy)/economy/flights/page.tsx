import type { Metadata } from 'next';
import '@/styles/detail-page.css';
import '@/styles/city-page.css';
import { CityHub } from '@/components/pages/CityView';
import WhatsAppFloat from '@/components/economy/WhatsAppFloat';
import { HUB_PATH } from '@/lib/cities';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata(HUB_PATH.economy, 'Cheap flights by city: India and international', 'Cheap flights from Mumbai, Delhi, Bengaluru, Hyderabad, Chennai, Kolkata, Kochi and Goa, and to Dubai, Singapore, Bangkok, London and more.', 'economy');

export default function CitiesPage() {
  return (
    <>
      <CityHub kind="economy" />
      <WhatsAppFloat />
    </>
  );
}
