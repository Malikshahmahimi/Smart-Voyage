import { IconCheck, IconClock, IconMail, IconPhone, IconPin } from '@/components/shared/Icons';
export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-layout">
          <div className="contact-info reveal-left">
            <div className="section-label">Get In Touch</div>
            <h2 className="section-title">
              {"Start Your "}
              <span className="gold-text">Journey</span>
            </h2>
            <p className="section-subtitle">
              Fill in your trip and an agent will call you back with real fares within 30 minutes — no call in 30 minutes and your flight is free. Or reach us directly:
            </p>
            <div className="contact-details">
              <div className="contact-detail-item">
                <div className="contact-detail-icon"><IconPhone /></div>
                <div className="contact-detail-text">
                  <h4>Get in Touch</h4>
                  <p>
                    <a href="tel:+917738836277">+91 7738836277</a>
                  </p>
                </div>
              </div>
              <div className="contact-detail-item">
                <div className="contact-detail-icon"><IconMail /></div>
                <div className="contact-detail-text">
                  <h4>Email Us</h4>
                  <p>
                    <a href="mailto:smartvoyageofficial@gmail.com">smartvoyageofficial@gmail.com</a>
                  </p>
                </div>
              </div>
              <div className="contact-detail-item">
                <div className="contact-detail-icon"><IconPin /></div>
                <div className="contact-detail-text">
                  <h4>Office Address</h4>
                  <p>
                    Pearl Platinum, Ajit Glass,
                    <br />
                    Oshiwara Garden Road,
                    <br />
                    Jogeshwari (W), Mumbai - 400102
                  </p>
                </div>
              </div>
              <div className="contact-detail-item">
                <div className="contact-detail-icon"><IconClock /></div>
                <div className="contact-detail-text">
                  <h4>Working Hours</h4>
                  <p>24/7 — We're always available</p>
                </div>
              </div>
            </div>
          </div>
          <div className="contact-form-wrapper reveal-right">
            <div className="form-header">
              <h3>Book Your Flight</h3>
              <p>Get a personalized quote in minutes — no obligation.</p>
            </div>
            <form id="contact-form">
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="form-name">
                    {"Full Name "}
                    <span className="required">*</span>
                  </label>
                  <input type="text" id="form-name" name="name" className="form-input" placeholder="Your full name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="form-phone">
                    {"Phone Number "}
                    <span className="required">*</span>
                  </label>
                  <input type="tel" id="form-phone" name="phone" className="form-input" placeholder="+91 XXXXX XXXXX" required />
                </div>
                <div className="form-group">
                  <label htmlFor="form-from">
                    {"Flying From "}
                    <span className="required">*</span>
                  </label>
                  <input type="text" id="form-from" name="from" className="form-input" placeholder="e.g. Mumbai" required />
                </div>
                <div className="form-group">
                  <label htmlFor="form-to">
                    {"Flying To "}
                    <span className="required">*</span>
                  </label>
                  <input type="text" id="form-to" name="to" className="form-input" placeholder="e.g. Dubai" required />
                </div>
                <div className="form-group">
                  <label htmlFor="form-date">
                    {"Travel Date "}
                    <span className="required">*</span>
                  </label>
                  <input type="text" id="form-date" name="date" className="form-input" placeholder="Select date" required readOnly />
                </div>
                <div className="form-group">
                  <label>Trip Type</label>
                  <div className="custom-select" id="select-trip">
                    <div className="custom-select-trigger">
                      <span>One Way</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </div>
                    <div className="custom-select-options">
                      <div className="custom-select-option selected" data-value="one-way">One Way</div>
                      <div className="custom-select-option" data-value="round-trip">Round Trip</div>
                      <div className="custom-select-option" data-value="multi-city">Multi-City</div>
                    </div>
                    {" "}
                    <input type="hidden" name="tripType" defaultValue="one-way" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Passengers</label>
                  <div className="custom-select" id="select-passengers">
                    <div className="custom-select-trigger">
                      <span>1 Passenger</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </div>
                    <div className="custom-select-options">
                      <div className="custom-select-option selected" data-value="1">1 Passenger</div>
                      <div className="custom-select-option" data-value="2">2 Passengers</div>
                      <div className="custom-select-option" data-value="3">3 Passengers</div>
                      <div className="custom-select-option" data-value="4">4 Passengers</div>
                      <div className="custom-select-option" data-value="5">5 Passengers</div>
                      <div className="custom-select-option" data-value="6+">6+ Passengers</div>
                    </div>
                    {" "}
                    <input type="hidden" name="passengers" defaultValue="1" />
                  </div>
                </div>
              </div>
              <div className="form-submit-row">
                <button type="submit" className="btn-submit" id="submit-btn">
                  <span className="btn-text">Get my fares</span>
                </button>
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
                <p className="form-error" id="form-error" role="alert" style={{ color: '#f08a8a', fontSize: 13, marginTop: 10 }} />
              </div>
              <div className="form-success" id="form-success">
                <div className="success-checkmark"><IconCheck /></div>
                <h3>Request received</h3>
                <p>
                  An agent will WhatsApp you real fares within 30 minutes<span id="form-ref" />. Want to talk now? Message us directly:
                </p>
                <a href="https://wa.me/917738836277?text=Hi%20Smart%20Voyage%2C%20I'd%20like%20to%20book%20a%20flight." id="form-wa-link" className="btn-whatsapp" target="_blank" rel="noopener noreferrer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style={{ flexShrink: "0" }}>
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Continue on WhatsApp
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
