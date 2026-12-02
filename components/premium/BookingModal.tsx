export default function BookingModal() {
  return (
    <>
      <div className="sv-modal-backdrop" id="booking-modal-backdrop" />
      <div className="sv-booking-modal" id="booking-funnel-modal" role="dialog" aria-modal="true" aria-labelledby="modal-step-heading">
        <button className="sv-modal-close" id="booking-modal-close" aria-label="Close modal">✕</button>
        <div className="sv-wizard-header">
          <div className="sv-wizard-steps">
            <div className="sv-step-item active" data-step="1">
              <div className="sv-step-num">1</div>
              <div className="sv-step-label">Select Tier</div>
            </div>
            <div className="sv-step-line" />
            <div className="sv-step-item" data-step="2">
              <div className="sv-step-num">2</div>
              <div className="sv-step-label">Travelers</div>
            </div>
            <div className="sv-step-line" />
            <div className="sv-step-item" data-step="3">
              <div className="sv-step-num">3</div>
              <div className="sv-step-label">Luxury Sedan</div>
            </div>
            <div className="sv-step-line" />
            <div className="sv-step-item" data-step="4">
              <div className="sv-step-num">4</div>
              <div className="sv-step-label">Confirmation</div>
            </div>
          </div>
        </div>
        <div className="sv-selected-flight-ribbon" id="modal-flight-ribbon" />
        <div className="sv-wizard-content active" id="wizard-step-1">
          <h3 className="sv-step-title" id="modal-step-heading">Choose Your Cabin Fare Tier</h3>
          <p className="sv-step-desc">Select the fare conditions and privileges tailored for your journey.</p>
          <div className="sv-tier-cards-grid">
            <div className="sv-tier-card selected" id="tier-saver-card" data-tier="Saver">
              <div className="sv-tier-badge">POPULAR VALUE</div>
              <h4 className="sv-tier-name">Business Saver</h4>
              <div className="sv-tier-price" id="tier-saver-price">₹1,38,000</div>
              <div className="sv-tier-price-sub">per traveler · all taxes & fees included</div>
              <ul className="sv-tier-perks">
                <li>
                  <span className="sv-check">✓</span>
                  180° Fully Lie-Flat Bed with Luxury Bedding
                </li>
                <li>
                  <span className="sv-check">✓</span>
                  <strong>Complimentary Luxury Sedan Pickup</strong>
                </li>
                <li>
                  <span className="sv-check">✓</span>
                  International Business Class Lounge Access
                </li>
                <li>
                  <span className="sv-check">✓</span>
                  40kg Checked Luggage + 2 Cabin Bags
                </li>
                <li>
                  <span className="sv-check">✓</span>
                  Standard Date Change (Fare diff applies)
                </li>
              </ul>
              <button type="button" className="sv-btn-tier-select active" data-tier="Saver">Selected</button>
            </div>
            <div className="sv-tier-card" id="tier-flex-card" data-tier="Flex">
              <div className="sv-tier-badge sv-badge-gold">✦ VIP MAXIMUM FLEXIBILITY</div>
              <h4 className="sv-tier-name">Business Flex</h4>
              <div className="sv-tier-price" id="tier-flex-price">₹1,52,000</div>
              <div className="sv-tier-price-sub">per traveler · all taxes & fees included</div>
              <ul className="sv-tier-perks">
                <li>
                  <span className="sv-check">✓</span>
                  <strong>100% Fully Refundable / Free Cancellations</strong>
                </li>
                <li>
                  <span className="sv-check">✓</span>
                  <strong>Unlimited Zero-Fee Date Changes</strong>
                </li>
                <li>
                  <span className="sv-check">✓</span>
                  <strong>Round-Trip Luxury Sedan (Both Ends)</strong>
                </li>
                <li>
                  <span className="sv-check">✓</span>
                  VIP Priority Boarding & Fast-Track Customs
                </li>
                <li>
                  <span className="sv-check">✓</span>
                  50kg Checked Luggage Allowance
                </li>
              </ul>
              <button type="button" className="sv-btn-tier-select" data-tier="Flex">Select Business Flex</button>
            </div>
          </div>
          <div className="sv-modal-actions">
            <div />
            <button type="button" className="sv-btn-next" id="btn-step1-next">Continue to Traveler Info →</button>
          </div>
        </div>
        <div className="sv-wizard-content" id="wizard-step-2">
          <h3 className="sv-step-title">Traveler & Passport Information</h3>
          <p className="sv-step-desc">Please enter traveler details exactly as they appear on official passports.</p>
          <form id="passenger-info-form">
            <div id="passenger-forms-container" />
            <div className="sv-modal-actions">
              <button type="button" className="sv-btn-back" id="btn-step2-back">← Back</button>
              <button type="submit" className="sv-btn-next" id="btn-step2-next">Continue to Sedan Transfer →</button>
            </div>
          </form>
        </div>
        {" "}
        <div className="sv-wizard-content" id="wizard-step-3">
          <div className="sv-sedan-header-badge">
            <span>🚘 INCLUDED PRIVILEGE</span>
            <strong>Complimentary Chauffeur Airport Transfer</strong>
          </div>
          <h3 className="sv-step-title">Schedule Your Luxury Sedan Pickup</h3>
          <p className="sv-step-desc">A professional chauffeur in executive attire will arrive at your designated doorstep.</p>
          <div className="sv-sedan-car-selector">
            <div className="sv-car-option active" data-car="Mercedes-Benz E-Class">
              <div className="sv-car-icon">🏎</div>
              <div className="sv-car-info">
                <div className="sv-car-title">Mercedes-Benz E-Class</div>
                <div className="sv-car-sub">Executive Luxury · 3 Pax · 3 Bags</div>
              </div>
              <div className="sv-car-badge">INCLUDED</div>
            </div>
            <div className="sv-car-option" data-car="BMW 5 Series">
              <div className="sv-car-icon">🚘</div>
              <div className="sv-car-info">
                <div className="sv-car-title">BMW 5 Series</div>
                <div className="sv-car-sub">Sport Luxury · 3 Pax · 3 Bags</div>
              </div>
              <div className="sv-car-badge">INCLUDED</div>
            </div>
            <div className="sv-car-option" data-car="Audi A6">
              <div className="sv-car-icon">🚗</div>
              <div className="sv-car-info">
                <div className="sv-car-title">Audi A6 Luxury Line</div>
                <div className="sv-car-sub">Progressive Elegance · 3 Pax · 3 Bags</div>
              </div>
              <div className="sv-car-badge">INCLUDED</div>
            </div>
          </div>
          <form id="sedan-scheduler-form">
            <div className="sv-form-grid">
              <div className="sv-form-group sv-full">
                <label className="sv-label">Pickup Address (Doorstep Location) *</label>
                <input type="text" className="sv-input" id="sedan-address" placeholder="e.g. 402 Sea View Tower, Worli Sea Face, Mumbai" required />
              </div>
              <div className="sv-form-group">
                <label className="sv-label">Pickup Date *</label>
                <input type="date" className="sv-input" id="sedan-date" required />
              </div>
              <div className="sv-form-group">
                <label className="sv-label">Pickup Time *</label>
                <input type="time" className="sv-input" id="sedan-time" defaultValue="01:30" required />
              </div>
              <div className="sv-form-group">
                <label className="sv-label">Total Luggage Bags</label>
                <select className="sv-input" id="sedan-luggage" defaultValue="2">
                  <option value="1">1 Luggage Bag</option>
                  <option value="2">2 Luggage Bags</option>
                  <option value="3">3 Luggage Bags</option>
                  <option value="4">4+ Luggage Bags (Complimentary Van Upgrade)</option>
                </select>
              </div>
              <div className="sv-form-group">
                <label className="sv-label">Special Chauffeur Requests (Optional)</label>
                <input type="text" className="sv-input" id="sedan-notes" placeholder="e.g. Flight tracking, cold water bottles, child seat" />
              </div>
            </div>
            <div className="sv-modal-actions">
              <button type="button" className="sv-btn-back" id="btn-step3-back">← Back</button>
              <button type="submit" className="sv-btn-gold" id="btn-step3-submit">
                <span>Hold Fare & Generate PNR</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </div>
          </form>
        </div>
        {" "}
        <div className="sv-wizard-content" id="wizard-step-4">
          <div className="sv-confirm-card">
            <div className="sv-confirm-success-icon">✓</div>
            <span className="sv-confirm-pill">FARE SECURED & HELD</span>
            <h3 className="sv-confirm-pnr-title">
              {"Booking Reference: "}
              <span id="conf-pnr-code">SV-92841</span>
            </h3>
            <p className="sv-confirm-desc">
              Your wholesale Business Class seats and luxury sedan transfer have been reserved. Our VIP Concierge is preparing your final ticketing documentation.
            </p>
            <div className="sv-hold-timer-bar">
              <span className="sv-timer-icon">⏳</span>
              <span>
                {"Wholesale rate locked for: "}
                <strong id="hold-countdown">23:59:45</strong>
              </span>
            </div>
            <div className="sv-confirm-summary-box" id="conf-summary-box" />
            <div className="sv-confirm-actions">
              <button type="button" className="sv-btn-wa-confirm" id="btn-wa-confirm">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <span>Notify Concierge on WhatsApp</span>
              </button>
              <button type="button" className="sv-btn-outline-eticket" id="btn-view-eticket">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9V2h12v7" />
                  <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                  <rect x="6" y="14" width="12" height="8" />
                </svg>
                <span>View & Print E-Ticket</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
