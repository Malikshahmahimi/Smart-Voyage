import JsonLd from '@/components/shared/JsonLd';
import { AIRPORTS, cityName, cityPath, cityRoutes, getCities, HUB_PATH, isIndian, ROUTES_CHECKED, type CityKind, type CityPage } from '@/lib/cities';
import { dealPath, type Deal } from '@/lib/deals';
import { formatINR } from '@/lib/destinations';
import { BUSINESS, breadcrumbs } from '@/lib/seo';
import { bg, PageFooter, SubNav, TopBar } from './pageParts';

// Body of a city flight page (/business-class-flights/<slug> and /economy/flights/<slug>). Content: lib/cities.ts.

const home = (kind: CityKind) => (kind === 'economy' ? '/economy' : '/');
const label = (code: string) => `${AIRPORTS[code].city} (${code})`;
const INDIAN = ['BOM', 'DEL', 'BLR', 'HYD', 'MAA', 'CCU', 'COK', 'GOI'];

export const cityHeading = (kind: CityKind, c: CityPage) =>
  `${kind === 'business' ? 'Business Class' : 'Cheap'} flights ${isIndian(c) ? 'from' : 'to'} ${cityName(c)}`;

export default function CityView({ kind, city: c, deals }: { kind: CityKind; city: CityPage; deals: Deal[] }) {
  const name = cityName(c);
  const business = kind === 'business';
  const book = business ? '/book' : '/economy/book';
  const cabin = business ? 'Business' : 'Economy';
  const routes = cityRoutes(c.code, c.routes, kind);
  const slugs = new Map(getCities(kind).map(x => [x.code, x.slug]));
  // Flights into a foreign city start in India; every other row starts in this page's city
  const ends = (to: string) => (!isIndian(c) && INDIAN.includes(to) ? [to, c.code] : [c.code, to]);
  const bookHref = (from: string, to: string) => `${book}?${new URLSearchParams({ from, to, cabin })}`;
  const mainHref = isIndian(c) ? bookHref(label(c.code), '') : bookHref('', label(c.code));
  const others = getCities(kind).filter(x => x.slug !== c.slug);

  return (
    <div className={business ? 'dp dp-city' : 'dp dp-dark dp-city'}>
      <JsonLd
        data={{
          '@graph': [
            breadcrumbs([[business ? 'Business Class' : 'Economy', home(kind)], ['Flights by city', HUB_PATH[kind]], [name, cityPath(kind, c.slug)]]),
            { '@type': 'FAQPage', mainEntity: c.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
          ],
        }}
      />
      <header className="dp-hero" style={{ backgroundImage: bg(c.image) }}>
        <div className="dp-hero-shade" />
        <TopBar homeHref={home(kind)} backHref={HUB_PATH[kind]} backLabel="All cities" bookHref={mainHref} />
        <div className="dp-hero-content">
          <div className="dp-eyebrow">{AIRPORTS[c.code].name} · {c.code}</div>
          <h1 className="dp-title">{cityHeading(kind, c)}</h1>
          <div className="dp-hero-actions">
            <a href={mainHref} className="dp-btn dp-btn-gold">Get my fare</a>
            <a href={`tel:${BUSINESS.phone.replace(/\s/g, '')}`} className="dp-btn dp-btn-ghost">Call {BUSINESS.phone}</a>
          </div>
        </div>
      </header>

      <SubNav sections={[['routes', 'Non-stop routes'], ['choose', 'How to choose'], ['airport', 'Airport tips'], ['faq', 'FAQ']]} />

      <main className="dp-wrap city-main">
        <p className="dp-intro city-intro">{c.intro}</p>

        {deals.length > 0 && (
          <section className="dp-section">
            <h2 className="dp-h2">Current {business ? 'premium' : ''} fares {isIndian(c) ? 'from' : 'to'} {name}</h2>
            <ul className="city-links">
              {deals.map(d => (
                <li key={d.slug}><a href={dealPath(d.kind, d.slug)}>{d.from_city} to {d.to_city || d.city} <span>{d.cabin} from {formatINR(d.price)}</span></a></li>
              ))}
            </ul>
          </section>
        )}

        <section id="routes" className="dp-section">
          <h2 className="dp-h2">Non-stop {business ? 'Business Class ' : ''}routes {isIndian(c) ? 'from' : 'to and from'} {name}</h2>
          <table className="city-table">
            <thead><tr><th scope="col">Route</th><th scope="col">Airlines</th><th scope="col">Flying time</th><th scope="col"><span className="city-sr">Fare</span></th></tr></thead>
            <tbody>
              {routes.map(r => {
                const [from, to] = ends(r.code);
                const slug = slugs.get(r.code);
                const text = `${AIRPORTS[from].city} to ${AIRPORTS[to].city}`;
                return (
                  <tr key={r.code}>
                    <th scope="row">{slug ? <a href={cityPath(kind, slug)}>{text}</a> : text}</th>
                    <td data-label="Airlines">{r.airlines.join(', ')}</td>
                    <td data-label="Flying time">about {r.time}</td>
                    <td><a href={bookHref(label(from), label(to))} className="dp-btn dp-btn-outline" aria-label={`Get a fare for ${text}`}>Get fare</a></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="dp-card-fine">
            {business ? 'Airlines with a Business Class cabin. IndiGo also sells its Stretch business seats on a growing list of routes; ask us about yours. ' : ''}Routes checked {ROUTES_CHECKED}; airlines change schedules{business ? ' and aircraft' : ''}, so we confirm the flight for your date. We also book one-stop flights to other cities.
          </p>
        </section>

        <section id="choose" className="dp-section">
          <h2 className="dp-h2">How to choose your flight</h2>
          <p className="dp-intro">{c.choose}</p>
        </section>

        <section id="airport" className="dp-section">
          <h2 className="dp-h2">{name} airport tips</h2>
          <ul className="dp-notes">{c.airport.map(x => <li key={x}>{x}</li>)}</ul>
        </section>

        <section id="faq" className="dp-section">
          <h2 className="dp-h2">Questions travellers ask</h2>
          <div className="dp-faq">
            {c.faqs.map((f, i) => (
              <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </section>

        <section className="dp-section">
          <h2 className="dp-h2">Book with Smart Voyage</h2>
          <p className="dp-intro">
            Smart Voyage is a travel company in Jogeshwari West, Mumbai. Send your trip, and our team calls you with the live fare. You pay only after you agree to it.
            Call or WhatsApp <a href={`tel:${BUSINESS.phone.replace(/\s/g, '')}`}>{BUSINESS.phone}</a>.
          </p>
          <a href={mainHref} className="dp-btn dp-btn-gold">Get my fare</a>
        </section>

        <nav className="dp-section" aria-label="Other cities">
          <h2 className="dp-h2">Other cities</h2>
          <ul className="city-links">{others.map(o => <li key={o.slug}><a href={cityPath(kind, o.slug)}>{cityHeading(kind, o)}</a></li>)}</ul>
        </nav>
      </main>

      <PageFooter links={[[home(kind), 'Home'], [HUB_PATH[kind], 'Flights by city'], [business ? cityOther('economy', c) : cityOther('business', c), business ? 'Economy fares' : 'Business Class']]} />
    </div>
  );
}

/** The same city in the other cabin when it exists, otherwise that cabin's list of cities. */
function cityOther(kind: CityKind, c: CityPage): string {
  return getCities(kind).some(x => x.slug === c.slug) ? cityPath(kind, c.slug) : HUB_PATH[kind];
}

/** List of all cities (/business-class-flights and /economy/flights). */
export function CityHub({ kind }: { kind: CityKind }) {
  const business = kind === 'business';
  const cities = getCities(kind);
  const groups: [string, CityPage[]][] = [['From India', cities.filter(isIndian)], ['International cities', cities.filter(c => !isIndian(c))]];
  return (
    <div className={business ? 'dp dp-city' : 'dp dp-dark dp-city'}>
      <JsonLd data={breadcrumbs([[business ? 'Business Class' : 'Economy', home(kind)], ['Flights by city', HUB_PATH[kind]]])} />
      <header className="dp-hero" style={{ backgroundImage: bg(`/images/opt/${business ? 'premium-hero-bg' : 'hero-bg'}-full.webp`) }}>
        <div className="dp-hero-shade" />
        <TopBar homeHref={home(kind)} backHref={home(kind)} backLabel="Home" bookHref={business ? '/book' : '/economy/book'} />
        <div className="dp-hero-content">
          <h1 className="dp-title">{business ? 'Business Class flights by city' : 'Cheap flights by city'}</h1>
        </div>
      </header>
      <main className="dp-wrap city-main">
        <p className="dp-intro city-intro">
          {business
            ? 'Pick your city to see which airlines fly Business Class non-stop, how long the flight takes, and what to check before you pay.'
            : 'Pick your city to see which airlines fly non-stop, when fares are lowest, and which airport or terminal to use.'}
        </p>
        {groups.map(([title, list]) => (
          <section className="dp-section" key={title}>
            <h2 className="dp-h2">{title}</h2>
            <ul className="city-links">
              {list.map(c => (
                <li key={c.slug}>
                  <a href={cityPath(kind, c.slug)}>{cityHeading(kind, c)} <span>{cityRoutes(c.code, c.routes, kind).slice(0, 4).map(r => r.city).join(', ')} and more</span></a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
      <PageFooter links={[[home(kind), 'Home'], [HUB_PATH[business ? 'economy' : 'business'], business ? 'Economy flights by city' : 'Business Class by city']]} />
    </div>
  );
}
