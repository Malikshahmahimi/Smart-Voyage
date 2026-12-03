// Destination cards and detail pages. Stored in Supabase (public.destinations / public.destination_regions),
// edited in the admin page, shown in the "Popular destinations" section and at /destinations/<slug>.

export type DestinationDay = { title: string; overnight: string; items: string[]; note: string };
export type DestinationContent = {
  title: string;
  places: string;
  duration: string;
  intro: string;
  facts: { label: string; value: string }[];
  highlights: string[];
  days: DestinationDay[];
  stays: { place: string; nights: number }[];
  inclusions: string[];
  exclusions: string[];
  notes: string[];
};
export type Region = { key: string; label: string; sort: number };
export type Destination = {
  id: string;
  slug: string;
  region: string;
  sort: number;
  active: boolean;
  city: string;
  image_url: string;
  badge: string;
  price: number;
  regular_price: number;
  content: DestinationContent;
  updated_at: string;
  updated_by: string | null;
};

export const EMPTY_CONTENT: DestinationContent = {
  title: '', places: '', duration: '', intro: '', facts: [], highlights: [], days: [], stays: [], inclusions: [], exclusions: [], notes: [],
};

/** ₹1,44,000 style (Indian digit grouping). */
export const formatINR = (n: number) => '₹' + Math.round(Number(n) || 0).toLocaleString('en-IN');

/** A bigger version of an Unsplash/Pexels image for the detail page hero; other URLs are used as they are. */
export function largeImage(url: string): string {
  if (/images\.unsplash\.com/.test(url)) return url.replace(/([?&])w=\d+/, '$1w=1800');
  if (/images\.pexels\.com/.test(url)) return url.replace(/([?&])w=\d+/, '$1w=1800');
  return url;
}

/** "Paris, France" -> "paris" style web address part. */
export const slugify = (s: string) =>
  s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);

// ---------------------------------------------------------------------------
// Cleaning what the admin page sends before it is stored
// ---------------------------------------------------------------------------
const str = (v: unknown, max: number) => String(v ?? '').slice(0, max);
const strList = (v: unknown, max: number, len: number) =>
  (Array.isArray(v) ? v : []).slice(0, max).map(x => (typeof x === 'string' ? x.trim().slice(0, len) : '')).filter(Boolean);
const objList = <T,>(v: unknown, max: number, map: (x: Record<string, unknown>) => T): T[] =>
  (Array.isArray(v) ? v : []).slice(0, max).filter(x => x && typeof x === 'object').map(x => map(x as Record<string, unknown>));

export function cleanDestinationContent(input: unknown): DestinationContent {
  const c = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>;
  return {
    title: str(c.title, 120),
    places: str(c.places, 200),
    duration: str(c.duration, 60),
    intro: str(c.intro, 1500),
    facts: objList(c.facts, 12, f => ({ label: str(f.label, 40), value: str(f.value, 200) })).filter(f => f.label || f.value),
    highlights: strList(c.highlights, 12, 120),
    days: objList(c.days, 30, d => ({
      title: str(d.title, 120),
      overnight: str(d.overnight, 80),
      items: strList(d.items, 15, 400),
      note: str(d.note, 500),
    })),
    stays: objList(c.stays, 12, s => ({ place: str(s.place, 120), nights: Math.max(0, Math.min(60, Math.round(Number(s.nights) || 0))) })),
    inclusions: strList(c.inclusions, 30, 300),
    exclusions: strList(c.exclusions, 30, 300),
    notes: strList(c.notes, 15, 400),
  };
}

/** Allowed image addresses: our own /images/..., Supabase Storage, or any https URL. */
export function cleanImageUrl(v: unknown): string {
  const s = String(v ?? '').trim().slice(0, 1000);
  if (s.startsWith('/images/') || /^https:\/\/[^\s"'<>]+$/.test(s)) return s;
  return '';
}
