import { Stars } from '@/components/shared/Icons';
export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="testimonials-header">
          <div className="reveal-left">
            <div className="section-label">Client Stories</div>
            <h2 className="section-title">
              {"What Our Clients "}
              <span className="gold-text">Say</span>
            </h2>
          </div>
          <div className="google-rating reveal-right">
            <div className="google-stars"><Stars /></div>
            <div className="google-text">
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Based on Google Reviews
            </div>
          </div>
        </div>
        <div className="testimonials-grid">
          <div className="testimonial-card reveal" style={{ transitionDelay: "0.1s" }}>
            <div className="testimonial-quote">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M11 7.5V14H7.5C7.5 15.38 8.62 16.5 10 16.5v2c-2.76 0-5-2.24-5-5V7.5h6zm7 0V14h-3.5c0 1.38 1.12 2.5 2.5 2.5v2c-2.76 0-5-2.24-5-5V7.5h6z" />
              </svg>
            </div>
            <div className="testimonial-stars"><Stars /></div>
            <p className="testimonial-text">
              Wonderful and smooth experience, the team was quick and prompt. They helped me manage and helped customize my itinerary amongst other things.
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">K</div>
              <div>
                <div className="author-name">Kamran Rangari</div>
                <div className="author-label">Google Review</div>
              </div>
            </div>
          </div>
          <div className="testimonial-card reveal" style={{ transitionDelay: "0.2s" }}>
            <div className="testimonial-quote">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M11 7.5V14H7.5C7.5 15.38 8.62 16.5 10 16.5v2c-2.76 0-5-2.24-5-5V7.5h6zm7 0V14h-3.5c0 1.38 1.12 2.5 2.5 2.5v2c-2.76 0-5-2.24-5-5V7.5h6z" />
              </svg>
            </div>
            <div className="testimonial-stars"><Stars /></div>
            <p className="testimonial-text">
              Great experience! Everything from bookings to support was smooth. Definitely recommend them if you want a hassle-free travel experience.
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">A</div>
              <div>
                <div className="author-name">Asad Penkar</div>
                <div className="author-label">Google Review</div>
              </div>
            </div>
          </div>
          <div className="testimonial-card reveal" style={{ transitionDelay: "0.3s" }}>
            <div className="testimonial-quote">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M11 7.5V14H7.5C7.5 15.38 8.62 16.5 10 16.5v2c-2.76 0-5-2.24-5-5V7.5h6zm7 0V14h-3.5c0 1.38 1.12 2.5 2.5 2.5v2c-2.76 0-5-2.24-5-5V7.5h6z" />
              </svg>
            </div>
            <div className="testimonial-stars"><Stars /></div>
            <p className="testimonial-text">
              Smart Voyage offers really affordable flight tickets and exclusive deals. The booking process is simple and they provide great customer support. Highly recommended for budget-friendly travel!
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">S</div>
              <div>
                <div className="author-name">Safwan Parkar</div>
                <div className="author-label">Google Review</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
