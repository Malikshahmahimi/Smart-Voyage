import { cleanOfferContent, type OfferContent } from '@/lib/offers';
import { supabasePublicServer } from '@/lib/supabase';

// The live monthly offer for the public pages. Read with the publishable key: the database only
// lets the public see offers that are switched on. Kept for 30 seconds per server instance, so a
// busy page does not query Supabase on every visit and an admin's change shows within half a minute.
const CACHE_MS = 30_000;
let cached: { at: number; offer: OfferContent | null } | null = null;

/** Today's date in India (YYYY-MM-DD), which is what the offer start/end dates mean. */
export function todayInIndia(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
}

/**
 * The offer to show: the most recently updated one that is switched on and whose dates include today.
 * Returns null when no offer is live (the section is then left out).
 */
export async function getLiveOffer(): Promise<OfferContent | null> {
  if (cached && Date.now() - cached.at < CACHE_MS) return cached.offer;
  const today = todayInIndia();
  try {
    const { data, error } = await supabasePublicServer()
      .from('offers')
      .select('content')
      .eq('active', true)
      .or(`starts_on.is.null,starts_on.lte.${today}`)
      .or(`ends_on.is.null,ends_on.gte.${today}`)
      .order('updated_at', { ascending: false })
      .limit(1);
    if (error) throw error;
    const offer = data && data[0] ? cleanOfferContent(data[0].content) : null;
    cached = { at: Date.now(), offer };
    return offer;
  } catch (err) {
    console.error('Could not load the live offer:', err);
    // Keep showing the last offer we had rather than dropping the section during a short outage
    return cached ? cached.offer : null;
  }
}
