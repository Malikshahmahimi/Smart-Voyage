import { formatINR } from '@/lib/destinations';
import { dealPath, type Deal } from '@/lib/deals';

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
          {deals.map(d => (
            <div className="p-deal-card p-reveal" key={d.id}>
              <a href={dealPath('business', d.slug)} className="p-deal-image" style={{ display: 'block' }} aria-label={`${d.city} deal`}>
                <img src={d.image_url} alt={d.city} loading="lazy" />
              </a>
              <div className="p-deal-info">
                <div className="p-deal-city">{d.city}</div>
                <div className="p-deal-save">{d.tagline || `${d.cabin} Class`}</div>
                <div className="p-deal-price">{formatINR(d.price)}*</div>
                <a href={dealPath('business', d.slug)} className="p-deal-btn">View Deals</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
