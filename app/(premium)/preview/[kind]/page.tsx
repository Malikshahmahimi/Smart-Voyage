import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import '@/styles/detail-page.css';
import PreviewReceiver, { type PreviewKind } from '@/components/pages/PreviewReceiver';

// /preview/destination, /preview/deal and /preview/offer: the live preview inside the admin editors.
// Shows only what the editor sends to it — no data of its own.

export const metadata: Metadata = { title: 'Preview — Smart Voyage', robots: { index: false, follow: false } };

const KINDS: PreviewKind[] = ['destination', 'deal', 'offer'];

export default async function PreviewPage({ params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  if (!KINDS.includes(kind as PreviewKind)) notFound();
  return (
    <>
      <style>{`
        html { scroll-behavior: smooth; }
        .pv-wait { min-height: 100vh; display: flex; align-items: center; justify-content: center; font: 500 14px Inter, sans-serif; color: #999; }
        .pv-offer { min-height: 100vh; background: #f8f7f5; padding: 24px 0; }
        .pv-offer .hajj-reveal { opacity: 1 !important; transform: none !important; }
        .pv-offer .hajj-admin-toggle { display: none !important; }
      `}</style>
      <PreviewReceiver kind={kind as PreviewKind} />
    </>
  );
}
