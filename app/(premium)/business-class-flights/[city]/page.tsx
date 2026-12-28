import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import '@/styles/detail-page.css';
import '@/styles/city-page.css';
import CityView, { cityHeading } from '@/components/pages/CityView';
import WhatsAppFloat from '@/components/premium/WhatsAppFloat';
import { cityPath, cityRoutes, getCity } from '@/lib/cities';
import { pageMetadata } from '@/lib/seo';
import { getDeals } from '@/lib/server/deals';

// City flight page. Text and routes are in lib/cities.ts; matching deals come from the admin page.
export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ city: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCity('business', (await params).city);
  if (!c) return { title: 'City not found | Smart Voyage' };
  const routes = cityRoutes(c.code, c.routes, 'business');
  const airlines = [...new Set(routes.flatMap(r => r.airlines))].slice(0, 3).join(', ');
  const heading = cityHeading('business', c).replace('Bengaluru', 'Bengaluru (Bangalore)');
  return pageMetadata(cityPath('business', c.slug), heading, `${heading}: compare ${airlines} and more. Non-stop routes, flying times, airport tips and live fares.`, 'business');
}

export default async function CityFlightsPage({ params }: Props) {
  const c = getCity('business', (await params).city);
  if (!c) notFound();
  const deals = (await getDeals('business')).filter(d => d.from_code === c.code || d.to_code === c.code);
  return (
    <>
      <CityView kind="business" city={c} deals={deals} />
      <WhatsAppFloat />
    </>
  );
}
