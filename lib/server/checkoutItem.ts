import { cardImage } from '@/lib/img';
import type { CheckoutItem } from '@/components/checkout/Checkout';
import { dealPath } from '@/lib/deals';
import { getDeal } from '@/lib/server/deals';
import { getDestination } from '@/lib/server/destinations';

// Works out what is being booked from the checkout link:
//   ?type=deal&slug=mumbai-dubai&fare=Saver      (a deal page)
//   ?type=package&slug=paris                      (a destination package)
//   ?from=…&to=…&depart=…&return=…&cabin=…&adults=… (the search form, or "Book now" with nothing chosen yet)

type Params = Record<string, string | string[] | undefined>;
const p = (sp: Params, k: string, max = 80) => String((Array.isArray(sp[k]) ? sp[k]![0] : sp[k]) || '').slice(0, max);
const count = (sp: Params, k: string, def: number) => Math.max(0, Math.min(9, parseInt(p(sp, k), 10) || def));

export async function buildCheckoutItem(kind: 'business' | 'economy', sp: Params): Promise<CheckoutItem> {
  const home = kind === 'economy' ? '/economy' : '/';
  const base = {
    kind,
    homeHref: home,
    backHref: home,
    adults: Math.max(1, count(sp, 'adults', 1)),
    children: count(sp, 'children', 0),
    infants: count(sp, 'infants', 0),
    depart: p(sp, 'depart', 30),
    ret: p(sp, 'return', 30),
  };
  const type = p(sp, 'type', 20);

  if (type === 'deal') {
    const slug = p(sp, 'slug');
    const d = (await getDeal('economy', slug)) || (await getDeal('business', slug));
    if (d) {
      return {
        ...base,
        kind: d.kind === 'economy' ? 'economy' : 'business',
        type: 'deal',
        title: d.content.title || `${d.from_city} to ${d.to_city}`,
        subtitle: `${d.cabin} Class · ${d.trip}`,
        image: cardImage(d.image_url),
        price: d.price,
        priceNote: d.trip.toLowerCase(),
        fares: d.content.fares,
        fare: p(sp, 'fare', 60) || d.content.fares[0]?.name,
        from: `${d.from_city} (${d.from_code})`,
        to: `${d.to_city} (${d.to_code})`,
        trip: d.trip === 'Return' ? 'Round Trip' : 'One Way',
        cabin: d.cabin,
        backHref: dealPath(d.kind, d.slug),
      };
    }
  }

  if (type === 'package') {
    const d = await getDestination(p(sp, 'slug'));
    if (d) {
      return {
        ...base,
        type: 'package',
        title: d.content.title || d.city,
        subtitle: [d.content.duration, d.content.places].filter(Boolean).join(' · '),
        image: cardImage(d.image_url),
        price: d.price,
        priceNote: 'twin sharing',
        to: d.city,
        backHref: `/destinations/${d.slug}`,
      };
    }
  }

  return {
    ...base,
    type: 'flight',
    title: 'Your flight',
    from: p(sp, 'from'),
    to: p(sp, 'to'),
    trip: p(sp, 'trip', 20) || 'Round Trip',
    cabin: p(sp, 'cabin', 30) || (kind === 'economy' ? 'Economy' : 'Business'),
  };
}
