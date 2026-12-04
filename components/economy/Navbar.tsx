import ClassToggle from '@/components/shared/ClassToggle';

export default function Navbar() {
  return (
    <nav className="navbar" id="navbar">
      <div className="container">
        <a href="#" className="nav-logo" id="nav-logo">
          <div className="nav-logo-text">
            SMART
            <span>VOYAGE</span>
          </div>
          <svg className="nav-logo-plane" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5">
            <path d="M22 2L11 13" />
            <path d="M22 2l-7 20-4-9-9-4 20-7z" />
          </svg>
        </a>
        <div className="nav-links" id="nav-links">
          <a href="#hero" className="active">Home</a>
          {" "}
          <a href="#deals">Deals</a>
          {" "}
          <a href="#services">Services</a>
          {" "}
          <a href="#testimonials">Reviews</a>
          {" "}
          <a href="#contact">Contact</a>
          {" "}
          <ClassToggle current="economy" />
          {" "}
          <a href="/economy/book" className="nav-cta">Book Now</a>
        </div>
        <button className="hamburger" id="hamburger-btn" aria-label="Toggle navigation menu">
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
}
