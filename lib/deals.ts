// Flight deal cards and their detail pages. Stored in Supabase (public.deals), edited in the admin page.
// kind "economy" = the "Today's Best Fares" cards on /economy, pages at /economy/deals/<slug>
// kind "business" = the "Best Deals" cards on the Business page, pages at /deals/<slug>

export type DealKind = 'economy' | 'business';
export const DEAL_KINDS: DealKind[] = ['economy', 'business'];

export type DealFare = { name: string; detail: string; price: number };
export type DealFaq = { q: string; a: string };
export type DealContent = {
  title: string;
  intro: string;
  facts: { label: string; value: string }[];
  fares: DealFare[];
  airlines: string[];
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  notes: string[];
  faqs: DealFaq[];
};
export type Deal = {
  id: string;
  kind: DealKind;
  slug: string;
  sort: number;
  active: boolean;
  city: string;
  tagline: string;
  from_code: string;
  from_city: string;
  to_code: string;
  to_city: string;
  trip: string;
  cabin: string;
  image_url: string;
  badge: string;
  price: number;
  regular_price: number;
  content: DealContent;
  updated_at: string;
  updated_by: string | null;
};

export const EMPTY_DEAL_CONTENT: DealContent = {
  title: '', intro: '', facts: [], fares: [], airlines: [], highlights: [], inclusions: [], exclusions: [], notes: [], faqs: [],
};

export const TRIP_TYPES = ['One Way', 'Return'];
export const CABINS = ['Economy', 'Premium Economy', 'Business', 'First'];

/** Web address of a deal's page. */
export const dealPath = (kind: DealKind, slug: string) => (kind === 'economy' ? `/economy/deals/${slug}` : `/deals/${slug}`);

// ---------------------------------------------------------------------------
// Cleaning what the admin page sends before it is stored
// ---------------------------------------------------------------------------
const str = (v: unknown, max: number) => String(v ?? '').slice(0, max);
const strList = (v: unknown, max: number, len: number) =>
  (Array.isArray(v) ? v : []).slice(0, max).map(x => (typeof x === 'string' ? x.trim().slice(0, len) : '')).filter(Boolean);
const objList = <T,>(v: unknown, max: number, map: (x: Record<string, unknown>) => T): T[] =>
  (Array.isArray(v) ? v : []).slice(0, max).filter(x => x && typeof x === 'object').map(x => map(x as Record<string, unknown>));
const money = (v: unknown) => Math.max(0, Math.min(100_000_000, Math.round(Number(v) || 0)));

export function cleanDealContent(input: unknown): DealContent {
  const c = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>;
  return {
    title: str(c.title, 120),
    intro: str(c.intro, 1500),
    facts: objList(c.facts, 12, f => ({ label: str(f.label, 40), value: str(f.value, 200) })).filter(f => f.label || f.value),
    fares: objList(c.fares, 8, f => ({ name: str(f.name, 60), detail: str(f.detail, 200), price: money(f.price) })).filter(f => f.name || f.price),
    airlines: strList(c.airlines, 15, 60),
    highlights: strList(c.highlights, 12, 160),
    inclusions: strList(c.inclusions, 20, 300),
    exclusions: strList(c.exclusions, 20, 300),
    notes: strList(c.notes, 15, 400),
    faqs: objList(c.faqs, 12, f => ({ q: str(f.q, 200), a: str(f.a, 800) })).filter(f => f.q && f.a),
  };
}
