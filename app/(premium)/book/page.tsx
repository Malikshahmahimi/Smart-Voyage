import type { Metadata } from 'next';
import '@/styles/checkout.css';
import Checkout from '@/components/checkout/Checkout';
import WhatsAppFloat from '@/components/premium/WhatsAppFloat';
import { buildCheckoutItem } from '@/lib/server/checkoutItem';

// Business Class booking checkout (/book). Economy has its own at /economy/book.
export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Complete your booking | Smart Voyage', robots: { index: false, follow: true } };

export default async function BookPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const item = await buildCheckoutItem('business', await searchParams);
  return (
    <>
      <Checkout item={item} />
      <WhatsAppFloat />
    </>
  );
}
