export default function HajjOffer() {
  return (
    <section className="hajj-offer" id="hajj-offer">
      <div className="hajj-offer-bg-pattern" />
      <button className="hajj-admin-toggle" id="hajj-admin-toggle" title="Toggle Hajj Offer Visibility">
        <span className="hajj-admin-toggle-dot" />
        {" "}
        <span id="hajj-toggle-text">OFFER LIVE</span>
      </button>
      <div className="hajj-container">
        <div className="hajj-offer-header hajj-reveal">
          <div className="hajj-featured-label">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#c4a344">
              <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
            </svg>
            Featured Offer
          </div>
          {" "}
          <div className="hajj-offer-since">Since 2004 · Last 22 Years Experience</div>
          <h2 className="hajj-offer-title">September</h2>
          <h3 className="hajj-offer-subtitle">Dhamaka Dhamaal Offer</h3>
          <div className="hajj-offer-route-row">
            <div className="hajj-route-badge">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 2L11 13" />
                <path d="M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
              Ex Mumbai  |  Direct Flight:
              <strong>BOM–JED–BOM</strong>
            </div>
            <div className="hajj-airline-logos">
              <span className="hajj-airline-pill">✈ Air India</span>
              <span className="hajj-airline-pill">✈ IndiGo</span>
            </div>
            <span className="hajj-trusted-badge">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#34d399">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
              </svg>
              Trusted by Thousands
            </span>
          </div>
        </div>
        <div className="hajj-groups-row hajj-reveal">
          <div className="hajj-group-card">
            <div className="hajj-group-label">Group 1</div>
            <div className="hajj-group-dates">
              <span className="hajj-group-date">14 Sep</span>
              <span className="hajj-group-arrow">→</span>
              <span className="hajj-group-date">28 Sep</span>
            </div>
          </div>
          <div className="hajj-group-card">
            <div className="hajj-group-label">Group 2</div>
            <div className="hajj-group-dates">
              <span className="hajj-group-date">21 Sep</span>
              <span className="hajj-group-arrow">→</span>
              <span className="hajj-group-date">05 Oct</span>
            </div>
          </div>
          <div className="hajj-group-card">
            <div className="hajj-group-label">Group 3</div>
            <div className="hajj-group-dates">
              <span className="hajj-group-date">28 Sep</span>
              <span className="hajj-group-arrow">→</span>
              <span className="hajj-group-date">12 Oct</span>
            </div>
          </div>
        </div>
        <div style={{ textAlign: "center" }} className="hajj-reveal">
          <div className="hajj-duration-pill">
            15 Days
            <span className="hajj-pill-sep" />
            Direct Flight
          </div>
        </div>
        <div className="hajj-packages-grid hajj-reveal">
          <div className="hajj-package-card" data-tier="saver">
            <div className="hajj-pkg-header">
              <div className="hajj-pkg-tier-name">Super Saver</div>
              <div className="hajj-pkg-duration">Package (15 Days)</div>
            </div>
            <div className="hajj-pkg-prices">
              <div className="hajj-price-row">
                <span className="hajj-bed-label">
                  <span className="hajj-bed-dot" />
                  5 Bed
                </span>
                <span className="hajj-price-val">₹76,786/-</span>
              </div>
              <div className="hajj-price-row">
                <span className="hajj-bed-label">
                  <span className="hajj-bed-dot" />
                  4 Bed
                </span>
                <span className="hajj-price-val">₹81,786/-</span>
              </div>
              <div className="hajj-price-row">
                <span className="hajj-bed-label">
                  <span className="hajj-bed-dot" />
                  3 Bed
                </span>
                <span className="hajj-price-val">₹88,786/-</span>
              </div>
              <div className="hajj-price-row">
                <span className="hajj-bed-label">
                  <span className="hajj-bed-dot" />
                  2 Bed
                </span>
                <span className="hajj-price-val">₹1,02,786/-</span>
              </div>
            </div>
            <div className="hajj-pkg-hotels">
              <div className="hajj-hotel-row hajj-hotel-makkah">
                <div className="hajj-hotel-icon">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  </svg>
                </div>
                <div className="hajj-hotel-text">
                  <div className="hajj-hotel-city">Makkah Hotel</div>
                  <div className="hajj-hotel-name">Rawafed Al Asimah or Similar</div>
                  <span className="hajj-hotel-extra free-bus">Free Bus Service</span>
                </div>
              </div>
              <div className="hajj-hotel-row hajj-hotel-madina">
                <div className="hajj-hotel-icon">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  </svg>
                </div>
                <div className="hajj-hotel-text">
                  <div className="hajj-hotel-city">Madina Hotel</div>
                  <div className="hajj-hotel-name">Jood Marjan or Similar</div>
                  <span className="hajj-hotel-extra distance">900 Mtr</span>
                </div>
              </div>
            </div>
          </div>
          <div className="hajj-package-card" data-tier="budget">
            <div className="hajj-pkg-header">
              <div className="hajj-pkg-tier-name">Budget</div>
              <div className="hajj-pkg-duration">Package (15 Days)</div>
            </div>
            <div className="hajj-pkg-prices">
              <div className="hajj-price-row">
                <span className="hajj-bed-label">
                  <span className="hajj-bed-dot" />
                  5 Bed
                </span>
                <span className="hajj-price-val">₹87,786/-</span>
              </div>
              <div className="hajj-price-row">
                <span className="hajj-bed-label">
                  <span className="hajj-bed-dot" />
                  4 Bed
                </span>
                <span className="hajj-price-val">₹91,786/-</span>
              </div>
              <div className="hajj-price-row">
                <span className="hajj-bed-label">
                  <span className="hajj-bed-dot" />
                  3 Bed
                </span>
                <span className="hajj-price-val">₹1,03,786/-</span>
              </div>
              <div className="hajj-price-row">
                <span className="hajj-bed-label">
                  <span className="hajj-bed-dot" />
                  2 Bed
                </span>
                <span className="hajj-price-val">₹1,13,786/-</span>
              </div>
            </div>
            <div className="hajj-pkg-hotels">
              <div className="hajj-hotel-row hajj-hotel-makkah">
                <div className="hajj-hotel-icon">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  </svg>
                </div>
                <div className="hajj-hotel-text">
                  <div className="hajj-hotel-city">Makkah Hotel</div>
                  <div className="hajj-hotel-name">Burj Al Deafah or Similar</div>
                  <span className="hajj-hotel-extra distance">900 Mtr</span>
                </div>
              </div>
              <div className="hajj-hotel-row hajj-hotel-madina">
                <div className="hajj-hotel-icon">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  </svg>
                </div>
                <div className="hajj-hotel-text">
                  <div className="hajj-hotel-city">Madina Hotel</div>
                  <div className="hajj-hotel-name">Najoom Al Madina or Similar</div>
                  <span className="hajj-hotel-extra distance">500 Mtr</span>
                </div>
              </div>
            </div>
          </div>
          <div className="hajj-package-card" data-tier="silver">
            <div className="hajj-pkg-header">
              <div className="hajj-pkg-tier-name">Silver</div>
              <div className="hajj-pkg-duration">Package (15 Days)</div>
            </div>
            <div className="hajj-pkg-prices">
              <div className="hajj-price-row">
                <span className="hajj-bed-label">
                  <span className="hajj-bed-dot" />
                  5 Bed
                </span>
                <span className="hajj-price-val">₹92,786/-</span>
              </div>
              <div className="hajj-price-row">
                <span className="hajj-bed-label">
                  <span className="hajj-bed-dot" />
                  4 Bed
                </span>
                <span className="hajj-price-val">₹97,786/-</span>
              </div>
              <div className="hajj-price-row">
                <span className="hajj-bed-label">
                  <span className="hajj-bed-dot" />
                  3 Bed
                </span>
                <span className="hajj-price-val">₹1,04,786/-</span>
              </div>
              <div className="hajj-price-row">
                <span className="hajj-bed-label">
                  <span className="hajj-bed-dot" />
                  2 Bed
                </span>
                <span className="hajj-price-val">₹1,17,786/-</span>
              </div>
            </div>
            <div className="hajj-pkg-hotels">
              <div className="hajj-hotel-row hajj-hotel-makkah">
                <div className="hajj-hotel-icon">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  </svg>
                </div>
                <div className="hajj-hotel-text">
                  <div className="hajj-hotel-city">Makkah Hotel</div>
                  <div className="hajj-hotel-name">Wahat Al Deafah or Similar</div>
                  <span className="hajj-hotel-extra distance">500 Mtr</span>
                </div>
              </div>
              <div className="hajj-hotel-row hajj-hotel-madina">
                <div className="hajj-hotel-icon">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  </svg>
                </div>
                <div className="hajj-hotel-text">
                  <div className="hajj-hotel-city">Madina Hotel</div>
                  <div className="hajj-hotel-name">Three Point or Similar</div>
                  <span className="hajj-hotel-extra distance">300 Mtr</span>
                </div>
              </div>
            </div>
          </div>
          <div className="hajj-package-card" data-tier="gold">
            <div className="hajj-pkg-header">
              <div className="hajj-pkg-tier-name">Gold</div>
              <div className="hajj-pkg-duration">Package (15 Days)</div>
            </div>
            <div className="hajj-pkg-prices">
              <div className="hajj-price-row">
                <span className="hajj-bed-label">
                  <span className="hajj-bed-dot" />
                  5 Bed
                </span>
                <span className="hajj-price-val">₹1,05,786/-</span>
              </div>
              <div className="hajj-price-row">
                <span className="hajj-bed-label">
                  <span className="hajj-bed-dot" />
                  4 Bed
                </span>
                <span className="hajj-price-val">₹1,08,786/-</span>
              </div>
              <div className="hajj-price-row">
                <span className="hajj-bed-label">
                  <span className="hajj-bed-dot" />
                  3 Bed
                </span>
                <span className="hajj-price-val">₹1,16,786/-</span>
              </div>
              <div className="hajj-price-row">
                <span className="hajj-bed-label">
                  <span className="hajj-bed-dot" />
                  2 Bed
                </span>
                <span className="hajj-price-val">₹1,28,786/-</span>
              </div>
            </div>
            <div className="hajj-pkg-hotels">
              <div className="hajj-hotel-row hajj-hotel-makkah">
                <div className="hajj-hotel-icon">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  </svg>
                </div>
                <div className="hajj-hotel-text">
                  <div className="hajj-hotel-city">Makkah Hotel</div>
                  <div className="hajj-hotel-name">Elaf Diamond / Elaf Golden or Similar</div>
                  <span className="hajj-hotel-extra distance">250 Mtr</span>
                </div>
              </div>
              <div className="hajj-hotel-row hajj-hotel-madina">
                <div className="hajj-hotel-icon">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  </svg>
                </div>
                <div className="hajj-hotel-text">
                  <div className="hajj-hotel-city">Madina Hotel</div>
                  <div className="hajj-hotel-name">Marjan Golden or Similar</div>
                  <span className="hajj-hotel-extra distance">100 Mtr</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hajj-bottom-info hajj-reveal">
          <div className="hajj-info-card">
            <div className="hajj-info-card-title">Child Policy</div>
            <div className="hajj-child-grid">
              <div className="hajj-child-item">
                <div className="hajj-child-icon">👶</div>
                <div className="hajj-child-age">Infant</div>
                <div className="hajj-child-range">(0–2 yrs)</div>
                <div className="hajj-child-price">₹38,786/-</div>
              </div>
              <div className="hajj-child-item">
                <div className="hajj-child-icon">🧒</div>
                <div className="hajj-child-age">Child</div>
                <div className="hajj-child-range">(2–5 yrs)</div>
                <div className="hajj-child-price">₹65,786/-</div>
              </div>
              <div className="hajj-child-item">
                <div className="hajj-child-icon">👦</div>
                <div className="hajj-child-age">Child</div>
                <div className="hajj-child-range">(6–11 yrs)</div>
                <div className="hajj-child-price">₹71,786/-</div>
              </div>
              <div className="hajj-child-item">
                <div className="hajj-child-icon">🛏️</div>
                <div className="hajj-child-age">Child + Bed</div>
                <div className="hajj-child-range">{" "}</div>
                <div className="hajj-child-price same-adult">Same as Adult</div>
              </div>
            </div>
          </div>
          <div className="hajj-info-card">
            <div className="hajj-info-card-title">Our Complete Hajj Experience — All Under One Roof</div>
            <div className="hajj-inclusions-grid">
              <div className="hajj-inclusion-item">
                <div className="hajj-incl-icon">🎫</div>
                <div className="hajj-incl-text">Ticket</div>
              </div>
              <div className="hajj-inclusion-item">
                <div className="hajj-incl-icon">📋</div>
                <div className="hajj-incl-text">Visa</div>
              </div>
              <div className="hajj-inclusion-item">
                <div className="hajj-incl-icon">🏨</div>
                <div className="hajj-incl-text">Accommodation</div>
              </div>
              <div className="hajj-inclusion-item">
                <div className="hajj-incl-icon">🚌</div>
                <div className="hajj-incl-text">Transport</div>
              </div>
              <div className="hajj-inclusion-item">
                <div className="hajj-incl-icon">🍽️</div>
                <div className="hajj-incl-text">3 Time Food</div>
              </div>
              <div className="hajj-inclusion-item">
                <div className="hajj-incl-icon">👔</div>
                <div className="hajj-incl-text">Laundry</div>
              </div>
              <div className="hajj-inclusion-item">
                <div className="hajj-incl-icon">💧</div>
                <div className="hajj-incl-text">Zamzam</div>
              </div>
              <div className="hajj-inclusion-item">
                <div className="hajj-incl-icon">🎁</div>
                <div className="hajj-incl-text">Welcome Kit</div>
              </div>
              <div className="hajj-inclusion-item">
                <div className="hajj-incl-icon">🕌</div>
                <div className="hajj-incl-text">Ziyarats</div>
              </div>
            </div>
          </div>
        </div>
        <div className="hajj-contact-bar hajj-reveal">
          <div className="hajj-contact-person">
            <div className="hajj-contact-avatar">👤</div>
            <div>
              <div className="hajj-contact-name">Abdul Hadi</div>
              <div className="hajj-contact-label">Call for More Info</div>
            </div>
          </div>
          <div className="hajj-contact-sep" />
          <a href="tel:+919324369143" className="hajj-contact-phone-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
            </svg>
            9324369143
          </a>
          <div className="hajj-support-badge">24×7 Support</div>
        </div>
        <div className="hajj-branches hajj-reveal">
          <span className="hajj-branch-label">Branches</span>
          <span className="hajj-branch-name">Jogeshwari West Mumbai</span>
          <span className="hajj-branch-sep">|</span>
          <span className="hajj-branch-name">Goa Sawantwadi</span>
          <span className="hajj-branch-sep">|</span>
          <span className="hajj-branch-name">Nagpur</span>
          <span className="hajj-branch-sep">|</span>
          <span className="hajj-branch-name">Muradabad</span>
        </div>
      </div>
    </section>
  );
}
