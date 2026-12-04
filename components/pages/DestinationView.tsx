import { cardImage } from '@/lib/img';
import ItineraryToggle from './ItineraryToggle';
import { formatINR, largeImage, type Destination } from '@/lib/destinations';
import { bg, Facts, IncludedLists, pad, PageFooter, SubNav, TopBar } from './pageParts';

// Destination detail page body (/destinations/<slug>). Used by the public page and the admin preview,
// so both always look the same. No data loading here — the caller passes the destination.

type D = Pick<Destination, 'slug' | 'city' | 'image_url' | 'badge' | 'price' | 'regular_price' | 'content'>;

const bookHref = (d: D) => `/book?type=package&slug=${encodeURIComponent(d.slug)}`;

export default function DestinationView({ d, related }: { d: D; related: D[] }) {
  const c = d.content;
  const totalNights = c.stays.reduce((n, s) => n + s.nights, 0);
  const hasOverview = !!(c.intro || c.facts.length || c.highlights.length);
  const sections = [
    hasOverview ? ['overview', 'Overview'] : null,
    c.days.length ? ['itinerary', 'Itinerary'] : null,
    c.stays.length ? ['stays', 'Stays'] : null,
    c.inclusions.length || c.exclusions.length ? ['inclusions', 'Inclusions'] : null,
    c.notes.length ? ['notes', 'Good to know'] : null,
  ].filter(Boolean) as [string, string][];

  return (
    <div className="dp">
      <header className="dp-hero" style={{ backgroundImage: bg(largeImage(d.image_url)) }}>
        <div className="dp-hero-shade" />
        <TopBar homeHref="/" backHref="/#p-destinations" backLabel="All destinations" bookHref={bookHref(d)} />
        <div className="dp-hero-content">
          {c.places && <div className="dp-eyebrow">{c.places}</div>}
          <h1 className="dp-title">{c.title || d.city || 'Package name'}</h1>
          <div className="dp-hero-meta">
            {c.duration && <span className="dp-chip">{c.duration}</span>}
            {d.city && <span className="dp-chip">{d.city}</span>}
            {d.badge && <span className="dp-chip dp-chip-gold">{d.badge}</span>}
          </div>
          <div className="dp-hero-price">
            <span className="dp-from">From</span>
            <span className="dp-price">{formatINR(d.price)}</span>
            <span className="dp-per">per person</span>
            {d.regular_price > d.price && <s className="dp-regular">{formatINR(d.regular_price)}</s>}
          </div>
          <div className="dp-hero-actions">
            <a href={bookHref(d)} className="dp-btn dp-btn-gold">Book now</a>
            {c.days.length > 0 && <a href="#itinerary" className="dp-btn dp-btn-ghost">See the itinerary</a>}
          </div>
        </div>
      </header>

      <SubNav sections={sections} />

      <main className="dp-wrap dp-layout">
        <div className="dp-main">
          {hasOverview && (
            <section id="overview" className="dp-section">
              <h2 className="dp-h2">Package overview</h2>
              {c.intro && <p className="dp-intro">{c.intro}</p>}
              {c.facts.length > 0 && <Facts items={c.duration ? [{ label: 'Duration', value: c.duration }, ...c.facts] : c.facts} />}
              {c.highlights.length > 0 && (
                <>
                  <h3 className="dp-h3">Highlights</h3>
                  <ul className="dp-highlights">{c.highlights.map((h, i) => <li key={i}>{h}</li>)}</ul>
                </>
              )}
            </section>
          )}

          {c.days.length > 0 && (
            <section id="itinerary" className="dp-section">
              <h2 className="dp-h2">Day-by-day itinerary</h2>
              <ol className="dp-days">
                {c.days.map((day, i) => (
                  <li key={i} className="dp-day">
                    <div className="dp-day-num"><span>Day</span><strong>{pad(i + 1)}</strong></div>
                    <div className="dp-day-body">
                      <div className="dp-day-head">
                        <h3>{day.title}</h3>
                        <span className="dp-day-stay">{day.overnight ? `Overnight: ${day.overnight}` : i === c.days.length - 1 ? 'Departure' : ''}</span>
                      </div>
                      {day.items.length > 0 && <ul>{day.items.map((it, j) => <li key={j}>{it}</li>)}</ul>}
                      {day.note && <p className="dp-day-note"><strong>Note:</strong> {day.note}</p>}
                    </div>
                  </li>
                ))}
              </ol>
              <ItineraryToggle />
            </section>
          )}

          {c.stays.length > 0 && (
            <section id="stays" className="dp-section">
              <h2 className="dp-h2">Hotel stay summary</h2>
              <table className="dp-table">
                <thead><tr><th>Stay</th><th>Nights</th></tr></thead>
                <tbody>{c.stays.map((s, i) => <tr key={i}><td>{s.place}</td><td>{s.nights}</td></tr>)}</tbody>
                <tfoot><tr><td>Total</td><td>{totalNights} {totalNights === 1 ? 'Night' : 'Nights'}</td></tr></tfoot>
              </table>
            </section>
          )}

          {(c.inclusions.length > 0 || c.exclusions.length > 0) && (
            <section id="inclusions" className="dp-section">
              <h2 className="dp-h2">Inclusions &amp; exclusions</h2>
              <IncludedLists yes={c.inclusions} no={c.exclusions} />
            </section>
          )}

          {c.notes.length > 0 && (
            <section id="notes" className="dp-section">
              <h2 className="dp-h2">Good to know</h2>
              <ul className="dp-notes">{c.notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
            </section>
          )}
        </div>

        <aside className="dp-aside">
          <div className="dp-card">
            {d.badge && <div className="dp-card-badge">{d.badge}</div>}
            <div className="dp-card-label">Package price from</div>
            <div className="dp-card-price">{formatINR(d.price)}<sup>*</sup></div>
            {d.regular_price > d.price && (
              <div className="dp-card-regular">Regular <s>{formatINR(d.regular_price)}</s> · you save {formatINR(d.regular_price - d.price)}</div>
            )}
            <ul className="dp-card-list">
              {c.duration && <li>{c.duration}</li>}
              {c.places && <li>{c.places}</li>}
              <li>Per person on twin sharing</li>
            </ul>
            <a href={bookHref(d)} className="dp-btn dp-btn-dark dp-btn-full">Book now</a>
            <div className="dp-card-promise">No call within 30 minutes? Your flight is free.</div>
            <p className="dp-card-fine">*Indicative price per person. Final price depends on travel dates, hotel availability and flight fares at the time of booking.</p>
          </div>
        </aside>
      </main>

      {related.length > 0 && (
        <section className="dp-related">
          <div className="dp-wrap">
            <h2 className="dp-h2">You may also like</h2>
            <div className="dp-related-grid">
              {related.map(r => (
                <a key={r.slug} href={`/destinations/${r.slug}`} className="dp-related-card">
                  <div className="dp-related-img" style={{ backgroundImage: bg(cardImage(r.image_url)) }}>
                    {r.badge && <span className="dp-related-badge">{r.badge}</span>}
                  </div>
                  <div className="dp-related-info">
                    <div className="dp-related-title">{r.content.title || r.city}</div>
                    <div className="dp-related-meta">{r.content.duration || r.city}</div>
                    <div className="dp-related-price">From {formatINR(r.price)}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <PageFooter links={[['/', 'Home'], ['/#p-destinations', 'Destinations']]} />

      <div className="dp-mobile-bar">
        <div>
          <div className="dp-mobile-from">From</div>
          <div className="dp-mobile-price">{formatINR(d.price)}<span> /person</span></div>
        </div>
        <a href={bookHref(d)} className="dp-btn dp-btn-gold">Book now</a>
      </div>
    </div>
  );
}
