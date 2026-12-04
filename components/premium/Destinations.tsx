import { cardImage } from '@/lib/img';
import { formatINR, type Destination, type Region } from '@/lib/destinations';

// "Popular destinations" on the Business page. Regions and cards come from the admin page
// (Supabase: destination_regions / destinations); each card opens /destinations/<slug>.

export default function Destinations({ sections }: { sections: { region: Region; destinations: Destination[] }[] }) {
  return (
    <section className="p-destinations" id="p-destinations">
      <div className="container">
        <div className="p-dest-header">
          <div className="p-dest-header-left">
            <h2 className="p-dest-title">Popular destinations</h2>
            <p className="p-dest-sub">Average prices based on current month statistics</p>
          </div>
        </div>
        <div className="p-dest-tabs">
          {sections.map(({ region }, i) => (
            <button key={region.key} className={i === 0 ? 'p-dest-tab active' : 'p-dest-tab'} data-region={region.key}>{region.label}</button>
          ))}
        </div>
        <div className="p-dest-cards-outer">
          <div className="p-dest-cards" id="dest-cards">
            {sections.map(({ region, destinations }, i) => (
              <div key={region.key} className={i === 0 ? 'p-dest-region' : 'p-dest-region hidden'} data-region={region.key}>
                {destinations.map(d => (
                  <div key={d.slug} className="p-dest-card">
                    <div className="p-dest-img-wrap">
                      <img src={cardImage(d.image_url)} alt={d.city} loading="lazy" decoding="async" />
                      {d.badge ? <span className="p-dest-badge">{d.badge}</span> : null}
                    </div>
                    <div className="p-dest-info">
                      <div className="p-dest-city">{d.city}</div>
                      <div className="p-dest-regular">
                        {d.regular_price > d.price ? (
                          <>
                            {"Regular price "}
                            <s>{formatINR(d.regular_price)}</s>
                          </>
                        ) : (
                          d.content.duration || ' '
                        )}
                      </div>
                      <div className="p-dest-bottom">
                        <div className="p-dest-price">
                          {formatINR(d.price)}
                          <sup>*</sup>
                        </div>
                        <a href={`/destinations/${d.slug}`} className="p-dest-btn">View ›</a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: "36px" }}>
          <a href="#p-deals" className="p-dest-more">More Deals ›</a>
        </div>
      </div>
    </section>
  );
}
