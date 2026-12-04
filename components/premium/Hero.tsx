import SocialProof from '@/components/shared/SocialProof';
import ClassToggle from '@/components/shared/ClassToggle';
import { IconCar, IconChat, IconCheck, IconClose, IconShield } from '@/components/shared/Icons';
export default function Hero() {
  return (
    <section className="p-hero" id="p-hero">
      <div className="p-hero-bg">
        {/* The video loads after the page on computers only (see lib/premium/heroVideo.js); phones show its first frame */}
        <video muted loop playsInline preload="none" id="hero-video" poster="/images/opt/hero-video-1280.webp" data-src="/reels/hero-video.mp4" disableRemotePlayback disablePictureInPicture aria-hidden="true" />
        <img src="/images/opt/hero-video-1280.webp" alt="" loading="eager" fetchPriority="high" className="p-hero-fallback" />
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
          <ClassToggle current="business" />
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
            <button className="pax-close" id="pax-close" aria-label="Close"><IconClose /></button>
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
                <span className="pax-check"><IconCheck /></span>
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
            Book now
            <span>›</span>
          </button>
          <div className="p-form-promise">
            <IconShield />
            <span>No call within 30 minutes? <strong>Your flight is free.</strong></span>
          </div>
        </div>
        <div className="p-hero-right">
          <SocialProof />
          <h1>
            Experience
            <br />
            <span className="highlight">Business Class</span>
          </h1>
          <p className="p-hero-sub">
            <strong>Business &amp; First Class fares, below the airline&apos;s own price.</strong>
            <span className="sv-long">
              <br />
              {" Agent fares on Emirates, Qatar Airways, Singapore Airlines and more. Book online in minutes — an agent calls you within 30 minutes to confirm."}
            </span>
          </p>
          <div className="p-hero-exclusives">
            <div className="p-exclusive-item">
              <span className="p-exclusive-icon"><IconCar /></span>
              <span className="sv-long">
                {"Complimentary "}
                <strong className="glow-text-gold">luxury sedan</strong>
                {" airport pickup & drop"}
              </span>
              <span className="sv-short">Free sedan pickup</span>
            </div>
            <div className="p-exclusive-item">
              <span className="p-exclusive-icon"><IconChat /></span>
              <span className="sv-long">
                <strong className="glow-text-gold">No call within 30 minutes?</strong>
                {" Your flight is free."}
              </span>
              <span className="sv-short">30-min call back</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
