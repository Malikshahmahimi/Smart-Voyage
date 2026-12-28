// Monthly offer (the "Featured Offer" section on the Business and Economy pages).
// The same shape is stored in Supabase (public.offers.content), edited in the admin page
// and rendered by components/shared/HajjOffer.tsx.

export const PACKAGE_STYLES = ['saver', 'budget', 'silver', 'gold'] as const;
export type PackageStyle = (typeof PACKAGE_STYLES)[number];
export const HOTEL_TAG_STYLES = ['distance', 'free-bus'] as const;
export type HotelTagStyle = (typeof HOTEL_TAG_STYLES)[number];

export type OfferHotel = { city: string; name: string; tag: string; tagStyle: HotelTagStyle };
export type OfferPackage = {
  style: PackageStyle;
  name: string;
  duration: string;
  prices: { label: string; price: string }[];
  hotels: OfferHotel[];
};
/** 'form' = the section built from the fields below; 'poster' = an uploaded picture (OfferPoster.tsx). */
export const OFFER_MODES = ['form', 'poster'] as const;
export type OfferMode = (typeof OFFER_MODES)[number];
export type OfferPosterContent = {
  image: string;
  width: number;
  height: number;
  title: string;
  subtitle: string;
  text: string;
  highlights: string[];
};
export type OfferContent = {
  mode: OfferMode;
  poster: OfferPosterContent;
  label: string;
  since: string;
  title: string;
  subtitle: string;
  routeText: string;
  routeCode: string;
  airlines: string[];
  trustedText: string;
  groups: { label: string; from: string; to: string }[];
  durationText: string;
  durationTag: string;
  packages: OfferPackage[];
  childTitle: string;
  children: { icon: string; age: string; range: string; price: string; sameAsAdult: boolean }[];
  inclusionsTitle: string;
  inclusions: { icon: string; text: string }[];
  contactName: string;
  contactLabel: string;
  contactPhone: string;
  supportText: string;
  branches: string[];
};

/** The website shows at most this many live offers, newest first. */
export const MAX_LIVE_OFFERS = 8;

/** A row of public.offers as the admin API returns it. */
export type Offer = {
  id: string;
  name: string;
  active: boolean;
  starts_on: string | null;
  ends_on: string | null;
  content: OfferContent;
  updated_at: string;
  updated_by: string | null;
};

/** The phone number to show, or '' when none was entered. */
export const offerPhone = (offer: OfferContent) => (/\d/.test(offer.contactPhone) ? offer.contactPhone.trim() : '');

/** Why this offer cannot be saved, or null when it is fine. */
export function offerProblem(offer: OfferContent): string | null {
  return offer.mode === 'poster' && !offer.poster.image ? 'Upload a poster (or paste a link that starts with https://) first.' : null;
}

/** tel: link for the contact phone: 10-digit numbers are treated as Indian (+91). */
export function telHref(phone: string): string {
  const digits = String(phone || '').replace(/\D/g, '');
  if (!digits) return '#';
  return 'tel:+' + (digits.length === 10 ? '91' + digits : digits);
}

const pkg = (style: PackageStyle, name: string, prices: string[], hotels: OfferHotel[]): OfferPackage => ({
  style,
  name,
  duration: 'Package (15 Days)',
  prices: ['5 Bed', '4 Bed', '3 Bed', '2 Bed'].map((label, i) => ({ label, price: prices[i] })),
  hotels,
});
const makkah = (name: string, tag: string, tagStyle: HotelTagStyle = 'distance'): OfferHotel => ({ city: 'Makkah Hotel', name, tag, tagStyle });
const madina = (name: string, tag: string): OfferHotel => ({ city: 'Madina Hotel', name, tag, tagStyle: 'distance' });

/** The offer that was on the site before the admin editor existed (September Hajj/Umrah). */
export const DEFAULT_OFFER: OfferContent = {
  mode: 'form',
  poster: { image: '', width: 0, height: 0, title: '', subtitle: '', text: '', highlights: [] },
  label: 'Featured Offer',
  since: 'Since 2004 · Last 22 Years Experience',
  title: 'September',
  subtitle: 'Dhamaka Dhamaal Offer',
  routeText: 'Ex Mumbai  |  Direct Flight:',
  routeCode: 'BOM–JED–BOM',
  airlines: ['Air India', 'IndiGo'],
  trustedText: 'Trusted by Thousands',
  groups: [
    { label: 'Group 1', from: '14 Sep', to: '28 Sep' },
    { label: 'Group 2', from: '21 Sep', to: '05 Oct' },
    { label: 'Group 3', from: '28 Sep', to: '12 Oct' },
  ],
  durationText: '15 Days',
  durationTag: 'Direct Flight',
  packages: [
    pkg('saver', 'Super Saver', ['₹76,786/-', '₹81,786/-', '₹88,786/-', '₹1,02,786/-'], [
      makkah('Rawafed Al Asimah or Similar', 'Free Bus Service', 'free-bus'),
      madina('Jood Marjan or Similar', '900 Mtr'),
    ]),
    pkg('budget', 'Budget', ['₹87,786/-', '₹91,786/-', '₹1,03,786/-', '₹1,13,786/-'], [
      makkah('Burj Al Deafah or Similar', '900 Mtr'),
      madina('Najoom Al Madina or Similar', '500 Mtr'),
    ]),
    pkg('silver', 'Silver', ['₹92,786/-', '₹97,786/-', '₹1,04,786/-', '₹1,17,786/-'], [
      makkah('Wahat Al Deafah or Similar', '500 Mtr'),
      madina('Three Point or Similar', '300 Mtr'),
    ]),
    pkg('gold', 'Gold', ['₹1,05,786/-', '₹1,08,786/-', '₹1,16,786/-', '₹1,28,786/-'], [
      makkah('Elaf Diamond / Elaf Golden or Similar', '250 Mtr'),
      madina('Marjan Golden or Similar', '100 Mtr'),
    ]),
  ],
  childTitle: 'Child Policy',
  children: [
    { icon: '👶', age: 'Infant', range: '(0–2 yrs)', price: '₹38,786/-', sameAsAdult: false },
    { icon: '🧒', age: 'Child', range: '(2–5 yrs)', price: '₹65,786/-', sameAsAdult: false },
    { icon: '👦', age: 'Child', range: '(6–11 yrs)', price: '₹71,786/-', sameAsAdult: false },
    { icon: '🛏️', age: 'Child + Bed', range: '', price: 'Same as Adult', sameAsAdult: true },
  ],
  inclusionsTitle: 'Our Complete Hajj Experience — All Under One Roof',
  inclusions: [
    { icon: '🎫', text: 'Ticket' },
    { icon: '📋', text: 'Visa' },
    { icon: '🏨', text: 'Accommodation' },
    { icon: '🚌', text: 'Transport' },
    { icon: '🍽️', text: '3 Time Food' },
    { icon: '👔', text: 'Laundry' },
    { icon: '💧', text: 'Zamzam' },
    { icon: '🎁', text: 'Welcome Kit' },
    { icon: '🕌', text: 'Ziyarats' },
  ],
  contactName: 'Abdul Hadi',
  contactLabel: 'Call for More Info',
  contactPhone: '9324369143',
  supportText: '24×7 Support',
  branches: ['Jogeshwari West Mumbai', 'Goa Sawantwadi', 'Nagpur', 'Muradabad'],
};

