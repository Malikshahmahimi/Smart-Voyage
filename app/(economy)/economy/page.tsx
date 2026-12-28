import PageTransition from '@/components/economy/PageTransition';
import Navbar from '@/components/economy/Navbar';
import MobileNav from '@/components/economy/MobileNav';
import Hero from '@/components/economy/Hero';
import InstaReels from '@/components/shared/InstaReels';
import { REELS } from '@/lib/social';
import HajjOffer from '@/components/shared/HajjOffer';
import { getLiveOffer } from '@/lib/server/offers';
import { getDeals } from '@/lib/server/deals';
import StatsBar from '@/components/economy/StatsBar';
import WhyUs from '@/components/economy/WhyUs';
import Deals from '@/components/economy/Deals';
import PopularCities from '@/components/shared/PopularCities';
import Services from '@/components/economy/Services';
import Testimonials from '@/components/economy/Testimonials';
import Contact from '@/components/economy/Contact';
import Footer from '@/components/economy/Footer';
import WhatsAppFloat from '@/components/economy/WhatsAppFloat';
import MobileStickyBar from '@/components/economy/MobileStickyBar';
import EasterEgg from '@/components/economy/EasterEgg';
import EconomyScripts from '@/components/economy/EconomyScripts';

/** Economy fares page (was economy.html). */
// Rendered on each visit so the monthly offer edited in the admin page shows up (see lib/server/offers.ts)
export const dynamic = 'force-dynamic';

export default async function EconomyPage() {
  const [offer, deals] = await Promise.all([getLiveOffer(), getDeals('economy')]);
  return (
    <>
      <PageTransition />
      <Navbar />
      <MobileNav />
      <Hero />
      <InstaReels reels={REELS.economy} tone="economy">
        <div className="section-header">
          <div className="section-label">On Instagram</div>
          <h2 className="section-title">Travel with Smart Voyage</h2>
          <p className="section-subtitle">Real trips from our Instagram. Tap a video to play it here.</p>
        </div>
      </InstaReels>
      {offer && <HajjOffer offer={offer} />}
      <StatsBar />
      <WhyUs />
      {deals.length > 0 && <Deals deals={deals} />}
      <PopularCities kind="economy" />
      <Services />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppFloat />
      <MobileStickyBar />
      <EasterEgg />
      <EconomyScripts />
    </>
  );
}
