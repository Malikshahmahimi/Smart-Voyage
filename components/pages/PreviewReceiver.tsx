'use client';

import { useEffect, useState } from 'react';
import DestinationView from './DestinationView';
import DealView from './DealView';
import HajjOffer from '@/components/shared/HajjOffer';
import { cleanDestinationContent, type Destination } from '@/lib/destinations';
import { cleanDealContent, type Deal } from '@/lib/deals';
import { cleanOfferContent, type OfferContent } from '@/lib/offers';

// Live preview shown inside the admin editor (in an iframe). The editor sends the unsaved draft with
// postMessage; only messages from this same website are accepted. Nothing is loaded from or saved to the database.

export type PreviewKind = 'destination' | 'deal' | 'offer';
type Payload = { item: Record<string, unknown>; related?: Record<string, unknown>[]; section?: string };

const asDestination = (x: Record<string, unknown>) => ({ ...(x as unknown as Destination), content: cleanDestinationContent(x.content) });
const asDeal = (x: Record<string, unknown>) => ({ ...(x as unknown as Deal), content: cleanDealContent(x.content) });

export default function PreviewReceiver({ kind }: { kind: PreviewKind }) {
  const [data, setData] = useState<Payload | null>(null);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.source !== window.parent) return;
      if (e.data?.type === 'sv-preview' && e.data.kind === kind) setData(e.data.payload as Payload);
    };
    window.addEventListener('message', onMessage);
    window.parent.postMessage({ type: 'sv-preview-ready', kind }, window.location.origin);

    // Links in the preview don't leave it (section links still scroll)
    const onClick = (e: MouseEvent) => {
      const a = e.target instanceof Element ? e.target.closest('a') : null;
      if (a && !(a.getAttribute('href') || '').startsWith('#')) e.preventDefault();
    };
    document.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener('message', onMessage);
      document.removeEventListener('click', onClick, true);
    };
  }, [kind]);

  // Follow the part of the form the admin is editing
  const section = data?.section;
  useEffect(() => {
    if (!section) return;
    // Scroll only this preview window (scrollIntoView could also move the admin page around it)
    const el = section === 'top' ? null : document.getElementById(section);
    const top = el ? el.getBoundingClientRect().top + window.scrollY - 60 : 0;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }, [section]);

  if (!data) return <div className="pv-wait">Loading preview…</div>;
  const { item, related = [] } = data;

  if (kind === 'destination') return <DestinationView d={asDestination(item)} related={related.map(asDestination)} />;
  if (kind === 'deal') return <DealView d={asDeal(item)} related={related.map(asDeal)} />;
  return (
    <div className="pv-offer">
      <HajjOffer offer={cleanOfferContent(item) as OfferContent} />
    </div>
  );
}
