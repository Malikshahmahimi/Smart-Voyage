import GlassToggle from '@/components/premium/GlassToggle';
import Hero from '@/components/premium/Hero';
import MobileBooking from '@/components/premium/MobileBooking';
import FlightResults from '@/components/premium/FlightResults';
import MobileNav from '@/components/premium/MobileNav';
import Airlines from '@/components/premium/Airlines';
import HajjOffer from '@/components/shared/HajjOffer';
import BestDeals from '@/components/premium/BestDeals';
import Destinations from '@/components/premium/Destinations';
import Reviews from '@/components/premium/Reviews';
import HowItWorks from '@/components/premium/HowItWorks';
import Benefits from '@/components/premium/Benefits';
import Faq from '@/components/premium/Faq';
import Proof from '@/components/premium/Proof';
import Contact from '@/components/premium/Contact';
import Footer from '@/components/premium/Footer';
import WhatsAppFloat from '@/components/premium/WhatsAppFloat';
import MobileStickyBar from '@/components/premium/MobileStickyBar';
import BookingModal from '@/components/premium/BookingModal';
import ManageBookingModal from '@/components/premium/ManageBookingModal';
import PageTransition from '@/components/premium/PageTransition';
import PremiumScripts from '@/components/premium/PremiumScripts';

/** Business Class home page (was premium.html). */
export default function PremiumPage() {
  return (
    <>
      <GlassToggle />
      <Hero />
      <MobileBooking />
      <FlightResults />
      <MobileNav />
      <Airlines />
      <HajjOffer />
      <BestDeals />
      <Destinations />
      <Reviews />
      <HowItWorks />
      <Benefits />
      <Faq />
      <Proof />
      <Contact />
      <Footer />
      <WhatsAppFloat />
      <MobileStickyBar />
      <BookingModal />
      <ManageBookingModal />
      <PageTransition />
      <PremiumScripts />
    </>
  );
}
