export default function HowItWorks() {
  return (
    <section className="p-how" id="p-how">
      <div className="container">
        <h2 className="p-section-title p-reveal">How It Works</h2>
        <p className="p-section-sub p-reveal">
          Smart Voyage offers hassle-free booking for front-of-cabin travel at a great price & stress-free.
        </p>
        <div className="p-how-grid">
          <div className="p-how-item p-reveal">
            <div className="p-how-num">1</div>
            <h3>Place a Booking Request</h3>
            <p>Share your travel destination and preferred timing via WhatsApp or our form. It takes less than a minute.</p>
          </div>
          <div className="p-how-item p-reveal">
            <div className="p-how-num">2</div>
            <h3>Work With a Travel Expert</h3>
            <p>You're connected to your personal travel concierge who finds and books the perfect flight at the best price.</p>
          </div>
          <div className="p-how-item p-reveal">
            <div className="p-how-num">3</div>
            <h3>Fly in Style</h3>
            <p>Fly comfortably to your destination, arriving well-rested and with extra savings in your pocket.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
