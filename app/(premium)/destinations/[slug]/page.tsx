import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import '@/styles/detail-page.css';
import WhatsAppFloat from '@/components/premium/WhatsAppFloat';
import DestinationView from '@/components/pages/DestinationView';
import { formatINR, largeImage } from '@/lib/destinations';
import { getDestination, getRelatedDestinations } from '@/lib/server/destinations';

// Destination detail page (/destinations/<slug>): overview, day-by-day itinerary, stays, inclusions and notes.
// Everything on it is edited in the admin page (Destinations tab). The page body is components/pages/DestinationView.

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = await getDestination((await params).slug);
  if (!d) return { title: 'Destination not found — Smart Voyage' };
  const title = `${d.content.title || d.city}${d.content.duration ? ` — ${d.content.duration}` : ''} | Smart Voyage`;
  const description = d.content.intro.slice(0, 160) || `Holiday package to ${d.city} from ${formatINR(d.price)} per person.`;
  return { title, description, openGraph: { title, description, images: d.image_url ? [largeImage(d.image_url)] : [] } };
}

export default async function DestinationPage({ params }: Props) {
  const d = await getDestination((await params).slug);
  if (!d) notFound();
  const related = await getRelatedDestinations(d);
  return (
    <>
      <DestinationView d={d} related={related} />
      <WhatsAppFloat />
    </>
  );
}
