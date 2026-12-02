export default function StatsBar() {
  return (
    <section className="stats-bar reveal" id="stats">
      <div className="container">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number" data-count="5000" data-suffix="M+" data-format="abbr">5M+</div>
            <div className="stat-label">Happy Travellers</div>
          </div>
          <div className="stat-item">
            <div className="stat-number" data-count="250" data-suffix="+">2500+</div>
            <div className="stat-label">Routes Covered</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Customer Support</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">#1</div>
            <div className="stat-label">Unmatched Prices</div>
          </div>
        </div>
      </div>
    </section>
  );
}
