export default function MobileNav() {
  return (
    <>
      <div className="p-mobile-nav-backdrop" id="p-mobile-nav-backdrop" />
      <div className="p-mobile-nav" id="p-mobile-nav" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
        <div className="p-mob-nav-header">
          <a href="#" className="p-topbar-logo">
            <div className="nav-logo-text">
              SMART
              <span>VOYAGE</span>
            </div>
            <svg className="nav-logo-plane" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5">
              <path d="M22 2L11 13" />
              <path d="M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
          </a>
          <button className="p-mobile-close" id="p-mobile-close" aria-label="Close menu">✕</button>
        </div>
        <div className="p-mob-nav-body">
          <div className="p-mob-class-switch">
            <a href="/" className="p-mob-switch-btn active">Business</a>
            <a href="/economy" className="p-mob-switch-btn">Economy</a>
          </div>
          <nav className="p-mob-nav-links">
            <a href="#p-hero" className="p-mob-link">
              <span className="p-mob-link-icon">✈</span>
              Home
            </a>
            <a href="#" className="p-mob-link" id="p-mob-manage-link">
              <span className="p-mob-link-icon">📋</span>
              Manage Booking / E-Ticket
            </a>
            <a href="#p-mobile-booking" className="p-mob-link">
              <span className="p-mob-link-icon">🔍</span>
              Search Flights
            </a>
            <a href="#p-deals" className="p-mob-link">
              <span className="p-mob-link-icon">💎</span>
              Exclusive Deals
            </a>
            <a href="#p-destinations" className="p-mob-link">
              <span className="p-mob-link-icon">🌍</span>
              Destinations
            </a>
            <a href="#hajj-offer" className="p-mob-link">
              <span className="p-mob-link-icon">🕌</span>
              Hajj & Umrah
            </a>
            <a href="#p-reviews" className="p-mob-link">
              <span className="p-mob-link-icon">★</span>
              Reviews
            </a>
            <a href="#p-benefits" className="p-mob-link">
              <span className="p-mob-link-icon">🚘</span>
              Luxury Perks
            </a>
            <a href="#p-faq" className="p-mob-link">
              <span className="p-mob-link-icon">❓</span>
              FAQ
            </a>
            <a href="#p-contact" className="p-mob-link">
              <span className="p-mob-link-icon">✉</span>
              Contact
            </a>
          </nav>
          <div className="p-mob-nav-cta">
            <a href="tel:+917738836277" className="p-mob-cta-phone">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
              </svg>
              <span>Call: +91 7738836277</span>
            </a>
            <a href="https://wa.me/917738836277?text=Hi%20Smart%20Voyage%2C%20I%20want%20to%20inquire%20about%20exclusive%20business%20class%20flight%20deals." target="_blank" className="p-mob-cta-wa">
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