// ---------------------------------------------------------------------------
// Cleaning content that comes from the admin page before it is stored
// ---------------------------------------------------------------------------
const str = (v: unknown, max = 200) => String(v ?? '').slice(0, max);
const arr = <T,>(v: unknown, max: number, map: (x: Record<string, unknown>) => T): T[] =>
  (Array.isArray(v) ? v : []).slice(0, max).map(x => map((x && typeof x === 'object' ? x : {}) as Record<string, unknown>));
const strList = (v: unknown, max: number, len: number) =>
  (Array.isArray(v) ? v : []).slice(0, max).map(x => (typeof x === 'string' ? x.slice(0, len) : '')).filter(Boolean);
const oneOf = <T extends string>(v: unknown, allowed: readonly T[], fallback: T): T =>
  (allowed as readonly string[]).includes(v as string) ? (v as T) : fallback;

/** Allowed poster addresses: our own /images/... or any https link (uploads are on Supabase Storage),
 *  plus a Supabase running on this computer during development. */
function posterUrl(v: unknown): string {
  const s = str(v, 1000).trim();
  return /^(\/images\/|https:\/\/|http:\/\/(localhost|127\.0\.0\.1):)[^\s"'<>]+$/.test(s) ? s : '';
}
const pixels = (v: unknown) => Math.max(0, Math.min(20000, Math.round(Number(v) || 0)));

function cleanPoster(input: unknown): OfferPosterContent {
  const p = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>;
  return {
    image: posterUrl(p.image),
    width: pixels(p.width),
    height: pixels(p.height),
    title: str(p.title, 80),
    subtitle: str(p.subtitle, 120),
    text: str(p.text, 600),
    highlights: strList(p.highlights, 8, 80),
  };
}

/** Keeps only known fields, with length limits, so stored offers always have the expected shape. */
export function cleanOfferContent(input: unknown): OfferContent {
  const c = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>;
  return {
    mode: oneOf(c.mode, OFFER_MODES, 'form'), // offers saved before posters existed have no mode
    poster: cleanPoster(c.poster),
    label: str(c.label, 60),
    since: str(c.since, 120),
    title: str(c.title, 60),
    subtitle: str(c.subtitle, 120),
    routeText: str(c.routeText, 120),
    routeCode: str(c.routeCode, 60),
    airlines: strList(c.airlines, 8, 60),
    trustedText: str(c.trustedText, 60),
    groups: arr(c.groups, 8, g => ({ label: str(g.label, 40), from: str(g.from, 30), to: str(g.to, 30) })),
    durationText: str(c.durationText, 40),
    durationTag: str(c.durationTag, 40),
    packages: arr(c.packages, 6, p => ({
      style: oneOf(p.style, PACKAGE_STYLES, 'saver'),
      name: str(p.name, 60),
      duration: str(p.duration, 60),
      prices: arr(p.prices, 8, r => ({ label: str(r.label, 40), price: str(r.price, 40) })),
      hotels: arr(p.hotels, 4, h => ({
        city: str(h.city, 60),
        name: str(h.name, 120),
        tag: str(h.tag, 40),
        tagStyle: oneOf(h.tagStyle, HOTEL_TAG_STYLES, 'distance'),
      })),
    })),
    childTitle: str(c.childTitle, 80),
    children: arr(c.children, 8, k => ({
      icon: str(k.icon, 8),
      age: str(k.age, 40),
      range: str(k.range, 40),
      price: str(k.price, 40),
      sameAsAdult: !!k.sameAsAdult,
    })),
    inclusionsTitle: str(c.inclusionsTitle, 120),
    inclusions: arr(c.inclusions, 16, i => ({ icon: str(i.icon, 8), text: str(i.text, 40) })),
    contactName: str(c.contactName, 60),
    contactLabel: str(c.contactLabel, 60),
    contactPhone: str(c.contactPhone, 20),
    supportText: str(c.supportText, 40),
    branches: strList(c.branches, 12, 60),
  };
}
