import { cardImage } from '@/lib/img';
import { formatINR, largeImage } from '@/lib/destinations';
import { dealPath, type Deal } from '@/lib/deals';
import { bg, Facts, IncludedLists, PageFooter, PlaneIcon, SubNav, TopBar } from './pageParts';

// Flight deal detail page body (/economy/deals/<slug> and /deals/<slug>). Used by the public pages and
// the admin preview. Economy pages use the dark gold theme of the Economy site ("dp-dark").

type D = Pick<Deal, 'kind' | 'slug' | 'city' | 'tagline' | 'from_code' | 'from_city' | 'to_code' | 'to_city' | 'trip' | 'cabin' | 'image_url' | 'badge' | 'price' | 'regular_price' | 'content'>;

const routeName = (d: D) => `${d.from_city || d.from_code} to ${d.to_city || d.to_code || d.city}`;
const bookHref = (d: D, fare?: string) =>
  `${d.kind === 'economy' ? '/economy/book' : '/book'}?type=deal&slug=${encodeURIComponent(d.slug)}${fare ? `&fare=${encodeURIComponent(fare)}` : ''}`;

export default function DealView({ d, related }: { d: D; related: D[] }) {
  const c = d.content;
  const economy = d.kind === 'economy';
  const home = economy ? '/economy' : '/';
  const listHref = economy ? '/economy#deals' : '/#p-deals';
  const saving = d.regular_price > d.price ? d.regular_price - d.price : 0;
  const hasOverview = !!(c.intro || c.facts.length);
  const sections = [
    hasOverview ? ['overview', 'Overview'] : null,
    c.fares.length ? ['fares', 'Fares'] : null,
    c.airlines.length || c.highlights.length ? ['destination', d.to_city || d.city] : null,
    c.inclusions.length || c.exclusions.length ? ['included', 'What’s included'] : null,
    c.notes.length || c.faqs.length ? ['faq', 'FAQ'] : null,
  ].filter(Boolean) as [string, string][];

  return (
    <div className={economy ? 'dp dp-dark dp-deal' : 'dp dp-deal'}>
      <header className="dp-hero" style={{ backgroundImage: bg(largeImage(d.image_url)) }}>
        <div className="dp-hero-shade" />
        <TopBar homeHref={home} backHref={listHref} backLabel="All deals" bookHref={bookHref(d)} />
        <div className="dp-hero-content">
          <div className="dp-eyebrow">{d.cabin} Class · {d.trip}</div>
          <div className="dp-route" aria-label={routeName(d)}>
            <div className="dp-route-end">
              <strong>{d.from_code || '—'}</strong>
              <span>{d.from_city}</span>
            </div>
            <div className="dp-route-line" aria-hidden="true">
              <span className="dp-route-plane"><PlaneIcon size={20} /></span>
            </div>
            <div className="dp-route-end">
              <strong>{d.to_code || '—'}</strong>
              <span>{d.to_city || d.city}</span>
            </div>
          </div>
          <h1 className="dp-title dp-title-sm">{c.title || routeName(d)}</h1>
          <div className="dp-hero-meta">
            {d.badge && <span className="dp-chip dp-chip-gold">{d.badge}</span>}
            {d.tagline && <span className="dp-chip">{d.tagline}</span>}
            {c.airlines.length > 0 && <span className="dp-chip">{c.airlines.length} airline{c.airlines.length > 1 ? 's' : ''}</span>}
          </div>
          <div className="dp-hero-price">
            <span className="dp-from">Starting from</span>
            <span className="dp-price">{formatINR(d.price)}</span>
            <span className="dp-per">per person · {d.trip.toLowerCase()}</span>
            {saving > 0 && <s className="dp-regular">{formatINR(d.regular_price)}</s>}
          </div>
          <div className="dp-hero-actions">
            <a href={bookHref(d)} className="dp-btn dp-btn-gold">Book now</a>
            {c.fares.length > 0 && <a href="#fares" className="dp-btn dp-btn-ghost">Compare fares</a>}
          </div>
        </div>
      </header>

      <SubNav sections={sections} />

      <main className="dp-wrap dp-layout">
        <div className="dp-main">
          {hasOverview && (
            <section id="overview" className="dp-section">
              <h2 className="dp-h2">Fare overview</h2>
              {c.intro && <p className="dp-intro">{c.intro}</p>}
              {c.facts.length > 0 && <Facts items={c.facts} />}
            </section>
          )}

          {c.fares.length > 0 && (
            <section id="fares" className="dp-section">
              <h2 className="dp-h2">Choose your fare</h2>
              <div className="dp-fares">
                {c.fares.map((f, i) => (
                  <div key={i} className={i === 0 ? 'dp-fare dp-fare-best' : 'dp-fare'}>
                    {i === 0 && <span className="dp-fare-tag">Lowest</span>}
                    <div className="dp-fare-name">{f.name}</div>
                    <div className="dp-fare-price">{formatINR(f.price)}</div>
                    <p className="dp-fare-detail">{f.detail}</p>
                    <a href={bookHref(d, f.name)} className={i === 0 ? 'dp-btn dp-btn-gold dp-btn-full' : 'dp-btn dp-btn-outline dp-btn-full'}>Book this fare</a>
                  </div>
                ))}
              </div>
              <p className="dp-card-fine">Fares are per person and include taxes. They change with demand — we confirm the final price on your call before you pay.</p>
            </section>
          )}

          {(c.airlines.length > 0 || c.highlights.length > 0) && (
            <section id="destination" className="dp-section">
              {c.airlines.length > 0 && (
                <>
                  <h2 className="dp-h2">Airlines on this route</h2>
                  <ul className="dp-airlines">{c.airlines.map((a, i) => <li key={i}><PlaneIcon size={14} /> {a}</li>)}</ul>
                </>
              )}
              {c.highlights.length > 0 && (
                <>
                  <h3 className="dp-h3">Top things to do in {d.to_city || d.city}</h3>
                  <ul className="dp-highlights">{c.highlights.map((h, i) => <li key={i}>{h}</li>)}</ul>
                </>
              )}
            </section>
          )}

          {(c.inclusions.length > 0 || c.exclusions.length > 0) && (
            <section id="included" className="dp-section">
              <h2 className="dp-h2">What&apos;s included</h2>
              <IncludedLists yes={c.inclusions} no={c.exclusions} yesTitle="Your fare includes" />
            </section>
          )}

          {(c.notes.length > 0 || c.faqs.length > 0) && (
            <section id="faq" className="dp-section">
              {c.faqs.length > 0 && (
                <>
                  <h2 className="dp-h2">Questions travellers ask</h2>
                  <div className="dp-faq">
                    {c.faqs.map((f, i) => (
                      <details key={i} open={i === 0}>
                        <summary>{f.q}</summary>
                        <p>{f.a}</p>
                      </details>
                    ))}
                  </div>
                </>
              )}
              {c.notes.length > 0 && (
                <>
                  <h3 className="dp-h3">Good to know</h3>
                  <ul className="dp-notes">{c.notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
                </>
              )}
            </section>
          )}
        </div>

        <aside className="dp-aside">
          <div className="dp-card">
            {d.badge && <div className="dp-card-badge">{d.badge}</div>}
            <div className="dp-card-label">{d.cabin} Class from</div>
            <div className="dp-card-price">{formatINR(d.price)}<sup>*</sup></div>
            {saving > 0 && <div className="dp-card-regular">Usual fare <s>{formatINR(d.regular_price)}</s> · you save {formatINR(saving)}</div>}
            <ul className="dp-card-list">
              <li>{d.from_city || d.from_code} → {d.to_city || d.to_code || d.city}</li>
              <li>{d.trip}, per person</li>
              <li>All taxes included</li>
            </ul>
            <a href={bookHref(d)} className="dp-btn dp-btn-dark dp-btn-full">Book now</a>
            <div className="dp-card-promise">No call within 30 minutes? Your flight is free.</div>
            <p className="dp-card-fine">*Lowest fare we found. The final fare depends on your dates and seat availability when you book.</p>
          </div>
        </aside>
      </main>

      {related.length > 0 && (
        <section className="dp-related">
          <div className="dp-wrap">
            <h2 className="dp-h2">More deals</h2>
            <div className="dp-related-grid">
              {related.map(r => (
                <a key={r.slug} href={dealPath(r.kind, r.slug)} className="dp-related-card">
                  <div className="dp-related-img" style={{ backgroundImage: bg(cardImage(r.image_url)) }}>
                    {r.badge && <span className="dp-related-badge">{r.badge}</span>}
                  </div>
                  <div className="dp-related-info">
                    <div className="dp-related-title">{r.from_code} → {r.to_code} · {r.city}</div>
                    <div className="dp-related-meta">{r.cabin} Class · {r.trip}</div>
                    <div className="dp-related-price">From {formatINR(r.price)}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <PageFooter links={[[home, 'Home'], [listHref, 'All deals']]} />

      <div className="dp-mobile-bar">
        <div>
          <div className="dp-mobile-from">From</div>
          <div className="dp-mobile-price">{formatINR(d.price)}<span> /{d.trip === 'Return' ? 'return' : 'one way'}</span></div>
        </div>
        <a href={bookHref(d)} className="dp-btn dp-btn-gold">Book now</a>
      </div>
    </div>
  );
}
