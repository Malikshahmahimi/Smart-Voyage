// Starts every interaction on the Business Class (premium) page, in the same order as the old premium.js.
import { initAirportSearch } from './airportSearch';
import { initDatePickers } from './datePickers';
import { initGlassToggle } from './glassToggle';
import { initMobileNav } from './mobileNav';
import { initScrollEffects } from './scrollEffects';
import { initFaq } from './faq';
import { initSearchForm } from './searchForm';
import { initBookingEngine } from './bookingEngine';
import { initContactForm } from './contactForm';
import { initAdminContent } from './adminContent';
import { initDestinationTabs } from './destinationTabs';
import { initQuoteRequest } from './quoteRequest';
import { initMobileBooking } from './mobileBooking';
import { initFollowPlane } from './followPlane';
import { initEasterEgg } from './easterEgg';
import { initPaxModal } from './paxModal';
import { initHeroVideo } from './heroVideo';
import { initHajjOffer } from '@/lib/shared/hajjOffer';

let started = false;

export function initPremiumPage() {
  // The page's markup never re-renders, so these run once per page load
  // (React's development mode would otherwise run them twice).
  if (started) return;
  started = true;

  initAirportSearch();
  initDatePickers();
  initGlassToggle();
  initMobileNav();
  initScrollEffects();
  initFaq();
  initSearchForm();
  initBookingEngine();
  initContactForm();
  initAdminContent();
  initDestinationTabs();
  initQuoteRequest();
  initMobileBooking();
  initFollowPlane();
  initEasterEgg();
  initPaxModal();
  initHajjOffer();
  initHeroVideo();

  document.getElementById('btn-print-ticket')?.addEventListener('click', () => window.print());
}
