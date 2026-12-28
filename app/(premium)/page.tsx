import Hero from '@/components/premium/Hero';
import MobileBooking from '@/components/premium/MobileBooking';
import MobileNav from '@/components/premium/MobileNav';
import InstaReels from '@/components/shared/InstaReels';
import { REELS } from '@/lib/social';
import Airlines from '@/components/premium/Airlines';
import HajjOffer from '@/components/shared/HajjOffer';
import { getLiveOffers } from '@/lib/server/offers';
import { getDestinationSections } from '@/lib/server/destinations';
import { getDeals } from '@/lib/server/deals';
import BestDeals from '@/components/premium/BestDeals';
import Destinations from '@/components/premium/Destinations';
import PopularCities from '@/components/shared/PopularCities';
import HowItWorks from '@/components/premium/HowItWorks';
import Benefits from '@/components/premium/Benefits';
import Faq from '@/components/premium/Faq';
import Proof from '@/components/premium/Proof';
import Contact from '@/components/premium/Contact';
import Footer from '@/components/premium/Footer';
import WhatsAppFloat from '@/components/premium/WhatsAppFloat';
import MobileStickyBar from '@/components/premium/MobileStickyBar';
import ManageBookingModal from '@/components/premium/ManageBookingModal';
import PageTransition from '@/components/premium/PageTransition';
import PremiumScripts from '@/components/premium/PremiumScripts';

/** Business Class home page (was premium.html). */
// Rendered on each visit so the monthly offer edited in the admin page shows up (see lib/server/offers.ts)
export const dynamic = 'force-dynamic';

export default async function PremiumPage() {
  const [offers, destinationSections, deals] = await Promise.all([getLiveOffers(), getDestinationSections(), getDeals('business')]);
  return (
    <>
      <Hero />
      <MobileBooking />
      <MobileNav hasOffer={offers.length > 0} />
      <InstaReels reels={REELS.business} tone="business">
        <h2 className="p-section-title">Fly Business Class with us</h2>
        <p className="p-section-sub">Real trips from our Instagram. Tap a video to play it here.</p>
      </InstaReels>
      <Airlines />
      <HajjOffer offers={offers} />
      {deals.length > 0 && <BestDeals deals={deals} />}
      {destinationSections.length > 0 && <Destinations sections={destinationSections} />}
      <PopularCities kind="business" />
      <HowItWorks />
      <Benefits />
      <Faq />
      <Proof />
      <Contact />
      <Footer />
      <WhatsAppFloat />
      <MobileStickyBar />
      <ManageBookingModal />
      <PageTransition />
      <PremiumScripts />
    </>
  );
}
