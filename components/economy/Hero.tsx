import SocialProof from '@/components/shared/SocialProof';
import { IconArrowRight, IconChat, IconPhone, IconUser } from '@/components/shared/Icons';
export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <img src="/images/opt/hero-bg-full.webp" alt="Aerial view of golden sunset clouds" loading="eager" fetchPriority="high" />
      </div>
      <canvas id="particles-canvas" />
      <div className="container">
        <div className="hero-content">
          <div className="hero-mini-trust">
            <div className="hero-mini-badge">
              <div className="hero-mini-badge-icon"><IconPhone size={13} /></div>
              <span>Call back in 30 min</span>
            </div>
            <div className="hero-mini-badge">
              <div className="hero-mini-badge-icon"><IconChat size={13} /></div>
              <span>24/7 support</span>
            </div>
            <div className="hero-mini-badge">
              <div className="hero-mini-badge-icon"><IconUser size={13} /></div>
              <span>Real agents</span>
            </div>
          </div>
          <h1 className="hero-title">
            Fly More.
            <span className="gold-line">Pay Far Less.</span>
          </h1>
          <p className="hero-description">
            <span className="sv-long">Tell us your route and date — Dubai, Delhi, Kerala, Jeddah or anywhere else — and a real agent calls you back with the lowest fare we can find within 30 minutes.</span>
            <span className="sv-short">Book online. A real agent calls back with the lowest fare in 30 minutes.</span>
          </p>
          <SocialProof />
          <div className="hero-cta-group">
            <a href="/economy/book" className="btn-primary" id="hero-book-btn">Book now</a>
            <a href="#deals" className="btn-secondary" id="hero-deals-btn">See today&apos;s fares <IconArrowRight /></a>
          </div>
          <div className="price-match-badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            <span>No call within 30 minutes? <span className="sv-long">Your flight is free.</span><span className="sv-short">Flight free.</span></span>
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
