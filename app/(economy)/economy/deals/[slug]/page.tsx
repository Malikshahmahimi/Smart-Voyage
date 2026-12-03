import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import '@/styles/detail-page.css';
import WhatsAppFloat from '@/components/economy/WhatsAppFloat';
import DealView from '@/components/pages/DealView';
import { formatINR, largeImage } from '@/lib/destinations';
import { getDeal, getRelatedDeals } from '@/lib/server/deals';

// Economy fare page (/economy/deals/<slug>), opened from the "Today's Best Fares" cards on /economy.
// Edited in the admin page (Economy Deals tab).

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = await getDeal('economy', (await params).slug);
  if (!d) return { title: 'Deal not found — Smart Voyage' };
  const title = `${d.content.title || `${d.from_city} to ${d.to_city} flights`} from ${formatINR(d.price)} | Smart Voyage`;
  const description = d.content.intro.slice(0, 160);
  return { title, description, openGraph: { title, description, images: d.image_url ? [largeImage(d.image_url)] : [] } };
}

export default async function EconomyDealPage({ params }: Props) {
  const d = await getDeal('economy', (await params).slug);
  if (!d) notFound();
  const related = await getRelatedDeals(d);
  return (
    <>
      <DealView d={d} related={related} />
      <WhatsAppFloat />
    </>
  );
}
