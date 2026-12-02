export default function MobileBooking() {
  return (
    <section className="p-mobile-booking" id="p-mobile-booking">
      <div className="container">
        <div className="p-mb-header">
          <h2 className="p-mb-title">
            {"Book Your "}
            <span>Premium Flight</span>
          </h2>
          <p className="p-mb-sub">Search exclusive business class fares or call us for phone-only savings.</p>
        </div>
        <div className="p-mb-card">
          <div className="p-mb-form-top-row">
            <div className="p-mb-select-wrap">
              <div className="pf-custom-select" id="pmb-trip-select">
                <div className="pf-select-trigger">
                  <span id="pmb-trip-label">Round-Trip</span>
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
                <input type="hidden" id="pmb-trip-type" defaultValue="Round-Trip" />
              </div>
            </div>
            <div className="p-mb-select-wrap">
              <div className="pf-custom-select" id="pmb-class-select">
                <div className="pf-select-trigger">
                  <span id="pmb-class-label">Business · 1 Traveler</span>
                  <svg width="10" height="6" viewBox="0 0 10 6">
                    <path d="M0 0l5 6 5-6z" fill="#999" />
                  </svg>
                </div>
                <input type="hidden" id="pmb-class" defaultValue="Business" />
                {" "}
                <input type="hidden" id="pmb-travelers-count" defaultValue="1" />
              </div>
            </div>
          </div>
          <div className="pax-backdrop" id="pmb-pax-backdrop" />
          {" "}
          <div className="pax-modal" id="pmb-pax-modal">
            <button className="pax-close" id="pmb-pax-close">✕</button>
            <div className="pax-rows">
              <div className="pax-row">
                <div className="pax-info">
                  <div className="pax-type">Adults</div>
                  <div className="pax-age">12+ years</div>
                </div>
                <div className="pax-counter">
                  <button className="pax-btn" data-type="adults" data-dir="-">−</button>
                  <span className="pax-num" id="pmb-count-adults">1</span>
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
                  <span className="pax-num" id="pmb-count-children">0</span>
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
                  <span className="pax-num" id="pmb-count-infants">0</span>
                  <button className="pax-btn" data-type="infants" data-dir="+">+</button>
                </div>
              </div>
            </div>
            <div className="pax-error" id="pmb-pax-error" />
            <div className="pax-divider" />
            <div className="pax-classes">
              <div className="pax-class-option" data-class="First">First</div>
              <div className="pax-class-option active" data-class="Business">
                Business
                <span className="pax-check">✓</span>
              </div>
            </div>
            <div className="pax-divider" />
            <button className="pax-apply" id="pmb-pax-apply">Apply</button>
          </div>
          <div className="p-mb-fields">
            <div className="p-mb-group p-mb-full">
              <input type="text" placeholder="From city or airport" id="pmb-from" autoComplete="off" />
              {" "}
              <span className="p-mb-swap" id="pmb-swap-cities" title="Swap cities">⇅</span>
              {" "}
              <div className="sv-dropdown" id="pmb-dd-from" />
            </div>
            <div className="p-mb-group p-mb-full">
              <input type="text" placeholder="Going to, airport or city" id="pmb-to" autoComplete="off" />
              {" "}
              <div className="sv-dropdown" id="pmb-dd-to" />
            </div>
            <div className="p-mb-date-row">
              <div className="p-mb-group">
                <label>DEPARTURE</label>
                {" "}
                <input type="text" id="pmb-depart" placeholder="Select date" readOnly />
              </div>
              <div className="p-mb-group">
                <label>RETURN</label>
                {" "}
                <input type="text" id="pmb-return" placeholder="Select date" readOnly />
              </div>
            </div>
          </div>
          <button className="p-mb-submit" id="pmb-search-btn">
            {"Check Your Price "}
            <span>›</span>
          </button>
          <div className="p-mb-divider">
            <span className="p-mb-divider-line" />
            {" "}
            <span className="p-mb-divider-text">or</span>
            {" "}
            <span className="p-mb-divider-line" />
          </div>
          <div className="p-mb-pill-phone">
            <div className="p-mb-pill-avatar">
              <img src="/images/customer.png" alt="Agent" />
            </div>
            <div className="p-mb-pill-info">
              <a href="tel:+917738836277" className="p-mb-pill-num">Call us +91 7738836277</a>
              {" "}
              <span className="p-mb-pill-label">Phone-exclusive savings</span>
            </div>
            <div className="p-mb-pill-divider" />
            <a href="tel:+917738836277" className="p-mb-pill-icon" aria-label="Call">
              {" "}
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
              </svg>
              {" "}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
