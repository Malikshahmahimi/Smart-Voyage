import { IconCar, IconChat, IconTag, IconUser } from '@/components/shared/Icons';

export default function Benefits() {
  return (
    <section className="p-benefits" id="p-benefits">
      <div className="container">
        <h2 className="p-section-title p-reveal">What you get with Smart Voyage</h2>
        <p className="p-section-sub p-reveal">Plain promises we keep on every Business and First Class booking.</p>
        <div className="p-benefits-grid">
          <div className="p-benefit-card p-reveal">
            <span className="p-benefit-icon"><IconCar /></span>
            <h3>Complimentary airport pickup &amp; drop</h3>
            <p>A private sedan to and from the airport, included with Business and First Class tickets.</p>
          </div>
          <div className="p-benefit-card p-reveal">
            <span className="p-benefit-icon"><IconTag /></span>
            <h3>Fares below the airline website</h3>
            <p>We check agent and partner fares across airlines and show you the price before you pay.</p>
          </div>
          <div className="p-benefit-card p-reveal">
            <span className="p-benefit-icon"><IconUser /></span>
            <h3>One person handles your trip</h3>
            <p>The same agent helps with seats, meals, date changes and lounges from booking to boarding.</p>
          </div>
          <div className="p-benefit-card p-reveal">
            <span className="p-benefit-icon"><IconChat /></span>
            <h3>Call back in 30 minutes — or your flight is free</h3>
            <p>Send your route and dates — a real agent calls you back with bookable fares.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
