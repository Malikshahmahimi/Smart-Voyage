export default function WhyUs() {
  return (
    <section className="why-us" id="why-us">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">Why Smart Voyage</div>
          <h2 className="section-title">
            Unmatched Prices.
            <br />
            <span className="gold-text">Unmatched Service.</span>
          </h2>
          <p className="section-subtitle">
            We don't just promise the lowest prices — we guarantee them. Here's why thousands of travellers choose us.
          </p>
        </div>
        <div className="features-grid">
          <div className="feature-card reveal" style={{ transitionDelay: "0.1s" }}>
            <div className="feature-icon">💰</div>
            <h3>Best Price Guarantee</h3>
            <p>
              We offer the lowest prices on flights and hotels — guaranteed. No platform can compete with our rates, ensuring you never miss the best deal.
            </p>
          </div>
          <div className="feature-card reveal" style={{ transitionDelay: "0.2s" }}>
            <div className="feature-icon">🕐</div>
            <h3>24/7 Customer Support</h3>
            <p>
              Our dedicated support team is always ready to assist with any inquiries or issues, providing help around the clock for a stress-free experience.
            </p>
          </div>
          <div className="feature-card reveal" style={{ transitionDelay: "0.3s" }}>
            <div className="feature-icon">⚡</div>
            <h3>Instant Confirmations</h3>
            <p>
              Get your booking confirmed instantly. Our streamlined process ensures you can secure flights and accommodations in just a few clicks.
            </p>
          </div>
          <div className="feature-card reveal" style={{ transitionDelay: "0.4s" }}>
            <div className="feature-icon">🌍</div>
            <h3>All Routes Covered</h3>
            <p>
              From domestic to international destinations, we cover 50+ routes across the globe. Wherever you want to fly, we've got you covered.
            </p>
          </div>
          <div className="feature-card reveal" style={{ transitionDelay: "0.5s" }}>
            <div className="feature-icon">🏨</div>
            <h3>Hotel Deals Too</h3>
            <p>
              Not just flights — we offer unbeatable hotel rates at top destinations. Bundle your trip for even bigger savings on your entire journey.
            </p>
          </div>
          <div className="feature-card reveal" style={{ transitionDelay: "0.6s" }}>
            <div className="feature-icon">🗺️</div>
            <h3>Custom Trip Planning</h3>
            <p>
              Need a customized itinerary? Our travel experts can plan your entire trip, from flights and hotels to activities and transfers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
