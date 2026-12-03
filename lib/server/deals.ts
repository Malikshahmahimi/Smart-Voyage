import { cleanDealContent, type Deal, type DealKind } from '@/lib/deals';
import { supabasePublicServer } from '@/lib/supabase';
import SEED from '@/supabase/seed/deals.json';

// Flight deals for the public pages, read with the publishable key (the database only shows deals that are
// switched on). Kept for 30 seconds per server instance. If the database can't be read (for example before
// the deals table is created), the starting deals from supabase/seed/deals.json are shown instead, so the
// Economy and Business pages never lose their deal cards.
const CACHE_MS = 30_000;
let cached: { at: number; deals: Deal[] } | null = null;

const seedDeals = (): Deal[] => {
  const perKind: Record<string, number> = {};
  return (SEED as unknown as Deal[]).map((d, i) => {
    perKind[d.kind] = (perKind[d.kind] || 0) + 10;
    return { ...d, id: `seed-${i}`, sort: perKind[d.kind], active: true, updated_at: '', updated_by: null, content: cleanDealContent(d.content) };
  });
};

async function load(): Promise<Deal[]> {
  if (cached && Date.now() - cached.at < CACHE_MS) return cached.deals;
  try {
    const { data, error } = await supabasePublicServer().from('deals').select('*').eq('active', true).order('sort').order('city');
    if (error) throw error;
    cached = { at: Date.now(), deals: (data as Deal[]).map(d => ({ ...d, content: cleanDealContent(d.content) })) };
  } catch (err) {
    console.error('Could not load deals:', err);
    if (!cached) cached = { at: Date.now() - CACHE_MS + 5_000, deals: seedDeals() }; // retry in 5 s
  }
  return cached.deals;
}

export async function getDeals(kind: DealKind): Promise<Deal[]> {
  return (await load()).filter(d => d.kind === kind);
}

export async function getDeal(kind: DealKind, slug: string): Promise<Deal | null> {
  return (await load()).find(d => d.kind === kind && d.slug === slug) || null;
}

/** Up to `count` other live deals of the same kind, for "More deals". */
export async function getRelatedDeals(current: Deal, count = 3): Promise<Deal[]> {
  return (await load()).filter(d => d.kind === current.kind && d.slug !== current.slug).slice(0, count);
}
