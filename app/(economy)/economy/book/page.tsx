import type { Metadata } from 'next';
import '@/styles/checkout.css';
import Checkout from '@/components/checkout/Checkout';
import WhatsAppFloat from '@/components/economy/WhatsAppFloat';
import { buildCheckoutItem } from '@/lib/server/checkoutItem';

// Economy booking checkout (/economy/book).
export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Complete your booking | Smart Voyage', robots: { index: false, follow: true } };

export default async function EconomyBookPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const item = await buildCheckoutItem('economy', await searchParams);
  return (
    <>
      <Checkout item={item} />
      <WhatsAppFloat />
    </>
  );
}
