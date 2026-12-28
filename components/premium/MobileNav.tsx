import { IconArrowRight, IconCar, IconClipboard, IconClose, IconGlobe, IconHelp, IconMail, IconMoon, IconPlane, IconSearch, IconTag } from '@/components/shared/Icons';
export default function MobileNav({ hasOffer = false }: { hasOffer?: boolean }) {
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
          <button className="p-mobile-close" id="p-mobile-close" aria-label="Close menu"><IconClose /></button>
        </div>
        <div className="p-mob-nav-body">
          <a href="/economy" className="p-mob-link p-mob-class-link" data-class-link="">
            <span className="p-mob-link-icon"><IconArrowRight /></span>
            Economy fares
          </a>
          <nav className="p-mob-nav-links">
            <a href="#p-hero" className="p-mob-link">
              <span className="p-mob-link-icon"><IconPlane /></span>
              Home
            </a>
            <a href="#" className="p-mob-link" id="p-mob-manage-link">
              <span className="p-mob-link-icon"><IconClipboard /></span>
              Manage Booking / E-Ticket
            </a>
            <a href="#p-mobile-booking" className="p-mob-link">
              <span className="p-mob-link-icon"><IconSearch /></span>
              Book a flight
            </a>
            <a href="#p-deals" className="p-mob-link">
              <span className="p-mob-link-icon"><IconTag /></span>
              Business Class deals
            </a>
            <a href="#p-destinations" className="p-mob-link">
              <span className="p-mob-link-icon"><IconGlobe /></span>
              Destinations
            </a>
            {hasOffer && (
              <a href="#hajj-offer" className="p-mob-link">
                <span className="p-mob-link-icon"><IconMoon /></span>
                Current offers
              </a>
            )}
            <a href="#p-benefits" className="p-mob-link">
              <span className="p-mob-link-icon"><IconCar /></span>
              What you get
            </a>
            <a href="#p-faq" className="p-mob-link">
              <span className="p-mob-link-icon"><IconHelp /></span>
              FAQ
            </a>
            <a href="#p-contact" className="p-mob-link">
              <span className="p-mob-link-icon"><IconMail /></span>
              Contact
            </a>
          </nav>
          <div className="p-mob-nav-cta">
            <a href="/book" className="p-mob-cta-book">Book now</a>
          </div>
        </div>
      </div>
    </>
  );
}
