import { IconArrowRight, IconClose } from '@/components/shared/Icons';
export default function MobileNav() {
  return (
    <div className="mobile-nav" id="mobile-nav">
      <button className="mobile-close" id="mobile-close-btn" aria-label="Close menu"><IconClose /></button>
      <a href="/" className="mobile-nav-link mob-class-link" data-class-link="">Experience Business Class <IconArrowRight /></a>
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
      <a href="/economy/book" className="nav-cta mobile-nav-link">Book Now</a>
    </div>
  );
}
