import { IconPlane } from '@/components/shared/Icons';
export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="nav-logo">
              <div className="nav-logo-icon"><IconPlane /></div>
              <div className="nav-logo-text">
                Smart
                <span>Voyage</span>
              </div>
            </a>
            <p>
              Your reliable partner for flights, holidays and Umrah — real agents, real fares, and a call back within 30 minutes.
            </p>
            <div className="footer-social">
              <a href="https://www.instagram.com/smart.voyage_official/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <defs>
                    <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" style={{ stopColor: "#f09433" }} />
                      <stop offset="25%" style={{ stopColor: "#e6683c" }} />
                      <stop offset="50%" style={{ stopColor: "#dc2743" }} />
                      <stop offset="75%" style={{ stopColor: "#cc2366" }} />
                      <stop offset="100%" style={{ stopColor: "#bc1888" }} />
                    </linearGradient>
                  </defs>
                  <path fill="url(#ig-grad)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
            </div>
          </div>
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="#hero">Home</a>
              </li>
              <li>
                <a href="#deals">Deals</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#testimonials">Reviews</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Services</h4>
            <ul>
              <li>
                <a href="#services">Flight Bookings</a>
              </li>
              <li>
                <a href="#services">Hotel Reservations</a>
              </li>
              <li>
                <a href="#services">Special Offers</a>
              </li>
              <li>
                <a href="#services">Itinerary Planning</a>
              </li>
              <li>
                <a href="#contact">Custom Trips</a>
              </li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Live Deal Prices</h4>
            <ul className="footer-deals">
              <li>
                <span className="footer-deal-route">Mumbai → Dubai</span>
                <span className="footer-deal-price">₹9,999</span>
              </li>
              <li>
                <span className="footer-deal-route">Mumbai → Delhi</span>
                <span className="footer-deal-price">₹4,999</span>
              </li>
              <li>
                <span className="footer-deal-route">Mumbai → Kerala</span>
                <span className="footer-deal-price">₹3,999</span>
              </li>
              <li>
                <span className="footer-deal-route">Mumbai → Jaipur</span>
                <span className="footer-deal-price">₹4,499</span>
              </li>
              <li>
                <span className="footer-deal-route">Mumbai → Srinagar</span>
                <span className="footer-deal-price">₹5,499</span>
              </li>
              <li>
                <span className="footer-deal-route">Mumbai → Muscat</span>
                <span className="footer-deal-price">₹9,999</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Smart Voyage. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
