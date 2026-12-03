import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import '@/styles/detail-page.css';
import WhatsAppFloat from '@/components/premium/WhatsAppFloat';
import DealView from '@/components/pages/DealView';
import { formatINR, largeImage } from '@/lib/destinations';
import { getDeal, getRelatedDeals } from '@/lib/server/deals';

// Business / First Class deal page (/deals/<slug>), opened from the "Best Deals" cards on the Business page.
// Edited in the admin page (Business Deals tab).

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = await getDeal('business', (await params).slug);
  if (!d) return { title: 'Deal not found — Smart Voyage' };
  const title = `${d.content.title || `${d.cabin} Class to ${d.city}`} from ${formatINR(d.price)} | Smart Voyage`;
  const description = d.content.intro.slice(0, 160);
  return { title, description, openGraph: { title, description, images: d.image_url ? [largeImage(d.image_url)] : [] } };
}

export default async function BusinessDealPage({ params }: Props) {
  const d = await getDeal('business', (await params).slug);
  if (!d) notFound();
  const related = await getRelatedDeals(d);
  return (
    <>
      <DealView d={d} related={related} />
      <WhatsAppFloat />
    </>
  );
}
