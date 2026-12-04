import { cardImage } from '@/lib/img';
import { formatINR } from '@/lib/destinations';
import { dealPath, type Deal } from '@/lib/deals';
import { IconPlane } from '@/components/shared/Icons';

// "Today's Best Fares" cards on /economy. Edited in the admin page (Economy Deals tab); each card opens its fare page.
export default function Deals({ deals }: { deals: Deal[] }) {
  return (
    <section className="deals" id="deals">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">Live Flight Deals</div>
          <h2 className="section-title">
            {"Today's "}
            <span className="gold-text">Best Fares</span>
          </h2>
          <p className="section-subtitle">
            Grab these exclusive prices before they're gone. All fares include taxes and are available for immediate booking.
          </p>
        </div>
        <div className="deals-grid">
          {deals.map((d, i) => (
            <a key={d.id} href={dealPath('economy', d.slug)} className="deal-card reveal" style={{ transitionDelay: `${Math.min(i + 1, 6) / 10}s`, display: 'block', color: 'inherit' }}>
              <div className="deal-card-image">
                <img src={cardImage(d.image_url)} alt={d.to_city || d.city} loading="lazy" decoding="async" />
                {d.badge && <span className="deal-badge">{d.badge}</span>}
              </div>
              <div className="deal-card-body">
                <div className="deal-route">
                  <div className="deal-city">
                    <div className="deal-iata">{d.from_code}</div>
                    <div className="deal-city-name">{d.from_city}</div>
                  </div>
                  <div className="deal-flight-icon">
                    <div className="deal-type">{d.trip}</div>
                    <div className="deal-flight-line">
                      <span className="plane"><IconPlane /></span>
                    </div>
                  </div>
                  <div className="deal-city">
                    <div className="deal-iata">{d.to_code}</div>
                    <div className="deal-city-name">{d.city}</div>
                  </div>
                </div>
                <div className="deal-price-row">
                  <div>
                    <div className="deal-price-label">Starting from</div>
                    <div className="deal-price">{formatINR(d.price)}</div>
                  </div>
                  <span className="deal-book-btn">View Deal</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
