import { cleanDestinationContent, type Destination, type Region } from '@/lib/destinations';
import { supabasePublicServer } from '@/lib/supabase';

// Destinations for the public pages, read with the publishable key (the database only shows the public
// destinations that are switched on). Kept for 30 seconds per server instance, like the monthly offer.
const CACHE_MS = 30_000;
let cached: { at: number; regions: Region[]; destinations: Destination[] } | null = null;

async function load() {
  if (cached && Date.now() - cached.at < CACHE_MS) return cached;
  try {
    const db = supabasePublicServer();
    const [r, d] = await Promise.all([
      db.from('destination_regions').select('key,label,sort').order('sort').order('label'),
      db.from('destinations').select('*').eq('active', true).order('sort').order('city'),
    ]);
    if (r.error) throw r.error;
    if (d.error) throw d.error;
    cached = {
      at: Date.now(),
      regions: r.data as Region[],
      destinations: (d.data as Destination[]).map(x => ({ ...x, content: cleanDestinationContent(x.content) })),
    };
  } catch (err) {
    console.error('Could not load destinations:', err);
    if (!cached) return { at: 0, regions: [], destinations: [] };
  }
  return cached!;
}

/** Region tabs that have at least one live destination, each with its cards in order. */
export async function getDestinationSections(): Promise<{ region: Region; destinations: Destination[] }[]> {
  const { regions, destinations } = await load();
  return regions
    .map(region => ({ region, destinations: destinations.filter(d => d.region === region.key) }))
    .filter(s => s.destinations.length > 0);
}

export async function getDestination(slug: string): Promise<Destination | null> {
  const { destinations } = await load();
  return destinations.find(d => d.slug === slug) || null;
}

/** Up to `count` other live destinations, same region first, for "You may also like". */
export async function getRelatedDestinations(current: Destination, count = 3): Promise<Destination[]> {
  const { destinations } = await load();
  const others = destinations.filter(d => d.slug !== current.slug);
  return [...others.filter(d => d.region === current.region), ...others.filter(d => d.region !== current.region)].slice(0, count);
}
