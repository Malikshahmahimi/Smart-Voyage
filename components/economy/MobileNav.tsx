export default function MobileNav() {
  return (
    <div className="mobile-nav" id="mobile-nav">
      <button className="mobile-close" id="mobile-close-btn" aria-label="Close menu">✕</button>
      <div className="mob-class-switch">
        <a href="/" className="mob-switch-btn">Business</a>
        <a href="/economy" className="mob-switch-btn active">Economy</a>
      </div>
      <a href="#hero" className="mobile-nav-link">Home</a>
      {" "}
      <a href="#deals" className="mobile-nav-link">Deals</a>
      {" "}
      <a href="#services" className="mobile-nav-link">Services</a>
      {" "}
      <a href="#testimonials" className="mobile-nav-link">Reviews</a>
      {" "}
      <a href="#contact" className="mobile-nav-link">Contact</a>
      {" "}
      <a href="#contact" className="nav-cta mobile-nav-link">Book Now</a>
    </div>
  );
}
