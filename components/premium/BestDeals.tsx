import { cardImage } from '@/lib/img';
import { formatINR } from '@/lib/destinations';
import { dealPath, type Deal } from '@/lib/deals';
import { IconPlane } from '@/components/shared/Icons';

// "Best Deals" cards on the Business page. Edited in the admin page (Business Deals tab); each card opens its deal page.
export default function BestDeals({ deals }: { deals: Deal[] }) {
  return (
    <section className="p-deals" id="p-deals">
      <div className="container">
        <div className="p-deals-label p-reveal">
          <span className="line" />
          <span style={{ fontFamily: "'Playfair Display',serif", fontSize: "28px", fontWeight: "600", letterSpacing: "2px", textTransform: "uppercase" }}>
            Best Deals
          </span>
          <span className="line" />
        </div>
        <div className="p-deals-sub p-reveal">Save 25–60%* on Business Class Travel</div>
        <div className="p-deals-grid">
          {deals.map(d => {
            const href = dealPath('business', d.slug);
            const to = d.to_city || d.city;
            return (
              <article className="p-deal-card p-reveal" key={d.id}>
                <a href={href} className="p-deal-image" aria-label={`${d.cabin} Class, ${d.from_city} to ${to}`}>
                  <img src={cardImage(d.image_url)} alt={to} loading="lazy" decoding="async" />
                  <span className="p-deal-shade" aria-hidden="true" />
                  {d.badge && <span className="p-deal-badge">{d.badge}</span>}
                  <span className="p-deal-cabin">{d.cabin} Class · {d.trip}</span>
                </a>
                <div className="p-deal-info">
                  <a href={href} className="p-deal-route" aria-label={`${d.from_city} to ${to}`}>
                    <span className="p-deal-end">
                      <b>{d.from_code}</b>
                      <small>{d.from_city}</small>
                    </span>
                    <span className="p-deal-line" aria-hidden="true"><IconPlane /></span>
                    <span className="p-deal-end p-deal-end-to">
                      <b>{d.to_code}</b>
                      <small>{d.city}</small>
                    </span>
                  </a>
                  <div className="p-deal-foot">
                    <div className="p-deal-fare">
                      <span className="p-deal-from">From</span>
                      <span className="p-deal-price">{formatINR(d.price)}*</span>
                      {d.regular_price > d.price && <s className="p-deal-regular">{formatINR(d.regular_price)}</s>}
                    </div>
                    <a href={href} className="p-deal-btn">View deal</a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
