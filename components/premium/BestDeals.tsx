export default function BestDeals() {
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
          <div className="p-deal-card p-reveal">
            <div className="p-deal-image">
              <img src="/images/singapore.png" alt="Singapore" loading="lazy" />
            </div>
            <div className="p-deal-info">
              <div className="p-deal-city">Singapore</div>
              <div className="p-deal-save">Save 25–60%* on Business Class</div>
              <div className="p-deal-price">₹42,999*</div>
              <a href="https://wa.me/917738836277" target="_blank" className="p-deal-btn">View Deals</a>
            </div>
          </div>
          <div className="p-deal-card p-reveal">
            <div className="p-deal-image">
              <img src="/images/london.png" alt="London" loading="lazy" />
            </div>
            <div className="p-deal-info">
              <div className="p-deal-city">London</div>
              <div className="p-deal-save">Save 25–60%* on Business Class</div>
              <div className="p-deal-price">₹89,999*</div>
              <a href="https://wa.me/917738836277" target="_blank" className="p-deal-btn">View Deals</a>
            </div>
          </div>
          <div className="p-deal-card p-reveal">
            <div className="p-deal-image">
              <img src="/images/usa.png" alt="New York" loading="lazy" />
            </div>
            <div className="p-deal-info">
              <div className="p-deal-city">New York</div>
              <div className="p-deal-save">Save 25–60%* on First Class</div>
              <div className="p-deal-price">₹1,49,999*</div>
              <a href="https://wa.me/917738836277" target="_blank" className="p-deal-btn">View Deals</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
