export default function Benefits() {
  return (
    <section className="p-benefits" id="p-benefits">
      <div className="container">
        <h2 className="p-section-title p-reveal">Premium Benefits</h2>
        <p className="p-section-sub p-reveal">Every booking comes with privileges that redefine air travel.</p>
        <div className="p-benefits-grid">
          <div className="p-benefit-card p-reveal">
            <span className="p-benefit-icon">🚘</span>
            <h3>Complimentary Luxury Sedan</h3>
            <p>Airport pickup & drop in a premium sedan — included with every booking.</p>
          </div>
          <div className="p-benefit-card p-reveal">
            <span className="p-benefit-icon">💎</span>
            <h3>Up to 25% Off Market Price</h3>
            <p>Exclusive negotiated rates that you won't find on any public platform.</p>
          </div>
          <div className="p-benefit-card p-reveal">
            <span className="p-benefit-icon">👤</span>
            <h3>Personalized Booking Support</h3>
            <p>A dedicated travel concierge to handle every detail of your journey.</p>
          </div>
          <div className="p-benefit-card p-reveal">
            <span className="p-benefit-icon">✨</span>
            <h3>First Class Upgrade</h3>
            <p>Lucky customers receive a complimentary upgrade to First Class.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
