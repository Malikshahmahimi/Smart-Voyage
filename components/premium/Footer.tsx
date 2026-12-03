export default function Footer() {
  return (
    <footer className="p-footer">
      <div className="container">
        <div className="p-footer-grid">
          <div className="p-footer-brand">
            <div className="p-footer-logo">
              {"SMART "}
              <span>VOYAGE</span>
            </div>
            <p>Your trusted partner for premium business and first class travel. Exclusive rates, luxury service, unmatched experience.</p>
            <div className="p-footer-social animated-icons">
              <a href="https://www.instagram.com/smart.voyage_official/" target="_blank" aria-label="Instagram" className="icon-ig">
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
          <div className="p-footer-col">
            <h4>Information</h4>
            <ul>
              <li>
                <a href="#p-faq">FAQ</a>
              </li>
              <li>
                <a href="#p-contact">Contact</a>
              </li>
              <li>
                <a href="#p-destinations">Destinations</a>
              </li>
            </ul>
          </div>
          <div className="p-footer-col">
            <h4>Company</h4>
            <ul>
              <li>
                <a href="#p-deals">Best Deals</a>
              </li>
              <li>
                <a href="#p-offer">About Us</a>
              </li>
              <li>
                <a href="#p-how">How It Works</a>
              </li>
            </ul>
          </div>
          <div className="p-footer-col">
            <h4>Contact</h4>
            <ul>
              <li>
                <a href="#p-contact">Contact us</a>
              </li>
              <li>
                <a href="/book">Book a flight</a>
              </li>
              <li>
                <a href="#">Mumbai, India</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="p-footer-bottom">
          <p>© 2026 Smart Voyage. All rights reserved.</p>
          <p>* Savings up to 60% are based on unrestricted fares. All fares are subject to availability.</p>
        </div>
      </div>
    </footer>
  );
}
