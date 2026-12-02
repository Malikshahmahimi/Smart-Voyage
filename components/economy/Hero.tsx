export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <img src="/images/hero-bg.png" alt="Aerial view of golden sunset clouds" loading="eager" />
      </div>
      <canvas id="particles-canvas" />
      <div className="container">
        <div className="hero-content">
          <div className="hero-mini-trust">
            <div className="hero-mini-badge">
              <div className="hero-mini-badge-icon">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--bg-primary)" strokeWidth="2.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </div>
              <span>IATA Certified</span>
            </div>
            <div className="hero-mini-badge">
              <div className="hero-mini-badge-icon">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="var(--bg-primary)" stroke="none">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <span>4.9 Google Rating</span>
            </div>
            <div className="hero-mini-badge">
              <div className="hero-mini-badge-icon">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--bg-primary)" strokeWidth="2.5">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0110 0v4" />
                </svg>
              </div>
              <span>SSL Secured</span>
            </div>
          </div>
          <h1 className="hero-title">
            Fly Further.
            <span className="gold-line">Pay Far Less.</span>
          </h1>
          <p className="hero-description">
            India's most affordable flight booking service. We guarantee prices no competitor can match — on every route, every airline, every day. Your dream trip starts here.
          </p>
          <div className="hero-cta-group">
            <a href="#contact" className="btn-primary" id="hero-book-btn">✈ Book Now</a>
            <a href="#deals" className="btn-secondary" id="hero-deals-btn">View Live Deals →</a>
          </div>
          <div className="price-match-badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            <span>Price Match Guarantee — Lowest fares, always.</span>
          </div>
          <div className="hero-ticker">
            <div className="ticker-wrapper">
              <div className="ticker-track" id="ticker-track">
                <div className="ticker-item">
                  <span className="route">Mumbai → Dubai</span>
                  <span className="price">₹9,999</span>
                  <span className="separator">•</span>
                </div>
                <div className="ticker-item">
                  <span className="route">Mumbai → Delhi</span>
                  <span className="price">₹4,999</span>
                  <span className="separator">•</span>
                </div>
                <div className="ticker-item">
                  <span className="route">Mumbai → Kerala</span>
                  <span className="price">₹3,999</span>
                  <span className="separator">•</span>
                </div>
                <div className="ticker-item">
                  <span className="route">Mumbai → Srinagar</span>
                  <span className="price">₹5,499</span>
                  <span className="separator">•</span>
                </div>
                <div className="ticker-item">
                  <span className="route">Mumbai → Jaipur</span>
                  <span className="price">₹4,499</span>
                  <span className="separator">•</span>
                </div>
                <div className="ticker-item">
                  <span className="route">Mumbai → Muscat</span>
                  <span className="price">₹9,999</span>
                  <span className="separator">•</span>
                </div>
                <div className="ticker-item">
                  <span className="route">Mumbai → Dubai</span>
                  <span className="price">₹9,999</span>
                  <span className="separator">•</span>
                </div>
                <div className="ticker-item">
                  <span className="route">Mumbai → Delhi</span>
                  <span className="price">₹4,999</span>
                  <span className="separator">•</span>
                </div>
                <div className="ticker-item">
                  <span className="route">Mumbai → Kerala</span>
                  <span className="price">₹3,999</span>
                  <span className="separator">•</span>
                </div>
                <div className="ticker-item">
                  <span className="route">Mumbai → Srinagar</span>
                  <span className="price">₹5,499</span>
                  <span className="separator">•</span>
                </div>
                <div className="ticker-item">
                  <span className="route">Mumbai → Jaipur</span>
                  <span className="price">₹4,499</span>
                  <span className="separator">•</span>
                </div>
                <div className="ticker-item">
                  <span className="route">Mumbai → Muscat</span>
                  <span className="price">₹9,999</span>
                  <span className="separator">•</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
