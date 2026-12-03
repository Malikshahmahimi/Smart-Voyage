import { IconArrowRight } from '@/components/shared/Icons';
export default function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services-layout">
          <div className="services-left reveal-left">
            <div className="section-label">Our Services</div>
            <h2 className="section-title">
              {"Comprehensive Travel "}
              <span className="gold-text">Solutions</span>
            </h2>
            <p className="section-subtitle">
              From booking your flight to planning your entire trip, we handle everything so you can focus on making memories.
            </p>
            <div style={{ marginTop: "var(--space-xl)" }}>
              <a href="/economy/book" className="btn-primary">Book now <IconArrowRight /></a>
            </div>
          </div>
          <div className="services-list">
            <div className="service-item reveal-right" style={{ transitionDelay: "0.1s" }}>
              <div className="service-number">01</div>
              <div className="service-content">
                <h3>Flight Bookings</h3>
                <p>
                  Book affordable flights to your favorite destinations with our seamless booking process and exclusive deals on all major airlines.
                </p>
              </div>
            </div>
            <div className="service-item reveal-right" style={{ transitionDelay: "0.2s" }}>
              <div className="service-number">02</div>
              <div className="service-content">
                <h3>Hotel Reservations</h3>
                <p>
                  Secure comfortable accommodations at the best rates, ensuring a relaxing stay during your travels at hand-picked properties.
                </p>
              </div>
            </div>
            <div className="service-item reveal-right" style={{ transitionDelay: "0.3s" }}>
              <div className="service-number">03</div>
              <div className="service-content">
                <h3>Special Offers & Packages</h3>
                <p>Take advantage of exclusive discounts and promotions on flights and hotels. Bundle deals for even bigger savings.</p>
              </div>
            </div>
            <div className="service-item reveal-right" style={{ transitionDelay: "0.4s" }}>
              <div className="service-number">04</div>
              <div className="service-content">
                <h3>Itinerary Planning</h3>
                <p>
                  Let our travel experts craft a personalized itinerary covering flights, hotels, activities, and transfers tailored to you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
