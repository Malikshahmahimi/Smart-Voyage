import { IconCheck, IconClose, IconShield } from '@/components/shared/Icons';
export default function MobileBooking() {
  return (
    <section className="p-mobile-booking" id="p-mobile-booking">
      <div className="container">
        <div className="p-mb-header">
          <h2 className="p-mb-title">
            {"Get your "}
            <span>Business Class fare</span>
          </h2>
          <p className="p-mb-sub">Choose your route and book in minutes.</p>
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
            <button className="pax-close" id="pmb-pax-close" aria-label="Close"><IconClose /></button>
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
                <span className="pax-check"><IconCheck /></span>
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
            {"Book now "}
            <span>›</span>
          </button>
          <div className="p-form-promise">
            <IconShield />
            <span>No call within 30 minutes? <strong>Your flight is free.</strong></span>
          </div>
        </div>
      </div>
    </section>
  );
}
