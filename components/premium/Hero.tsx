export default function Hero() {
  return (
    <section className="p-hero" id="p-hero">
      <div className="p-hero-bg">
        <video autoPlay muted loop playsInline preload="auto" id="hero-video" disableRemotePlayback disablePictureInPicture>
          <source src="/images/video.mp4" type="video/mp4" />
        </video>
        <img src="/images/premium-hero-bg.png" alt="Premium luxury travel" loading="eager" className="p-hero-fallback" />
      </div>
      <div className="p-hero-overlay" />
      <div className="p-hero-topbar">
        <a href="#" className="p-topbar-logo">
          <div className="nav-logo-text">
            SMART
            <span>VOYAGE</span>
          </div>
          <svg className="nav-logo-plane" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5">
            <path d="M22 2L11 13" />
            <path d="M22 2l-7 20-4-9-9-4 20-7z" />
          </svg>
        </a>
        <div className="p-topbar-right">
          <button className="p-topbar-manage-btn" id="open-manage-booking-btn" aria-label="Manage Booking">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
            <span>Manage Booking</span>
          </button>
          <a href="tel:+917738836277" className="p-topbar-phone">
            <span className="p-topbar-phone-label">24/7 DEALS</span>
            <span className="p-topbar-phone-num">IND +91 7738836277</span>
          </a>
          <button className="p-topbar-menu" id="p-hamburger" aria-label="Menu">
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
      <div className="container">
        <div className="p-hero-form">
          <div className="p-form-top-row">
            <div className="p-form-select-wrap">
              <div className="pf-custom-select" id="pf-trip-select">
                <div className="pf-select-trigger">
                  <span id="pf-trip-label">Round-Trip</span>
                  <svg width="10" height="6" viewBox="0 0 10 6">
                    <path d="M0 0l5 6 5-6z" fill="#999" />
                  </svg>
                </div>
                <div className="pf-select-dropdown">
                  <div className="pf-select-option active" data-value="Round-Trip">Round-Trip</div>
                  <div className="pf-select-option" data-value="One-Way">One-Way</div>
                  <div className="pf-select-option" data-value="Multi-City">Multi-City</div>
                </div>
                {" "}
                <input type="hidden" id="pf-trip-type" defaultValue="Round-Trip" />
              </div>
            </div>
            <div className="p-form-select-wrap">
              <div className="pf-custom-select" id="pf-class-select">
                <div className="pf-select-trigger">
                  <span id="pf-class-label">Business · 1 Traveler</span>
                  <svg width="10" height="6" viewBox="0 0 10 6">
                    <path d="M0 0l5 6 5-6z" fill="#999" />
                  </svg>
                </div>
                <input type="hidden" id="pf-class" defaultValue="Business" />
                {" "}
                <input type="hidden" id="pf-travelers-count" defaultValue="1" />
              </div>
            </div>
          </div>
          <div className="pax-backdrop" id="pax-backdrop" />
          {" "}
          <div className="pax-modal" id="pax-modal">
            <button className="pax-close" id="pax-close">✕</button>
            <div className="pax-rows">
              <div className="pax-row">
                <div className="pax-info">
                  <div className="pax-type">Adults</div>
                  <div className="pax-age">12+ years</div>
                </div>
                <div className="pax-counter">
                  <button className="pax-btn" data-type="adults" data-dir="-">−</button>
                  <span className="pax-num" id="count-adults">1</span>
                  <button className="pax-btn" data-type="adults" data-dir="+">+</button>
                </div>
              </div>
              <div className="pax-row">
                <div className="pax-info">
                  <div className="pax-type">Children</div>
                  <div className="pax-age">2–11 years</div>
                </div>
                <div className="pax-counter">
                  <button className="pax-btn" data-type="children" data-dir="-">−</button>
                  <span className="pax-num" id="count-children">0</span>
                  <button className="pax-btn" data-type="children" data-dir="+">+</button>
                </div>
              </div>
              <div className="pax-row">
                <div className="pax-info">
                  <div className="pax-type">Infants</div>
                  <div className="pax-age">0–2 years</div>
                </div>
                <div className="pax-counter">
                  <button className="pax-btn" data-type="infants" data-dir="-">−</button>
                  <span className="pax-num" id="count-infants">0</span>
                  <button className="pax-btn" data-type="infants" data-dir="+">+</button>
                </div>
              </div>
            </div>
            <div className="pax-error" id="pax-error" />
            <div className="pax-divider" />
            <div className="pax-classes">
              <div className="pax-class-option" data-class="First">First</div>
              <div className="pax-class-option active" data-class="Business">
                Business
                <span className="pax-check">✓</span>
              </div>
            </div>
            <div className="pax-divider" />
            <button className="pax-apply" id="pax-apply">Apply</button>
          </div>
          <div className="p-form-fields">
            <div className="p-form-group p-form-full">
              <input type="text" placeholder="From city or airport" id="pf-from" autoComplete="off" />
              <span className="p-form-swap" id="swap-cities" title="Swap cities">⇅</span>
              <div className="sv-dropdown" id="dd-from" />
            </div>
            <div className="p-form-group p-form-full">
              <input type="text" placeholder="Going to, airport or city" id="pf-to" autoComplete="off" />
              <div className="sv-dropdown" id="dd-to" />
            </div>
            <div className="p-form-date-row">
              <div className="p-form-group">
                <label>Departure</label>
                <input type="text" id="pf-depart" placeholder="Select date" readOnly />
              </div>
              <div className="p-form-group">
                <label>Return</label>
                <input type="text" id="pf-return" placeholder="Select date" readOnly />
              </div>
            </div>
          </div>
          <button className="p-form-submit" id="search-flight-btn">
            Check Your Price
            <span>›</span>
          </button>
          <div className="p-form-divider">
            <span className="p-form-divider-line" />
            <span className="p-form-divider-text">or</span>
            <span className="p-form-divider-line" />
          </div>
          <div className="pill-phone">
            <div className="pill-avatar">
              <img src="/images/customer.png" alt="Agent" />
            </div>
            <div className="pill-info">
              <a href="tel:+917738836277" className="pill-num">Call us +91 7738836277</a>
              <span className="pill-label">Phone-exclusive savings</span>
            </div>
            <div className="pill-divider" />
            <a href="tel:+917738836277" className="pill-icon" aria-label="Call">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
              </svg>
            </a>
          </div>
        </div>
        <div className="p-hero-right">
          <h1>
            Experience
            <br />
            <span className="highlight">Business Class</span>
          </h1>
          <p className="p-hero-sub">
            <strong>
              {"Save "}
              <span className="glow-text">25–60%</span>
              {" on Business and First class fares."}
            </strong>
            <br />
            {" Access exclusive, unpublished premium flight deals."}
          </p>
          <div className="p-hero-exclusives">
            <div className="p-exclusive-item">
              <span className="p-exclusive-icon">🚘</span>
              <span>
                {"Complimentary "}
                <strong className="glow-text-gold">Luxury Sedan</strong>
                {" airport pickup & drop"}
              </span>
            </div>
            <div className="p-exclusive-item">
              <span className="p-exclusive-icon">✦</span>
              <span>
                {"Exclusive deals on "}
                <strong>Emirates, Singapore Airlines, Lufthansa</strong>
              </span>
            </div>
          </div>
          <div className="p-hero-trustpilot">
            <div className="p-tp-stars">
              <span className="tp-star">★</span>
              <span className="tp-star">★</span>
              <span className="tp-star">★</span>
              <span className="tp-star">★</span>
              <span className="tp-star half">★</span>
            </div>
            <span className="p-tp-count">12,768+ reviews on</span>
            <img src="https://cdn.trustpilot.net/brand-assets/4.3.0/logo-white.svg" alt="Trustpilot" style={{ height: "25px", width: "auto", verticalAlign: "middle" }} />
          </div>
          <div className="p-hero-badges">
            <img src="/images/IATA.png" alt="IATA" />
            <img src="/images/IATAN.png" alt="IATAN" />
            <img src="/images/ARC.png" alt="ARC" />
            <img src="/images/BBB.png" alt="BBB" />
          </div>
        </div>
      </div>
    </section>
  );
}
