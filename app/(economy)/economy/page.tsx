import GlassToggle from '@/components/economy/GlassToggle';
import PageTransition from '@/components/economy/PageTransition';
import Navbar from '@/components/economy/Navbar';
import MobileNav from '@/components/economy/MobileNav';
import Hero from '@/components/economy/Hero';
import HajjOffer from '@/components/shared/HajjOffer';
import StatsBar from '@/components/economy/StatsBar';
import WhyUs from '@/components/economy/WhyUs';
import Deals from '@/components/economy/Deals';
import Services from '@/components/economy/Services';
import Testimonials from '@/components/economy/Testimonials';
import Contact from '@/components/economy/Contact';
import Footer from '@/components/economy/Footer';
import WhatsAppFloat from '@/components/economy/WhatsAppFloat';
import MobileStickyBar from '@/components/economy/MobileStickyBar';
import EasterEgg from '@/components/economy/EasterEgg';
import EconomyScripts from '@/components/economy/EconomyScripts';

/** Economy fares page (was economy.html). */
export default function EconomyPage() {
  return (
    <>
      <GlassToggle />
      <PageTransition />
      <Navbar />
      <MobileNav />
      <Hero />
      <HajjOffer />
      <StatsBar />
      <WhyUs />
      <Deals />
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
