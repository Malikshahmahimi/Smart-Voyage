import { IconPlane } from '@/components/shared/Icons';

// Phone: small "Book now" pill fixed at the bottom-left on every page (WhatsApp sits bottom-right)
export default function MobileStickyBar() {
  return (
    <a href="/economy/book" className="sv-book-pill sv-book-pill--economy" id="mobile-sticky-bar">
      <IconPlane /> Book now
    </a>
  );
}
